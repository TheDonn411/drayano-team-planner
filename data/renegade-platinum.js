// Renegade Platinum boss battles.
// Teams sourced from https://fredericdlugi.github.io/platinum-renegade-wiki/trainer_changes/
// All Pokémon types reflect Renegade Platinum retypes (Fairy additions + Drayano customs).
// Multi-variant trainers (Barry, Elite Four) use the canonical Infernape/first-variant path.

export const RENEGADE_PLATINUM_BATTLES = [
  // ── 1. Barry — Route 203 ─────────────────────────────────────────────────
  {
    id: 1, order: 1,
    trainer: "Barry", class: "Rival",
    badge: null, location: "Route 203",
    team: [
      { species: "Starly",   level: 10, types: ["Normal", "Flying"] },
      { species: "Munchlax", level: 10, types: ["Normal"] },
      { species: "Chimchar", level: 11, types: ["Fire"] },
    ],
  },

  // ── 2. Roark — Oreburgh Gym ──────────────────────────────────────────────
  {
    id: 2, order: 2,
    trainer: "Roark", class: "Gym Leader",
    badge: "Coal Badge", location: "Oreburgh Gym",
    team: [
      { species: "Nosepass",  level: 15, types: ["Rock"] },
      { species: "Bonsly",    level: 15, types: ["Rock"] },
      { species: "Geodude",   level: 15, types: ["Rock", "Ground"] },
      { species: "Onix",      level: 15, types: ["Rock", "Ground"] },
      { species: "Larvitar",  level: 15, types: ["Rock", "Ground"] },
      { species: "Cranidos",  level: 16, types: ["Rock"] },
    ],
  },

  // ── 3. Gardenia — Eterna Gym ─────────────────────────────────────────────
  {
    id: 3, order: 3,
    trainer: "Gardenia", class: "Gym Leader",
    badge: "Forest Badge", location: "Eterna Gym",
    team: [
      { species: "Bellossom", level: 25, types: ["Grass"] },
      { species: "Tangela",   level: 25, types: ["Grass"] },
      { species: "Cherrim",   level: 25, types: ["Grass"] },
      { species: "Grotle",    level: 25, types: ["Grass"] },
      { species: "Breloom",   level: 25, types: ["Grass", "Fighting"] },
      { species: "Roserade",  level: 26, types: ["Grass", "Poison"] },
    ],
  },

  // ── 4. Jupiter — Team Galactic Eterna Building ───────────────────────────
  {
    id: 4, order: 4,
    trainer: "Jupiter", class: "Team Galactic",
    badge: null, location: "Galactic Eterna Building",
    team: [
      { species: "Golbat",   level: 26, types: ["Poison", "Flying"] },
      { species: "Sableye",  level: 26, types: ["Dark", "Ghost"] },
      { species: "Tangela",  level: 26, types: ["Grass"] },
      { species: "Skuntank", level: 27, types: ["Poison", "Dark"] },
    ],
  },

  // ── 5. Barry — Hearthome City ────────────────────────────────────────────
  {
    id: 5, order: 5,
    trainer: "Barry", class: "Rival",
    badge: null, location: "Hearthome City",
    team: [
      { species: "Staravia",  level: 32, types: ["Normal", "Flying"] },
      { species: "Heracross", level: 32, types: ["Bug", "Fighting"] },
      { species: "Snorlax",   level: 32, types: ["Normal"] },
      { species: "Monferno",  level: 33, types: ["Fire", "Fighting"] },
    ],
  },

  // ── 6. Fantina — Hearthome Gym ───────────────────────────────────────────
  {
    id: 6, order: 6,
    trainer: "Fantina", class: "Gym Leader",
    badge: "Relic Badge", location: "Hearthome Gym",
    team: [
      { species: "Drifblim",  level: 32, types: ["Ghost", "Flying"] },
      { species: "Dusclops",  level: 32, types: ["Ghost"] },
      { species: "Banette",   level: 32, types: ["Ghost"] },
      { species: "Spiritomb", level: 32, types: ["Ghost", "Dark"] },
      { species: "Gengar",    level: 32, types: ["Ghost", "Poison"] },
      { species: "Mismagius", level: 33, types: ["Ghost", "Fairy"] },   // RP: Ghost/Fairy
    ],
  },

  // ── 7. Maylene — Veilstone Gym ───────────────────────────────────────────
  {
    id: 7, order: 7,
    trainer: "Maylene", class: "Gym Leader",
    badge: "Cobble Badge", location: "Veilstone Gym",
    team: [
      { species: "Medicham",  level: 38, types: ["Fighting", "Psychic"] },
      { species: "Machamp",   level: 38, types: ["Fighting"] },
      { species: "Infernape", level: 38, types: ["Fire", "Fighting"] },
      { species: "Toxicroak", level: 38, types: ["Poison", "Fighting"] },
      { species: "Gallade",   level: 38, types: ["Psychic", "Fighting"] },
      { species: "Lucario",   level: 39, types: ["Fighting", "Steel"] },
    ],
  },

  // ── 8. Crasher Wake — Pastoria Gym ───────────────────────────────────────
  {
    id: 8, order: 8,
    trainer: "Crasher Wake", class: "Gym Leader",
    badge: "Fen Badge", location: "Pastoria Gym",
    team: [
      { species: "Quagsire",  level: 43, types: ["Water", "Ground"] },
      { species: "Gyarados",  level: 43, types: ["Water", "Flying"] },
      { species: "Poliwrath", level: 43, types: ["Water", "Fighting"] },
      { species: "Ludicolo",  level: 43, types: ["Water", "Grass"] },
      { species: "Sharpedo",  level: 43, types: ["Water", "Dark"] },
      { species: "Floatzel",  level: 44, types: ["Water"] },
    ],
  },

  // ── 9. Barry — Pastoria City ─────────────────────────────────────────────
  {
    id: 9, order: 9,
    trainer: "Barry", class: "Rival",
    badge: null, location: "Pastoria City",
    team: [
      { species: "Staraptor",  level: 41, types: ["Normal", "Flying"] },
      { species: "Heracross",  level: 41, types: ["Bug", "Fighting"] },
      { species: "Snorlax",    level: 41, types: ["Normal"] },
      { species: "Azumarill",  level: 41, types: ["Water", "Fairy"] },  // RP: Water/Fairy
      { species: "Breloom",    level: 41, types: ["Grass", "Fighting"] },
      { species: "Infernape",  level: 42, types: ["Fire", "Fighting"] },
    ],
  },

  // ── 10. Cyrus — Celestic Town ────────────────────────────────────────────
  {
    id: 10, order: 10,
    trainer: "Cyrus", class: "Team Galactic",
    badge: null, location: "Celestic Town",
    team: [
      { species: "Crobat",    level: 45, types: ["Poison", "Flying"] },
      { species: "Honchkrow", level: 45, types: ["Dark", "Flying"] },
      { species: "Magnezone", level: 45, types: ["Electric", "Steel"] },
      { species: "Weavile",   level: 46, types: ["Dark", "Ice"] },
    ],
  },

  // ── 11. Byron — Canalave Gym ─────────────────────────────────────────────
  {
    id: 11, order: 11,
    trainer: "Byron", class: "Gym Leader",
    badge: "Mine Badge", location: "Canalave Gym",
    team: [
      { species: "Bronzong",   level: 52, types: ["Steel", "Psychic"] },
      { species: "Magnezone",  level: 52, types: ["Electric", "Steel"] },
      { species: "Steelix",    level: 52, types: ["Steel", "Ground"] },
      { species: "Forretress", level: 52, types: ["Bug", "Steel"] },
      { species: "Aggron",     level: 52, types: ["Steel", "Rock"] },
      { species: "Bastiodon",  level: 53, types: ["Rock", "Steel"] },
    ],
  },

  // ── 12. Mars — Lake Verity ───────────────────────────────────────────────
  {
    id: 12, order: 12,
    trainer: "Mars", class: "Team Galactic",
    badge: null, location: "Lake Verity",
    team: [
      { species: "Crobat",     level: 52, types: ["Poison", "Flying"] },
      { species: "Yanmega",    level: 52, types: ["Bug", "Flying"] },
      { species: "Bronzong",   level: 52, types: ["Steel", "Psychic"] },
      { species: "Kangaskhan", level: 52, types: ["Normal"] },
      { species: "Purugly",    level: 53, types: ["Normal"] },
    ],
  },

  // ── 13. Candice — Snowpoint Gym ──────────────────────────────────────────
  {
    id: 13, order: 13,
    trainer: "Candice", class: "Gym Leader",
    badge: "Icicle Badge", location: "Snowpoint Gym",
    team: [
      { species: "Abomasnow", level: 55, types: ["Grass", "Ice"] },
      { species: "Weavile",   level: 55, types: ["Dark", "Ice"] },
      { species: "Glaceon",   level: 55, types: ["Ice"] },
      { species: "Walrein",   level: 55, types: ["Ice", "Water"] },
      { species: "Mamoswine", level: 55, types: ["Ice", "Ground"] },
      { species: "Froslass",  level: 56, types: ["Ice", "Ghost"] },
    ],
  },

  // ── 14. Saturn — Galactic HQ ─────────────────────────────────────────────
  {
    id: 14, order: 14,
    trainer: "Saturn", class: "Team Galactic",
    badge: null, location: "Galactic HQ",
    team: [
      { species: "Bronzong",  level: 56, types: ["Steel", "Psychic"] },
      { species: "Octillery", level: 56, types: ["Water"] },
      { species: "Alakazam",  level: 56, types: ["Psychic"] },
      { species: "Rhyperior", level: 56, types: ["Ground", "Rock"] },
      { species: "Magmortar", level: 56, types: ["Fire"] },
      { species: "Toxicroak", level: 57, types: ["Poison", "Fighting"] },
    ],
  },

  // ── 15. Cyrus — Galactic HQ ──────────────────────────────────────────────
  {
    id: 15, order: 15,
    trainer: "Cyrus", class: "Team Galactic",
    badge: null, location: "Galactic HQ",
    team: [
      { species: "Crobat",    level: 57, types: ["Poison", "Flying"] },
      { species: "Honchkrow", level: 57, types: ["Dark", "Flying"] },
      { species: "Houndoom",  level: 57, types: ["Dark", "Fire"] },
      { species: "Magnezone", level: 57, types: ["Electric", "Steel"] },
      { species: "Weavile",   level: 58, types: ["Dark", "Ice"] },
    ],
  },

  // ── 16. Volkner — Sunyshore Gym ──────────────────────────────────────────
  {
    id: 16, order: 16,
    trainer: "Volkner", class: "Gym Leader",
    badge: "Beacon Badge", location: "Sunyshore Gym",
    team: [
      { species: "Jolteon",   level: 61, types: ["Electric"] },
      { species: "Raichu",    level: 61, types: ["Electric"] },
      { species: "Rotom",     level: 61, types: ["Electric", "Ghost"] }, // Wash form; Electric/Ghost in Gen 4
      { species: "Rotom",     level: 61, types: ["Electric", "Ghost"] }, // Heat form; Electric/Ghost in Gen 4
      { species: "Luxray",    level: 61, types: ["Electric", "Dark"] },  // RP: Electric/Dark
      { species: "Electivire",level: 62, types: ["Electric", "Fighting"] }, // RP: Electric/Fighting
    ],
  },

  // ── 17. Mars — Spear Pillar ──────────────────────────────────────────────
  {
    id: 17, order: 17,
    trainer: "Mars", class: "Team Galactic",
    badge: null, location: "Spear Pillar",
    team: [
      { species: "Crobat",     level: 57, types: ["Poison", "Flying"] },
      { species: "Yanmega",    level: 57, types: ["Bug", "Flying"] },
      { species: "Bronzong",   level: 57, types: ["Steel", "Psychic"] },
      { species: "Electivire", level: 57, types: ["Electric", "Fighting"] }, // RP: Electric/Fighting
      { species: "Kangaskhan", level: 57, types: ["Normal"] },
      { species: "Purugly",    level: 58, types: ["Normal"] },
    ],
  },

  // ── 18. Jupiter — Spear Pillar ───────────────────────────────────────────
  {
    id: 18, order: 18,
    trainer: "Jupiter", class: "Team Galactic",
    badge: null, location: "Spear Pillar",
    team: [
      { species: "Crobat",    level: 57, types: ["Poison", "Flying"] },
      { species: "Sableye",   level: 57, types: ["Dark", "Ghost"] },
      { species: "Bronzong",  level: 57, types: ["Steel", "Psychic"] },
      { species: "Tangrowth", level: 57, types: ["Grass"] },
      { species: "Gastrodon", level: 57, types: ["Water", "Ground"] },
      { species: "Skuntank",  level: 58, types: ["Poison", "Dark"] },
    ],
  },

  // ── 19. Barry — Spear Pillar ─────────────────────────────────────────────
  {
    id: 19, order: 19,
    trainer: "Barry", class: "Rival",
    badge: null, location: "Spear Pillar",
    team: [
      { species: "Staraptor",  level: 58, types: ["Normal", "Flying"] },
      { species: "Heracross",  level: 58, types: ["Bug", "Fighting"] },
      { species: "Snorlax",    level: 58, types: ["Normal"] },
      { species: "Azumarill",  level: 58, types: ["Water", "Fairy"] },   // RP: Water/Fairy
      { species: "Breloom",    level: 58, types: ["Grass", "Fighting"] },
      { species: "Infernape",  level: 59, types: ["Fire", "Fighting"] },
    ],
  },

  // ── 20. Cyrus — Distortion World ─────────────────────────────────────────
  {
    id: 20, order: 20,
    trainer: "Cyrus", class: "Team Galactic",
    badge: null, location: "Distortion World",
    team: [
      { species: "Crobat",    level: 59, types: ["Poison", "Flying"] },
      { species: "Honchkrow", level: 59, types: ["Dark", "Flying"] },
      { species: "Houndoom",  level: 59, types: ["Dark", "Fire"] },
      { species: "Gyarados",  level: 59, types: ["Water", "Flying"] },
      { species: "Magnezone", level: 59, types: ["Electric", "Steel"] },
      { species: "Weavile",   level: 60, types: ["Dark", "Ice"] },
    ],
  },

  // ── 21. Barry — Pokémon League ───────────────────────────────────────────
  {
    id: 21, order: 21,
    trainer: "Barry", class: "Rival",
    badge: null, location: "Pokémon League",
    team: [
      { species: "Staraptor",  level: 70, types: ["Normal", "Flying"] },
      { species: "Heracross",  level: 70, types: ["Bug", "Fighting"] },
      { species: "Snorlax",    level: 70, types: ["Normal"] },
      { species: "Azumarill",  level: 70, types: ["Water", "Fairy"] },   // RP: Water/Fairy
      { species: "Breloom",    level: 70, types: ["Grass", "Fighting"] },
      { species: "Infernape",  level: 71, types: ["Fire", "Fighting"] },
    ],
  },

  // ── 22. Aaron — Elite Four ───────────────────────────────────────────────
  {
    id: 22, order: 22,
    trainer: "Aaron", class: "Elite Four",
    badge: null, location: "Pokémon League",
    team: [
      { species: "Yanmega",   level: 71, types: ["Bug", "Flying"] },
      { species: "Scizor",    level: 71, types: ["Bug", "Steel"] },
      { species: "Heracross", level: 71, types: ["Bug", "Fighting"] },
      { species: "Vespiquen", level: 71, types: ["Bug", "Flying"] },
      { species: "Armaldo",   level: 71, types: ["Rock", "Bug"] },
      { species: "Drapion",   level: 72, types: ["Poison", "Dark"] },
    ],
  },

  // ── 23. Bertha — Elite Four ──────────────────────────────────────────────
  {
    id: 23, order: 23,
    trainer: "Bertha", class: "Elite Four",
    badge: null, location: "Pokémon League",
    team: [
      { species: "Hippowdon", level: 72, types: ["Ground"] },
      { species: "Whiscash",  level: 72, types: ["Water", "Ground"] },
      { species: "Gliscor",   level: 72, types: ["Ground", "Flying"] },
      { species: "Golem",     level: 72, types: ["Rock", "Ground"] },
      { species: "Donphan",   level: 72, types: ["Ground"] },
      { species: "Rhyperior", level: 73, types: ["Ground", "Rock"] },
    ],
  },

  // ── 24. Flint — Elite Four ───────────────────────────────────────────────
  {
    id: 24, order: 24,
    trainer: "Flint", class: "Elite Four",
    badge: null, location: "Pokémon League",
    team: [
      { species: "Ninetales", level: 73, types: ["Fire", "Fairy"] },     // RP: Fire/Fairy
      { species: "Houndoom",  level: 73, types: ["Dark", "Fire"] },
      { species: "Flareon",   level: 73, types: ["Fire"] },
      { species: "Rapidash",  level: 73, types: ["Fire"] },
      { species: "Infernape", level: 73, types: ["Fire", "Fighting"] },
      { species: "Magmortar", level: 74, types: ["Fire"] },
    ],
  },

  // ── 25. Lucian — Elite Four ──────────────────────────────────────────────
  {
    id: 25, order: 25,
    trainer: "Lucian", class: "Elite Four",
    badge: null, location: "Pokémon League",
    team: [
      { species: "Mr. Mime",  level: 74, types: ["Psychic", "Fairy"] },  // RP: Psychic/Fairy
      { species: "Espeon",    level: 74, types: ["Psychic"] },
      { species: "Bronzong",  level: 74, types: ["Steel", "Psychic"] },
      { species: "Alakazam",  level: 74, types: ["Psychic"] },
      { species: "Metagross", level: 74, types: ["Steel", "Psychic"] },
      { species: "Gallade",   level: 75, types: ["Psychic", "Fighting"] },
    ],
  },

  // ── 26. Cynthia — Champion ───────────────────────────────────────────────
  {
    id: 26, order: 26,
    trainer: "Cynthia", class: "Champion",
    badge: null, location: "Pokémon League",
    team: [
      { species: "Spiritomb", level: 77, types: ["Ghost", "Dark"] },
      { species: "Roserade",  level: 77, types: ["Grass", "Poison"] },
      { species: "Togekiss",  level: 77, types: ["Normal", "Fairy"] },   // RP: Normal/Fairy
      { species: "Lucario",   level: 77, types: ["Fighting", "Steel"] },
      { species: "Milotic",   level: 77, types: ["Water", "Fairy"] },    // RP: Water/Fairy
      { species: "Garchomp",  level: 78, types: ["Dragon", "Ground"] },
    ],
  },
];
