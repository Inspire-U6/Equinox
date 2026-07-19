# Nabd (نبض) — Plateforme de surveillance équine

> **Nom provisoire.** "Nabd" (le pouls, en arabe) a été suggéré et n'est pas
> encore confirmé par l'équipe. Si un autre nom est choisi, remplacer dans ce
> fichier et dans le `package.json` — aucun autre changement de code requis.

Ce fichier est le contexte permanent du projet pour Claude Code. Il est lu
automatiquement à chaque session de travail sur ce dépôt. Toute décision
prise ici (stack, design, structure de données) prévaut sur une improvisation
ponctuelle, sauf instruction contraire explicite de l'utilisateur dans la
conversation en cours.

---

## 1. Contexte et mission

Projet réalisé dans le cadre d'un **hackathon**. L'objectif : construire en
temps limité une plateforme web crédible et visuellement aboutie, pas un
produit de production. Vitesse et impact visuel priment sur l'exhaustivité.

Public cible : **éleveurs et propriétaires de chevaux marocains**. La
plateforme leur permet de suivre en continu la santé de leurs chevaux grâce à
des capteurs de mouvement, et d'être alertés (email + SMS en arabe) dès qu'un
cheval montre des signes de **blessure** ou de **colique** — deux causes
majeures et souvent silencieuses de perte de chevaux, en particulier quand la
détection humaine arrive trop tard.

Message central de la page d'accueil : *avec cette plateforme, un éleveur
peut sauver son cheval à temps, avant que la blessure ou la colique ne
devienne critique.*

## 2. Ce qui existe déjà — ne pas reconstruire

Un service Python (FastAPI) est **déjà développé, testé, et fonctionnel**. Il
se trouve dans `/ai-service` (à copier tel quel dans le dépôt, voir section
9). Son rôle :

- reçoit des fenêtres de signal de capteur de mouvement (accéléromètre 3
  axes) via `POST /ingest`
- classifie le comportement du cheval (`debout`, `couche`, `broute`,
  `marche`, `trot`, `galop`, `roulade`) avec un modèle Random Forest
- détecte les anomalies comportementales (boiterie, agitation type colique)
  avec un Isolation Forest entraîné uniquement sur du comportement normal
- expose un niveau d'alerte calculé (`NORMAL` / `SURVEILLANCE` / `ALERTE`)
  via `GET /status/{horse_id}`
- inclut un simulateur (`simulator.py`) qui génère des données de capteur
  synthétiques et réalistes (aucun capteur physique requis pour la démo),
  avec 3 scénarios : `normal`, `boiterie`, `colique`

**Le contrat d'API complet est dans `/ai-service/CONTRAT_API.md`.** Le lire
avant d'écrire le moindre appel réseau vers ce service. Ne pas modifier la
logique de `api.py` sans raison forte — elle a été validée par des tests.

Ce service n'est **pas** responsable de : l'authentification, le stockage
des métadonnées des chevaux (nom, race, propriétaire, photo), l'historique
long terme, ni les notifications. C'est le rôle de la plateforme web.

## 3. Stack technique

