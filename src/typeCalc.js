// Type effectiveness calculator — Gen 6+ rules (includes Fairy, Steel nerfs)

// TYPE_CHART[attackType][defendType] = multiplier (2 | 1 | 0.5 | 0)
// Only non-1 entries are listed; missing entries are implicitly 1.
export const TYPE_CHART = {
  Normal: {
    Rock: 0.5, Steel: 0.5,
    Ghost: 0,
  },
  Fire: {
    Fire: 0.5, Water: 0.5, Rock: 0.5, Dragon: 0.5,
    Grass: 2, Ice: 2, Bug: 2, Steel: 2,
  },
  Water: {
    Water: 0.5, Grass: 0.5, Dragon: 0.5,
    Fire: 2, Ground: 2, Rock: 2,
  },
  Electric: {
    Electric: 0.5, Grass: 0.5, Dragon: 0.5,
    Water: 2, Flying: 2,
    Ground: 0,
  },
  Grass: {
    Fire: 0.5, Grass: 0.5, Poison: 0.5, Flying: 0.5, Bug: 0.5, Dragon: 0.5, Steel: 0.5,
    Water: 2, Ground: 2, Rock: 2,
  },
  Ice: {
    Water: 0.5, Ice: 0.5,
    Grass: 2, Ground: 2, Flying: 2, Dragon: 2,
    Fire: 0.5, Steel: 0.5,
  },
  Fighting: {
    Poison: 0.5, Flying: 0.5, Psychic: 0.5, Bug: 0.5, Fairy: 0.5,
    Normal: 2, Ice: 2, Rock: 2, Dark: 2, Steel: 2,
    Ghost: 0,
  },
  Poison: {
    Poison: 0.5, Ground: 0.5, Rock: 0.5, Ghost: 0.5,
    Grass: 2, Fairy: 2,
    Steel: 0,
  },
  Ground: {
    Grass: 0.5, Bug: 0.5,
    Fire: 2, Electric: 2, Poison: 2, Rock: 2, Steel: 2,
    Flying: 0,
  },
  Flying: {
    Electric: 0.5, Rock: 0.5, Steel: 0.5,
    Grass: 2, Fighting: 2, Bug: 2,
  },
  Psychic: {
    Psychic: 0.5, Steel: 0.5,
    Fighting: 2, Poison: 2,
    Dark: 0,
  },
  Bug: {
    Fire: 0.5, Fighting: 0.5, Flying: 0.5, Ghost: 0.5, Steel: 0.5, Fairy: 0.5,
    Grass: 2, Psychic: 2, Dark: 2,
  },
  Rock: {
    Fighting: 0.5, Ground: 0.5, Steel: 0.5,
    Fire: 2, Ice: 2, Flying: 2, Bug: 2,
  },
  Ghost: {
    Normal: 0, Psychic: 2, Ghost: 2,
    Dark: 0.5,
  },
  Dragon: {
    Steel: 0.5,
    Dragon: 2,
    Fairy: 0,
  },
  Dark: {
    Fighting: 0.5, Dark: 0.5, Fairy: 0.5,
    Psychic: 2, Ghost: 2,
  },
  Steel: {
    Fire: 0.5, Water: 0.5, Electric: 0.5, Steel: 0.5,
    Ice: 2, Rock: 2, Fairy: 2,
  },
  Fairy: {
    Fire: 0.5, Poison: 0.5, Steel: 0.5,
    Fighting: 2, Dragon: 2, Dark: 2,
  },
};

// Returns the raw multiplier for one attack type vs 1–2 defending types.
export function getTypeEffectiveness(attackType, defendTypes) {
  const row = TYPE_CHART[attackType] ?? {};
  return defendTypes.reduce((mult, dt) => mult * (row[dt] ?? 1), 1);
}

// Converts a raw multiplier to a 0–5 score + label.
const SCORE_MAP = [
  { mult: 0,    score: 0, label: "Immune" },
  { mult: 0.25, score: 1, label: "Quad Resisted" },
  { mult: 0.5,  score: 2, label: "Resisted" },
  { mult: 1,    score: 3, label: "Neutral" },
  { mult: 2,    score: 4, label: "Super Effective" },
  { mult: 4,    score: 5, label: "Quad Effective" },
];

function multToScore(mult) {
  return SCORE_MAP.find(e => e.mult === mult) ?? { score: 3, label: "Neutral" };
}

// Best matchup score the attacker can achieve against the defender,
// using only the attacker's own STAB types.
export function getSTABMatchupScore(attackerTypes, defenderTypes) {
  let bestMult = -Infinity;
  for (const at of attackerTypes) {
    const m = getTypeEffectiveness(at, defenderTypes);
    if (m > bestMult) bestMult = m;
  }
  // Clamp to known multipliers (handles edge cases like 0 being the only result)
  const clamped = bestMult < 0 ? 0 : bestMult;
  const { score, label } = multToScore(clamped);
  return { score, label };
}

// Average STAB matchup score across every enemy in the battle team.
export function getBattleScore(pokemonTypes, battleTeam) {
  if (!battleTeam.length) return 0;
  const total = battleTeam.reduce((sum, enemy) => {
    const { score } = getSTABMatchupScore(pokemonTypes, enemy.types);
    return sum + score;
  }, 0);
  return total / battleTeam.length;
}

// Maps a battle score (0–5 float) to a colour + label for chart tooltips.
export function getMatchupLabel(score) {
  if (score < 1.0) return { color: "#ff2244", label: "Danger" };
  if (score < 2.0) return { color: "#ff8c00", label: "Weak" };
  if (score < 3.0) return { color: "#aaaaaa", label: "Neutral" };
  if (score < 4.0) return { color: "#39ff14", label: "Strong" };
  return             { color: "#00ffff",  label: "Dominant" };
}
