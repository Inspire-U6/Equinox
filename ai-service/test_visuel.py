import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from generator import generer_fenetre, induire_boiterie, COMPORTEMENTS
from utils import find_peaks

np.random.seed(7)
t = np.linspace(0, 2, 200, endpoint=False)

sain = generer_fenetre('trot')
boiteux = induire_boiterie(sain, severite=0.4, cote='gauche')
mag_s = np.sqrt((sain ** 2).sum(axis=1))
mag_b = np.sqrt((boiteux ** 2).sum(axis=1))

fig, axes = plt.subplots(3, 1, figsize=(11, 9))
axes[0].plot(t, mag_s, color='#1D9E75')
axes[0].plot(t[find_peaks(mag_s)], mag_s[find_peaks(mag_s)], 'o', color='#0F6E56')
axes[0].set_title("Trot sain - appuis reguliers")
axes[1].plot(t, mag_b, color='#D85A30')
axes[1].plot(t[find_peaks(mag_b)], mag_b[find_peaks(mag_b)], 'o', color='#993C1D')
axes[1].set_title("Trot boiteux - severite 0.4")
axes[2].plot(t, mag_s, color='#1D9E75', label='sain')
axes[2].plot(t, mag_b, color='#D85A30', label='boiteux')
axes[2].set_title("Superposition")
axes[2].set_xlabel("temps (s)")
axes[2].legend()
for a in axes:
    a.grid(alpha=0.3)
plt.tight_layout()
plt.savefig("checkpoint_boiterie.png", dpi=110)
print("image sauvegardee : checkpoint_boiterie.png")

fig2, axes2 = plt.subplots(4, 2, figsize=(12, 9))
for ax, nom in zip(axes2.ravel(), list(COMPORTEMENTS) + ['trot']):
    w = generer_fenetre(nom)
    ax.plot(t, np.sqrt((w ** 2).sum(axis=1)), color='#534AB7')
    ax.set_title(nom)
    ax.grid(alpha=0.3)
plt.tight_layout()
plt.savefig("checkpoint_comportements.png", dpi=110)
print("image sauvegardee : checkpoint_comportements.png")
