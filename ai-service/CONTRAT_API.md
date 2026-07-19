# Contrat API — service IA (Nabd)

Service FastAPI (`api.py`). Charge au démarrage les modèles entraînés par
`train.py` (`models/comportement_xgb.pkl`, `models/anomalie_iso.pkl`) —
lancez `python train.py` une fois avant de démarrer l'API si `models/`
n'existe pas encore.

```bash
cd ai-service
source ../venv/bin/activate   # ou votre propre venv
python train.py                # une seule fois (ou après modif de generator.py/features.py)
uvicorn api:app --port 8000
```

État conservé **en mémoire** (par `horse_id`), pas de persistance disque :
redémarrer l'API efface l'historique de tous les chevaux.

## POST /ingest

Reçoit une fenêtre de signal accéléromètre 3 axes, renvoie la classification
comportementale et le niveau d'alerte courant pour ce cheval.

**Body**
```json
{
  "horse_id": "cheval_01",
  "ax": [0.01, 0.02, "... (N valeurs)"],
  "ay": [0.01, 0.02, "..."],
  "az": [0.98, 0.99, "..."]
}
```
`ax`/`ay`/`az` doivent avoir la même longueur (le simulateur envoie des
fenêtres de 200 échantillons = 2s à 100Hz, mais l'API accepte toute longueur).

**Réponse `200`**
```json
{
  "horse_id": "cheval_01",
  "comportement": "trot",
  "confiance": 0.98,
  "score_anomalie": 0.12,
  "niveau": "NORMAL"
}
```
- `comportement` : une des 7 classes — `debout`, `couche`, `broute`, `marche`, `trot`, `galop`, `roulade`.
- `confiance` : probabilité du modèle XGBoost pour la classe prédite (0–1).
- `score_anomalie` : score continu de l'Isolation Forest (opposé de
  `decision_function` — plus c'est **élevé**, plus la fenêtre est atypique ;
  proche de 0 ou négatif = comportement habituel).
- `niveau` : recalculé après chaque `/ingest`, voir "Calcul du niveau" ci-dessous.

**Erreurs** : `400` si `ax`/`ay`/`az` sont vides ou de longueurs différentes.

## GET /status/{horse_id}

**Réponse `200`**
```json
{
  "horse_id": "cheval_01",
  "niveau": "SURVEILLANCE",
  "score_anomalie": 0.18,
  "comportement_actuel": "marche",
  "derniere_maj": "2026-07-19T02:05:01.768033+00:00",
  "historique": [
    {
      "timestamp": "2026-07-19T02:04:13.523491+00:00",
      "niveau": "NORMAL",
      "score_anomalie": -0.17,
      "comportement": "broute"
    }
  ]
}
```
`historique` contient jusqu'aux 200 dernières fenêtres ingérées pour ce
cheval (le plus ancien en premier), utilisé par le dashboard pour tracer le
score d'anomalie dans le temps et la répartition des comportements.

**Erreurs** : `404` si aucune fenêtre n'a encore été ingérée pour ce
`horse_id` (cheval jamais vu par le service, ou service redémarré depuis).

## GET /health

`{"status": "ok"}` — vérification basique de disponibilité, sans dépendance
aux modèles ni à un `horse_id`.

## Calcul du niveau (NORMAL / SURVEILLANCE / ALERTE)

Une seule fenêtre isolée signalée par l'Isolation Forest n'est pas fiable (le
modèle est calibré avec `contamination=0.05`, donc ~5% de faux positifs
attendus même sur un cheval parfaitement sain). Le niveau est donc calculé
sur le **taux de fenêtres anormales parmi les 15 dernières** reçues pour ce
cheval (`FENETRE_GLISSANTE` dans `api.py`) :

| Taux de fenêtres anormales (15 dernières) | Niveau |
|---|---|
| ≥ 22% | `ALERTE` |
| ≥ 10% | `SURVEILLANCE` |
| < 10% | `NORMAL` |

Ces seuils (`SEUIL_ALERTE`, `SEUIL_SURVEILLANCE` dans `api.py`) ont été
calés empiriquement avec `simulator.py` : le scénario `normal` reste à 0%,
`boiterie` monte progressivement jusqu'à `SURVEILLANCE` puis ponctuellement
`ALERTE` en fin de course (sévérité max), `colique` bascule vite en
`SURVEILLANCE`/`ALERTE` car `roulade` est délibérément exclu du jeu
d'entraînement "sain" de l'Isolation Forest (voir `train.py`) — un cheval
qui se roule fréquemment sort donc presque toujours de la distribution
normale.

## Ce que ce service ne fait pas

Identique à la section 2 de `/CLAUDE.md` : pas d'authentification, pas de
stockage des métadonnées chevaux, pas de notifications — tout ça est géré
par l'app web (`/web`), qui interroge ce service via `sensor_horse_id`.
