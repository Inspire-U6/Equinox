import numpy as np
from utils import skew, kurtosis, find_peaks

FS = 100


def asymetrie(mag):
    pics = find_peaks(mag, seuil=np.percentile(mag, 30))
    if len(pics) < 4:
        return 1.0
    hauteurs = np.sort(mag[pics])
    n = len(hauteurs) // 2
    return float(hauteurs[:n].mean() / (hauteurs[-n:].mean() + 1e-9))


def extract_features(fenetre, fs=FS):
    fenetre = np.asarray(fenetre, dtype=float)
    mag = np.sqrt((fenetre ** 2).sum(axis=1))
    signaux = {'ax': fenetre[:, 0], 'ay': fenetre[:, 1],
               'az': fenetre[:, 2], 'mag': mag}
    f = {}
    for nom, s in signaux.items():
        f[nom + '_mean'] = float(s.mean())
        f[nom + '_std'] = float(s.std())
        f[nom + '_min'] = float(s.min())
        f[nom + '_max'] = float(s.max())
        f[nom + '_rms'] = float(np.sqrt((s ** 2).mean()))
        f[nom + '_iqr'] = float(np.percentile(s, 75) - np.percentile(s, 25))
        f[nom + '_skew'] = float(skew(s))
        f[nom + '_kurt'] = float(kurtosis(s))
        spectre = np.abs(np.fft.rfft(s - s.mean()))
        freqs = np.fft.rfftfreq(len(s), 1.0 / fs)
        f[nom + '_freq_dom'] = float(freqs[np.argmax(spectre)])
        f[nom + '_energie'] = float((spectre ** 2).sum() / len(s))
    f['corr_xy'] = float(np.corrcoef(fenetre[:, 0], fenetre[:, 1])[0, 1])
    f['corr_xz'] = float(np.corrcoef(fenetre[:, 0], fenetre[:, 2])[0, 1])
    f['corr_yz'] = float(np.corrcoef(fenetre[:, 1], fenetre[:, 2])[0, 1])
    f['asymetrie'] = asymetrie(mag)
    f['nb_pics'] = float(len(find_peaks(mag)))
    return dict((k, 0.0 if not np.isfinite(v) else v) for k, v in f.items())


if __name__ == "__main__":
    from generator import generer_fenetre, induire_boiterie
    np.random.seed(42)
    print("nombre de features :", len(extract_features(generer_fenetre('trot'))))
    print("")
    print("--- asymetrie moyenne sur 200 fenetres ---")
    for sev in [0.0, 0.1, 0.2, 0.3, 0.4, 0.5]:
        vals = []
        for _ in range(200):
            w = generer_fenetre('trot')
            if sev > 0:
                w = induire_boiterie(w, severite=sev)
            vals.append(extract_features(w)['asymetrie'])
        print("severite %.1f -> asymetrie moyenne %.3f" % (sev, np.mean(vals)))
