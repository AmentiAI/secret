// Trait definitions and rarity weights for The Secret Society

export interface Trait {
  name: string;
  weight: number; // Out of 1000 for precision
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
}

export interface TraitCategory {
  name: string;
  traits: Trait[];
}

// Background traits
export const backgrounds: TraitCategory = {
  name: 'Background',
  traits: [
    { name: 'Void', weight: 500, rarity: 'common' },
    { name: 'Matrix Rain', weight: 200, rarity: 'uncommon' },
    { name: 'Orange Gradient', weight: 150, rarity: 'uncommon' },
    { name: 'Circuit Board', weight: 100, rarity: 'rare' },
    { name: 'Glitch Grid', weight: 40, rarity: 'epic' },
    { name: 'Genesis Block', weight: 9, rarity: 'legendary' },
    { name: "Satoshi's Vision", weight: 1, rarity: 'mythic' },
  ],
};

// Cloak/Body traits
export const cloaks: TraitCategory = {
  name: 'Cloak',
  traits: [
    { name: 'Standard Cloak', weight: 400, rarity: 'common' },
    { name: 'Tech Fabric', weight: 250, rarity: 'uncommon' },
    { name: 'Armored Cloak', weight: 200, rarity: 'uncommon' },
    { name: 'Holo Cloak', weight: 100, rarity: 'rare' },
    { name: 'Ghost Cloak', weight: 40, rarity: 'epic' },
    { name: 'Bitcoin Cloak', weight: 10, rarity: 'legendary' },
  ],
};

// Mask/Face traits
export const masks: TraitCategory = {
  name: 'Mask',
  traits: [
    { name: 'Blank Mask', weight: 300, rarity: 'common' },
    { name: 'V Mask', weight: 250, rarity: 'uncommon' },
    { name: 'Cyber Mask', weight: 200, rarity: 'uncommon' },
    { name: 'Skull Mask', weight: 150, rarity: 'rare' },
    { name: 'Glitch Face', weight: 70, rarity: 'epic' },
    { name: 'Bitcoin Mask', weight: 25, rarity: 'legendary' },
    { name: 'Satoshi Mask', weight: 5, rarity: 'mythic' },
  ],
};

// Eyes traits
export const eyes: TraitCategory = {
  name: 'Eyes',
  traits: [
    { name: 'No Eyes', weight: 350, rarity: 'common' },
    { name: 'Orange Glow', weight: 300, rarity: 'common' },
    { name: 'Green Code', weight: 200, rarity: 'uncommon' },
    { name: 'Binary Eyes', weight: 100, rarity: 'rare' },
    { name: 'Lightning Eyes', weight: 40, rarity: 'epic' },
    { name: 'Red Alert', weight: 9, rarity: 'legendary' },
    { name: 'All-Seeing', weight: 1, rarity: 'mythic' },
  ],
};

// Accessories traits
export const accessories: TraitCategory = {
  name: 'Accessory',
  traits: [
    { name: 'None', weight: 400, rarity: 'common' },
    { name: 'Bitcoin Chain', weight: 250, rarity: 'uncommon' },
    { name: 'Key Fragment', weight: 150, rarity: 'uncommon' },
    { name: 'Node Beacon', weight: 100, rarity: 'rare' },
    { name: 'Lightning Bolt', weight: 70, rarity: 'epic' },
    { name: 'Timestamp', weight: 25, rarity: 'legendary' },
    { name: 'Genesis Coin', weight: 5, rarity: 'mythic' },
  ],
};

// Special effects
export const effects: TraitCategory = {
  name: 'Effect',
  traits: [
    { name: 'None', weight: 600, rarity: 'common' },
    { name: 'Subtle Glow', weight: 200, rarity: 'uncommon' },
    { name: 'Data Stream', weight: 100, rarity: 'rare' },
    { name: 'Glitch Artifacts', weight: 70, rarity: 'epic' },
    { name: 'Holo Aura', weight: 20, rarity: 'legendary' },
    { name: 'Lightning Aura', weight: 9, rarity: 'legendary' },
    { name: 'Legendary Aura', weight: 1, rarity: 'mythic' },
  ],
};

export const allCategories: TraitCategory[] = [
  backgrounds,
  cloaks,
  masks,
  eyes,
  accessories,
  effects,
];

// Helper function to select weighted random trait
export function selectRandomTrait(category: TraitCategory, random: () => number): Trait {
  const totalWeight = category.traits.reduce((sum, t) => sum + t.weight, 0);
  let roll = random() * totalWeight;
  
  for (const trait of category.traits) {
    roll -= trait.weight;
    if (roll <= 0) return trait;
  }
  
  return category.traits[0]; // Fallback
}

// Seeded random number generator (for reproducible generation)
export class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    const x = Math.sin(this.seed++) * 10000;
    return x - Math.floor(x);
  }
}

// Generate a complete character's traits
export interface CharacterTraits {
  id: number;
  background: string;
  cloak: string;
  mask: string;
  eyes: string;
  accessory: string;
  effect: string;
  rarityScore: number;
  rarityTier: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
}

export function generateCharacter(id: number): CharacterTraits {
  const rng = new SeededRandom(id);
  
  const background = selectRandomTrait(backgrounds, () => rng.next());
  const cloak = selectRandomTrait(cloaks, () => rng.next());
  const mask = selectRandomTrait(masks, () => rng.next());
  const eyesTrait = selectRandomTrait(eyes, () => rng.next());
  const accessory = selectRandomTrait(accessories, () => rng.next());
  const effect = selectRandomTrait(effects, () => rng.next());
  
  // Calculate rarity score (sum of trait rarities)
  const rarityMap: Record<string, number> = {
    common: 1,
    uncommon: 2,
    rare: 3,
    epic: 4,
    legendary: 5,
    mythic: 6,
  };
  
  const score =
    rarityMap[background.rarity] +
    rarityMap[cloak.rarity] +
    rarityMap[mask.rarity] +
    rarityMap[eyesTrait.rarity] +
    rarityMap[accessory.rarity] +
    rarityMap[effect.rarity];
  
  // Determine overall tier
  let tier: CharacterTraits['rarityTier'];
  if (score >= 30) tier = 'mythic';
  else if (score >= 24) tier = 'legendary';
  else if (score >= 18) tier = 'epic';
  else if (score >= 12) tier = 'rare';
  else if (score >= 8) tier = 'uncommon';
  else tier = 'common';
  
  return {
    id,
    background: background.name,
    cloak: cloak.name,
    mask: mask.name,
    eyes: eyesTrait.name,
    accessory: accessory.name,
    effect: effect.name,
    rarityScore: score,
    rarityTier: tier,
  };
}

// Generate all 1000 characters
export function generateAllCharacters(): CharacterTraits[] {
  return Array.from({ length: 1000 }, (_, i) => generateCharacter(i + 1));
}

// Get rarity distribution
export function getRarityDistribution(characters: CharacterTraits[]) {
  const distribution: Record<string, number> = {
    common: 0,
    uncommon: 0,
    rare: 0,
    epic: 0,
    legendary: 0,
    mythic: 0,
  };
  
  characters.forEach((char) => {
    distribution[char.rarityTier]++;
  });
  
  return distribution;
}
