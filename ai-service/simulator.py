import sys
import time
import numpy as np
import requests

from generator import generer_fenetre, induire_boiterie

API = "http://localhost:8000/ingest"
HORSE_ID = "cheval_01"
PAUSE = 0.2


def scenario_normal(n_tours):
    probas = {
        'debout': 0.20, 'couche': 0.15, 'broute': 0.30, 'marche': 0.20,
        'trot': 0.10, 'galop': 0.03, 'roulade': 0.02,
    }
    noms = list(probas.keys())
    poids = list(probas.values())
    comportement = np.random.choice(noms, p=poids)
    restant = np.random.randint(4, 12)
    for i in range(n_tours):
        if restant <= 0:
            comportement = np.random.choice(noms, p=poids)
            restant = np.random.randint(4, 12)
        restant -= 1
        yield generer_fenetre(comportement), comportement


def scenario_boiterie(n_tours):
    for i in range(n_tours):
        sev = min(0.5, 0.1 + 0.4 * (i / max(1, n_tours - 1)))
        comportement = np.random.choice(
            ['debout', 'broute', 'marche', 'trot'], p=[0.25, 0.35, 0.25, 0.15])
        w = generer_fenetre(comportement)
        if comportement in ('marche', 'trot'):
            w = induire_boiterie(w, severite=sev)
        yield w, comportement


def scenario_colique(n_tours):
    for i in range(n_tours):
        comportement = np.random.choice(
            ['couche', 'debout', 'roulade'], p=[0.4, 0.3, 0.3])
        yield generer_fenetre(comportement), comportement


SCENARIOS = {
    'normal': scenario_normal,
    'boiterie': scenario_boiterie,
    'colique': scenario_colique,
}


def main():
    nom = sys.argv[1] if len(sys.argv) > 1 else 'normal'
    n_tours = int(sys.argv[2]) if len(sys.argv) > 2 else 200

    if nom not in SCENARIOS:
        print("Scenarios disponibles : %s" % ", ".join(SCENARIOS))
        return

    print("Scenario '%s' -- %d fenetres, ~%.0fs" % (nom, n_tours, n_tours * PAUSE))
    for w, comportement_vrai in SCENARIOS[nom](n_tours):
        payload = {
            "horse_id": HORSE_ID,
            "ax": w[:, 0].tolist(),
            "ay": w[:, 1].tolist(),
            "az": w[:, 2].tolist(),
        }
        try:
            r = requests.post(API, json=payload, timeout=3)
            r.raise_for_status()
            d = r.json()
            print("[%s] vrai=%-8s predit=%-8s conf=%.2f  niveau=%s" % (
                nom, comportement_vrai, d["comportement"], d["confiance"], d["niveau"]))
        except requests.exceptions.ConnectionError:
            print("Impossible de joindre l'API. Lance d'abord : uvicorn api:app --port 8000")
            return
        time.sleep(PAUSE)


if __name__ == "__main__":
    main()
