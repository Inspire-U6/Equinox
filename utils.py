import numpy as np


def skew(x):
    x = np.asarray(x, dtype=float)
    c = x - x.mean()
    s = x.std()
    return (c ** 3).mean() / (s ** 3 + 1e-12)


def kurtosis(x):
    x = np.asarray(x, dtype=float)
    c = x - x.mean()
    s = x.std()
    return (c ** 4).mean() / (s ** 4 + 1e-12) - 3.0


def find_peaks(sig, seuil=None, min_dist=20):
    sig = np.asarray(sig, dtype=float)
    if seuil is None:
        seuil = sig.mean() + 0.5 * sig.std()
    bruts = [i for i in range(1, len(sig) - 1)
             if sig[i] > seuil and sig[i] > sig[i - 1] and sig[i] >= sig[i + 1]]
    gardes = []
    for i in sorted(bruts, key=lambda k: -sig[k]):
        if all(abs(i - j) >= min_dist for j in gardes):
            gardes.append(i)
    return np.array(sorted(gardes), dtype=int)
