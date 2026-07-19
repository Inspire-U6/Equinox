// Ce prototype affiche des données générées (voir generateMockStatus plus bas)
// plutôt que d'appeler le vrai service Python /ai-service — volontairement,
// pour que le dashboard tourne seul avec `npm run dev`, sans modèle entraîné
// ni serveur uvicorn à faire tourner en parallèle. Le vrai contrat HTTP
// (getHorseStatus, /ai-service/CONTRAT_API.md) reste disponible pour une
// reconnexion future à l'inférence réelle, mais n'est pas utilisé ici.

export type AlertLevel = "NORMAL" | "SURVEILLANCE" | "ALERTE";

export type Comportement =
  | "debout"
  | "couche"
  | "broute"
  | "marche"
  | "trot"
  | "galop"
  | "roulade";

export type HistoriquePoint = {
  timestamp: string;
  niveau: AlertLevel;
  score_anomalie: number;
  comportement: Comportement;
};

export type HorseStatus = {
  horse_id: string;
  niveau: AlertLevel;
  score_anomalie: number;
  comportement_actuel: Comportement | null;
  derniere_maj: string;
  historique: HistoriquePoint[];
};

export const COMPORTEMENT_LABELS: Record<Comportement, string> = {
  debout: "Debout",
  couche: "Couché",
  broute: "Broute",
  marche: "Marche",
  trot: "Trot",
  galop: "Galop",
  roulade: "Roulade",
};

export class AiServiceError extends Error {}

const BASE_URL = process.env.AI_SERVICE_URL ?? "http://localhost:8000";

export async function getHorseStatus(sensorHorseId: string): Promise<HorseStatus> {
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}/status/${encodeURIComponent(sensorHorseId)}`, {
      cache: "no-store",
    });
  } catch (cause) {
    throw new AiServiceError(`Service IA injoignable (${BASE_URL})`, { cause });
  }

  if (!res.ok) {
    throw new AiServiceError(`Service IA: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export type HorseStatusResult =
  | { ok: true; status: HorseStatus }
  | { ok: false; error: string };

/** Toujours utilisée par le prototype : données générées, jamais d'échec. */
export async function getHorseStatusSafe(sensorHorseId: string): Promise<HorseStatusResult> {
  return { ok: true, status: generateMockStatus(sensorHorseId) };
}

// ---------------------------------------------------------------------------
// Génération de données simulées
//
// Chaque cheval a une "personnalité" stable dérivée de son sensor_horse_id
// (toujours le même horse_id -> toujours le même profil sain/surveillance/
// alerte), et une dérive qui change toutes les ~10 minutes pour donner
// l'impression d'un flux en direct sans dépendre d'un vrai capteur.
// ---------------------------------------------------------------------------

const POINTS_HISTORIQUE = 24;
const INTERVALLE_MIN = 12;

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickWeighted<T extends string>(poids: Partial<Record<T, number>>, rand: () => number): T {
  const entries = Object.entries(poids) as [T, number][];
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  let r = rand() * total;
  for (const [key, w] of entries) {
    r -= w;
    if (r <= 0) return key;
  }
  return entries[entries.length - 1][0];
}

function niveauDeScore(score: number): AlertLevel {
  if (score >= 0.42) return "ALERTE";
  if (score >= 0.2) return "SURVEILLANCE";
  return "NORMAL";
}

function generateMockStatus(sensorHorseId: string): HorseStatus {
  const seedBase = hashString(sensorHorseId);
  const personality = mulberry32(seedBase)();
  const timeBucket = Math.floor(Date.now() / (10 * 60 * 1000));
  const rand = mulberry32(seedBase ^ timeBucket);

  const scenario: "sain" | "surveillance" | "alerte" =
    personality < 0.6 ? "sain" : personality < 0.85 ? "surveillance" : "alerte";

  const now = Date.now();
  const historique: HistoriquePoint[] = [];

  for (let i = 0; i < POINTS_HISTORIQUE; i++) {
    const progress = i / (POINTS_HISTORIQUE - 1);
    let baseScore: number;
    let comportementPoids: Partial<Record<Comportement, number>>;

    if (scenario === "sain") {
      baseScore = 0.05 + rand() * 0.08;
      comportementPoids = { debout: 0.2, couche: 0.15, broute: 0.3, marche: 0.2, trot: 0.1, galop: 0.04, roulade: 0.01 };
    } else if (scenario === "surveillance") {
      baseScore = 0.08 + progress * 0.22 + rand() * 0.06;
      comportementPoids = { debout: 0.15, couche: 0.1, broute: 0.2, marche: 0.3, trot: 0.2, galop: 0.03, roulade: 0.02 };
    } else {
      baseScore = 0.15 + progress * 0.55 + rand() * 0.08;
      comportementPoids = { couche: 0.35, debout: 0.25, roulade: 0.25, broute: 0.1, marche: 0.05 };
    }

    const comportement = pickWeighted(comportementPoids, rand);
    const score_anomalie = Math.round(baseScore * 1000) / 1000;

    historique.push({
      timestamp: new Date(now - (POINTS_HISTORIQUE - 1 - i) * INTERVALLE_MIN * 60 * 1000).toISOString(),
      niveau: niveauDeScore(score_anomalie),
      score_anomalie,
      comportement,
    });
  }

  const dernier = historique[historique.length - 1];
  return {
    horse_id: sensorHorseId,
    niveau: dernier.niveau,
    score_anomalie: dernier.score_anomalie,
    comportement_actuel: dernier.comportement,
    derniere_maj: dernier.timestamp,
    historique,
  };
}
