import time
from collections import deque, defaultdict

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from features import extract_features

app = FastAPI(title="Horse AI - modele")
app.add_middleware(
    CORSMiddleware, allow_origins=["*"],
    allow_methods=["*"], allow_headers=["*"],
)

bundle_xgb = joblib.load("models/comportement_xgb.pkl")
bundle_iso = joblib.load("models/anomalie_iso.pkl")
MODEL, FEATURES, CLASSES = bundle_xgb["model"], bundle_xgb["features"], bundle_xgb["classes"]
ISO = bundle_iso["model"]

HISTORIQUE = defaultdict(lambda: deque(maxlen=600))


class Payload(BaseModel):
    horse_id: str
    ax: list[float]
    ay: list[float]
    az: list[float]


def niveau_alerte(hist):
    if len(hist) < 10:
        return "NORMAL", []
    recent = list(hist)[-30:]
    alertes = []

    pct_broute = sum(r["comportement"] == "broute" for r in recent) / len(recent)
    transitions = sum(recent[i]["comportement"] != recent[i-1]["comportement"]
                       for i in range(1, len(recent)))
    pct_anomalie = sum(r["anomalie"] for r in recent) / len(recent)

    score = 0
    if pct_anomalie > 0.3:
        alertes.append("Beaucoup de fenetres anormales (%.0f%%)" % (100*pct_anomalie))
        score += 2
    if transitions > 15:
        alertes.append("Agitation : changements de comportement frequents")
        score += 2
    if pct_broute < 0.05 and len(recent) >= 20:
        alertes.append("Absence d'alimentation sur la periode recente")
        score += 1

    niveau = "ALERTE" if score >= 3 else "SURVEILLANCE" if score >= 1 else "NORMAL"
    return niveau, alertes


@app.get("/")
def racine():
    return {
        "service": "Horse AI - modele",
        "statut": "actif",
        "chevaux_suivis": list(HISTORIQUE.keys()),
        "documentation_interactive": "/docs",
    }


@app.post("/ingest")
def ingest(p: Payload):
    fenetre = np.column_stack([p.ax, p.ay, p.az])
    feats = extract_features(fenetre)
    x = pd.DataFrame([feats])[FEATURES]

    proba = MODEL.predict_proba(x)[0]
    idx = int(np.argmax(proba))
    comportement = CLASSES[idx]

    score_anomalie = float(ISO.decision_function(x)[0])
    est_anormal = bool(ISO.predict(x)[0] == -1)

    entree = {
        "t": time.time(),
        "comportement": comportement,
        "confiance": float(proba[idx]),
        "score_anomalie": score_anomalie,
        "anomalie": est_anormal,
    }
    HISTORIQUE[p.horse_id].append(entree)
    niveau, alertes = niveau_alerte(HISTORIQUE[p.horse_id])

    return {"horse_id": p.horse_id, "niveau": niveau, "alertes": alertes, **entree}


@app.get("/horses")
def liste_chevaux():
    return {"horses": list(HISTORIQUE.keys())}


@app.get("/status/{horse_id}")
def status(horse_id: str):
    hist = list(HISTORIQUE[horse_id])[-100:]
    niveau, alertes = niveau_alerte(HISTORIQUE[horse_id])
    repartition = {}
    if hist:
        vals, counts = np.unique([h["comportement"] for h in hist], return_counts=True)
        repartition = dict(zip(vals.tolist(), (counts / len(hist)).tolist()))
    return {
        "horse_id": horse_id,
        "niveau": niveau,
        "alertes": alertes,
        "historique": hist,
        "repartition": repartition,
    }
