import os
import threading
from collections import deque
from datetime import datetime, timezone
from typing import Deque, Dict, List

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from features import extract_features

MODELS_DIR = os.path.join(os.path.dirname(__file__), "models")

# Nombre de fenêtres récentes prises en compte pour calculer le niveau
# d'alerte courant (lisse le bruit d'une fenêtre isolée mal classée).
FENETRE_GLISSANTE = 15
SEUIL_ALERTE = 0.22
SEUIL_SURVEILLANCE = 0.10
HISTORIQUE_MAXLEN = 200

app = FastAPI(title="Nabd — Service IA", version="1.0.0")

try:
    _comportement_bundle = joblib.load(os.path.join(MODELS_DIR, "comportement_xgb.pkl"))
    _anomalie_bundle = joblib.load(os.path.join(MODELS_DIR, "anomalie_iso.pkl"))
except FileNotFoundError as exc:
    raise RuntimeError(
        "Modèles introuvables dans ai-service/models/. Lancez d'abord : python train.py"
    ) from exc

_clf = _comportement_bundle["model"]
_clf_features: List[str] = _comportement_bundle["features"]
_classes: List[str] = _comportement_bundle["classes"]

_iso = _anomalie_bundle["model"]
_iso_features: List[str] = _anomalie_bundle["features"]

_lock = threading.Lock()
_historique: Dict[str, Deque[dict]] = {}


class FenetreIn(BaseModel):
    horse_id: str
    ax: List[float]
    ay: List[float]
    az: List[float]


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _niveau_depuis_taux(taux: float) -> str:
    if taux >= SEUIL_ALERTE:
        return "ALERTE"
    if taux >= SEUIL_SURVEILLANCE:
        return "SURVEILLANCE"
    return "NORMAL"


@app.post("/ingest")
def ingest(fenetre: FenetreIn):
    n = len(fenetre.ax)
    if n == 0 or len(fenetre.ay) != n or len(fenetre.az) != n:
        raise HTTPException(
            status_code=400,
            detail="ax/ay/az doivent être des listes non vides de même longueur",
        )

    w = np.column_stack([
        np.asarray(fenetre.ax, dtype=float),
        np.asarray(fenetre.ay, dtype=float),
        np.asarray(fenetre.az, dtype=float),
    ])
    feats = extract_features(w)

    X_clf = pd.DataFrame([feats])[_clf_features]
    proba = _clf.predict_proba(X_clf)[0]
    idx = int(np.argmax(proba))
    comportement = _classes[idx]
    confiance = float(proba[idx])

    X_iso = pd.DataFrame([feats])[_iso_features]
    est_anomalie = bool(_iso.predict(X_iso)[0] == -1)
    score_anomalie = float(-_iso.decision_function(X_iso)[0])

    with _lock:
        buf = _historique.setdefault(fenetre.horse_id, deque(maxlen=HISTORIQUE_MAXLEN))
        buf.append({
            "timestamp": _now_iso(),
            "comportement": comportement,
            "confiance": confiance,
            "score_anomalie": score_anomalie,
            "est_anomalie": est_anomalie,
        })
        recentes = list(buf)[-FENETRE_GLISSANTE:]
        taux = sum(1 for p in recentes if p["est_anomalie"]) / len(recentes)
        niveau = _niveau_depuis_taux(taux)
        buf[-1]["niveau"] = niveau

    return {
        "horse_id": fenetre.horse_id,
        "comportement": comportement,
        "confiance": confiance,
        "score_anomalie": score_anomalie,
        "niveau": niveau,
    }


@app.get("/status/{horse_id}")
def status(horse_id: str):
    with _lock:
        buf = _historique.get(horse_id)
        if not buf:
            raise HTTPException(status_code=404, detail="Aucune donnée pour ce cheval")
        historique = list(buf)

    dernier = historique[-1]
    return {
        "horse_id": horse_id,
        "niveau": dernier["niveau"],
        "score_anomalie": dernier["score_anomalie"],
        "comportement_actuel": dernier["comportement"],
        "derniere_maj": dernier["timestamp"],
        "historique": [
            {
                "timestamp": p["timestamp"],
                "niveau": p["niveau"],
                "score_anomalie": p["score_anomalie"],
                "comportement": p["comportement"],
            }
            for p in historique
        ],
    }


@app.get("/health")
def health():
    return {"status": "ok"}
