import numpy as np
from utils import find_peaks

FS = 100
DUREE = 2

COMPORTEMENTS = {
    'debout':  {'f': 0.2, 'A': 0.05},
    'couche':  {'f': 0.1, 'A': 0.02},
    'broute':  {'f': 0.5, 'A': 0.15},
    'marche':  {'f': 1.0, 'A': 0.40},
    'trot':    {'f': 2.2, 'A': 1.00},
    'galop':   {'f': 2.8, 'A': 1.60},
    'roulade': {'f': 1.5, 'A': 2.00},
}


def bruit_capteur(fenetre, sigma=0.02):
    niveau = sigma * np.abs(fenetre).mean() + 1e-6
    return fenetre + np.random.normal(0, niveau, fenetre.shape)


def generer_fenetre(comportement, duree=DUREE, fs=FS):
    if comportement not in COMPORTEMENTS:
        raise ValueError("comportement inconnu : " + str(comportement))
    p = COMPORTEMENTS[comportement]
    n = int(duree * fs)
    t = np.linspace(0, duree, n, endpoint=False)
    f = p['f'] * np.random.uniform(0.85, 1.15)
    A = p['A'] * np.random.uniform(0.85, 1.15)
    phi = np.random.uniform(0, 2 * np.pi)
    ax = A * np.sin(2*np.pi*f*t + phi) + (A/3) * np.sin(2*np.pi*2*f*t + phi)
    ay = 0.6*A * np.sin(2*np.pi*f*t + phi + 1.2) + (A/4) * np.sin(2*np.pi*2*f*t + phi)
    az = 0.8*A * np.sin(2*np.pi*f*t + phi + 0.5) + (A/3) * np.sin(2*np.pi*2*f*t + phi) + 1.0
    if comportement == 'roulade':
        ax += np.random.normal(0, 0.5, n)
        ay += np.random.normal(0, 0.5, n)
        az += np.random.normal(0, 0.5, n)
    return bruit_capteur(np.column_stack([ax, ay, az]))


def induire_boiterie(fenetre, severite=0.3, cote='gauche'):
    w = fenetre.copy()
    mag = np.sqrt((w ** 2).sum(axis=1))
    pics = find_peaks(mag)
    if len(pics) < 2:
        return w
    debut = 0 if cote == 'gauche' else 1
    for p in pics[debut::2]:
        a = max(0, p - 8)
        b = min(len(w), p + 8)
        w[a:b] *= (1 - severite)
    return w


if __name__ == "__main__":
    np.random.seed(42)
    for c in COMPORTEMENTS:
        w = generer_fenetre(c)
        mag = np.sqrt((w ** 2).sum(axis=1))
        print("%-9s shape=%s pics=%d amplitude=%.3f" % (c, w.shape, len(find_peaks(mag)), mag.std()))