| Couche | Choix | Pourquoi |
|---|---|---|
| Framework | **Next.js** (App Router, TypeScript) | rapide à démarrer, déploiement Vercel trivial pour une démo |
| UI — écrans données (dashboard, tableaux, formulaires) | **Material UI (MUI)** | DataGrid et formulaires prêts à l'emploi, gain de temps énorme sur les écrans de gestion |
| UI — page d'accueil / marketing | **Tailwind CSS** + composants sur-mesure | MUI seul rend la homepage trop "back-office" ; la vitrine a besoin d'un look plus chaleureux et moins générique |
| Animations | **Framer Motion** | transitions de sections, apparition des cartes stats, micro-interactions |
| Auth + base de données | **Supabase** (Postgres + Auth) | login email/mot de passe en quelques lignes, gratuit, pas d'infra à gérer pendant un hackathon |
| Email | **Nodemailer** + SMTP Gmail (mot de passe d'application) | gratuit, fiable, se configure en 10 minutes |
| SMS | **Twilio** | confirmé compatible avec les numéros marocains (+212) ; en compte d'essai, seuls les numéros vérifiés manuellement peuvent recevoir un SMS — vérifier le numéro de démo avant la présentation |
| Graphiques | **Recharts** | déjà utilisé côté service IA en interne, cohérent, léger |

Ne pas ajouter d'autres dépendances lourdes (Redux, GraphQL, etc.) — le
périmètre ne le justifie pas et le temps est compté.

## 4. Palette et direction artistique

Éviter tout look "générique IA" (pas de duo crème + terracotta par défaut,
pas de dashboard SaaS interchangeable). L'identité doit évoquer le cuir, la
robe du cheval, et l'artisanat marocain — chaleureux, jamais froid ni
clinique.

**Couleurs** (à ajuster librement, direction à respecter) :

| Rôle | Couleur | Usage |
|---|---|---|
| Fond principal | `#F7F3EC` (sable chaud) | fond de page |
| Encre / texte | `#251F1A` (brun très sombre, presque noir) | texte principal |
| Accent primaire | `#7A4B2E` (cuir / brun cheval) | boutons, liens, éléments actifs |
| Accent secondaire | `#3D2B1F` (brun foncé) | titres, hover |
| Alerte — normal | `#3B6D11` sur fond `#EAF3DE` | statut sain |
| Alerte — surveillance | `#854F0B` sur fond `#FAEEDA` | statut à surveiller |
| Alerte — critique | `#7A1F1F` sur fond `#FCEBEB` | statut alerte |

**Typographie** : une serif chaleureuse et caractérielle pour les titres
(ex. **Fraunces**), une sans-serif neutre et lisible pour le reste
(ex. **Inter** ou **Public Sans**). Les deux sont sur Google Fonts, aucune
dépendance de licence.

**Imagerie de la homepage** : photos (ou illustrations si aucune photo
libre de droits appropriée n'est trouvée) d'éleveurs marocains avec leurs
chevaux, dans un registre authentique et digne — pas de stock photo
générique. Rechercher des images libres de droits (Unsplash, Pexels) avec
les mots-clés "Morocco horse breeder", "cheval berbère", "fantasia Maroc".
Toujours vérifier la licence avant usage.

## 5. Architecture de l'information

**Pages publiques :**
- `/` — Homepage : hero avec image + accroche forte ("Sauvez votre cheval à
  temps"), section "comment ça marche" (capteur → IA → alerte, en 3 étapes
  simples et visuelles), section confiance/impact (statistiques sur les
  coliques et blessures chez les chevaux, avec sources si possible), CTA vers
  connexion/inscription
- `/login`, `/signup` — auth Supabase

**Pages protégées (après connexion) :**
- `/dashboard` — vue d'ensemble :
  - cartes de statistiques : nombre total de chevaux suivis, nombre en
    alerte, nombre en surveillance, nombre sains
  - liste/grille des chevaux avec badge de statut coloré (reprendre les
    couleurs de la section 4)
  - mise en avant visuelle des chevaux actuellement en `ALERTE` ou
    `SURVEILLANCE` (section séparée ou tri par défaut)
- `/dashboard/horses/[id]` — fiche cheval individuelle :
  - infos (nom/numéro, race, âge, propriétaire, photo)
  - historique du niveau d'alerte et du score d'anomalie dans le temps
    (graphique Recharts, données via le service IA)
  - répartition des comportements récents (broute/marche/trot/etc.)
  - actions : modifier, supprimer
- `/dashboard/horses/new` — ajouter un cheval (formulaire)
- `/dashboard/settings` — paramètres du compte : nom, email, numéro de
  téléphone (pour SMS), préférences de notification (email on/off, SMS
  on/off)

## 6. Modèle de données (Supabase / Postgres)

```
horses
  id              uuid (PK)
  user_id         uuid (FK -> auth.users)
  nom             text            -- ex: "Jument Amira" ou "Cheval #3"
  race            text nullable
  age             int nullable
  proprietaire    text nullable
  photo_url       text nullable
  sensor_horse_id text            -- l'identifiant utilise cote service IA (horse_id de /status)
  created_at      timestamptz

alertes
  id              uuid (PK)
  horse_id        uuid (FK -> horses)
  niveau          text            -- NORMAL / SURVEILLANCE / ALERTE
  message         text
  canal           text            -- email / sms / les_deux
  envoye_at       timestamptz
  accuse_reception bool default false

profils
  id              uuid (PK, = auth.users.id)
  telephone       text nullable
  notif_email     bool default true
  notif_sms       bool default true
```

`sensor_horse_id` est la clé qui relie un cheval (métadonnées, stockées ici)
à son flux de données (comportement, anomalies, calculé par le service IA).
La plateforme web interroge le service IA avec cet identifiant.

## 7. Logique de notification

- Un job (route API Next.js appelée par un cron, ou simple polling
  côté serveur toutes les 30-60s) interroge `GET /status/{sensor_horse_id}`
  pour chaque cheval actif.
- Si `niveau` passe à `SURVEILLANCE` ou `ALERTE` **et** qu'aucune
  notification n'a déjà été envoyée pour cet épisode (éviter le spam à
  chaque poll — garder en mémoire ou en base le dernier niveau notifié par
  cheval), déclencher :
  - un email (Nodemailer/Gmail) au propriétaire
  - un SMS (Twilio) **en arabe**, uniquement si `niveau == ALERTE`
    (réserver le SMS aux cas les plus urgents, l'email suffit pour
    `SURVEILLANCE`)
- Exemple de message SMS (à adapter, garder un arabe simple et clair) :

  ```
  تنبيه: الحصان رقم {numero} يُظهر سلوكًا غير طبيعي،
  قد يعاني من إصابة أو أعراض مغص. يرجى التحقق فورًا.
  ```

  (« Alerte : le cheval numéro {numero} montre un comportement anormal,
  il pourrait souffrir d'une blessure ou de symptômes de colique. Merci de
  vérifier immédiatement. »)

- Enregistrer chaque notification envoyée dans la table `alertes` (traçabilité,
  et affichage dans le dashboard/fiche cheval).

## 8. Ce qui n'est PAS dans le périmètre (hackathon)

- Authentification robuste (2FA, réinitialisation de mot de passe par SMS,
  etc.) — Supabase Auth par défaut suffit largement
- Vrais capteurs physiques — tout passe par `simulator.py`
- Gestion multi-élevage / rôles complexes — un compte = un éleveur, simple
- Paiement, facturation
- Tests automatisés exhaustifs — un peu de bon sens, pas de suite complète

Ne pas sur-ingénierer. Si un choix simple fonctionne pour la démo, le
préférer à une solution "propre" mais longue à mettre en place.

## 9. Structure du dépôt

```
/
├── ai-service/          # service Python existant, copie telle quelle
│   ├── api.py
│   ├── train.py
│   ├── simulator.py
│   ├── generator.py
│   ├── features.py
│   ├── utils.py
│   ├── CONTRAT_API.md
│   └── requirements.txt
└── web/                 # nouvelle application Next.js
    ├── app/
    ├── components/
    ├── lib/
    └── ...
```

## 10. Commandes utiles

```bash
# service IA (terminal 1)
cd ai-service && source venv/bin/activate && uvicorn api:app --port 8000

# simulateur (terminal 2, optionnel pendant le dev)
cd ai-service && source venv/bin/activate && python simulator.py normal

# app web (terminal 3)
cd web && npm run dev
```