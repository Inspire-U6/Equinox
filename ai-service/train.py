import numpy as np
import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.ensemble import IsolationForest
from sklearn.metrics import classification_report, confusion_matrix
from xgboost import XGBClassifier

from generator import generer_fenetre, induire_boiterie, COMPORTEMENTS
from features import extract_features

N_PAR_CLASSE = 600
os.makedirs('models', exist_ok=True)
np.random.seed(42)

print("1/5  Generation du jeu de donnees...")
lignes, labels = [], []
for nom in COMPORTEMENTS:
    for _ in range(N_PAR_CLASSE):
        lignes.append(extract_features(generer_fenetre(nom)))
        labels.append(nom)

X = pd.DataFrame(lignes)
classes = sorted(COMPORTEMENTS.keys())
y = np.array([classes.index(l) for l in labels])
print("     %d fenetres, %d features, %d classes" % (len(X), X.shape[1], len(classes)))

print("2/5  Entrainement XGBoost (comportement)...")
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)

clf = XGBClassifier(
    n_estimators=300, max_depth=5, learning_rate=0.05,
    subsample=0.8, colsample_bytree=0.8, reg_lambda=2.0,
    objective='multi:softprob', num_class=len(classes),
    n_jobs=-1, random_state=42, eval_metric='mlogloss'
)
clf.fit(Xtr, ytr)
pred = clf.predict(Xte)

print("")
print(classification_report(yte, pred, target_names=classes, digits=3))
print("Matrice de confusion (lignes = vrai, colonnes = predit) :")
print(pd.DataFrame(confusion_matrix(yte, pred), index=classes, columns=classes))

imp = pd.Series(clf.feature_importances_, index=X.columns).sort_values(ascending=False)
print("")
print("Top 8 features les plus utilisees :")
print(imp.head(8).round(4).to_string())

print("")
print("3/5  Entrainement Isolation Forest (anomalie, sur chevaux SAINS uniquement)...")
allures_normales = ['debout', 'couche', 'broute', 'marche', 'trot', 'galop']
poids_normaux    = [0.20,     0.15,     0.30,     0.20,     0.10,   0.05]
sains = []
for _ in range(2500):
    allure = np.random.choice(allures_normales, p=poids_normaux)
    sains.append(extract_features(generer_fenetre(allure)))
X_sain = pd.DataFrame(sains)[X.columns]

iso = IsolationForest(contamination=0.05, n_estimators=200, random_state=42)
iso.fit(X_sain)

print("4/5  Test : le detecteur reagit-il a une boiterie jamais vue ?")
severites = [0.0, 0.1, 0.2, 0.3, 0.4, 0.5]
for sev in severites:
    ech = []
    for _ in range(400):
        w = generer_fenetre(np.random.choice(['marche', 'trot']))
        if sev > 0:
            w = induire_boiterie(w, severite=sev,
                                 cote=np.random.choice(['gauche', 'droite']))
        ech.append(extract_features(w))
    Xs = pd.DataFrame(ech)[X.columns]
    sc = iso.decision_function(Xs)
    taux = float((iso.predict(Xs) == -1).mean())
    print("     severite %.1f -> score moyen %+.4f | %5.1f%% de fenetres signalees"
          % (sev, sc.mean(), 100 * taux))

print("5/5  Sauvegarde des modeles...")
joblib.dump({'model': clf, 'features': list(X.columns), 'classes': classes},
            'models/comportement_xgb.pkl')
joblib.dump({'model': iso, 'features': list(X.columns)},
            'models/anomalie_iso.pkl')
print("     models/comportement_xgb.pkl")
print("     models/anomalie_iso.pkl")
print("")
print("TERMINE.")
