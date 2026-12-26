/**
 * What each product's demonstration shows. Wording stays with the presentation: surface dirt and
 * residues are loosened and removed; nothing is said about germs, pesticides or a measured result.
 */
export type Demo = {
  /** residue drawn on the photo; 'pod' draws a pod dissolving before the photo appears */
  soil: 'grease' | 'dirt' | 'stain' | 'smudge' | 'deposit';
  tool: 'rinse' | 'wipe' | 'mop' | 'brush' | 'squeegee';
  /** where the residue sits on the photo, as fractions: left, top, width, height */
  area: [number, number, number, number];
  pod?: boolean;
  /** the two shades of the second liquid in the pod */
  liquid?: [string, string];
  foam?: boolean;
  enzymes?: boolean;
  surfactants?: boolean;
  stages: string[];
};

export const DEMOS: Record<string, Demo> = {
  vegiwash: {
    soil: 'dirt', tool: 'rinse', area: [0.22, 0.34, 0.68, 0.56], surfactants: true,
    stages: ['Soil on the produce surface', 'Water and formulation make contact', 'Surface dirt loosens and disperses', 'Rinsing with potable water', 'Surface after washing'],
  },
  fruitwash: {
    soil: 'dirt', tool: 'rinse', area: [0.46, 0.26, 0.5, 0.42], surfactants: true,
    stages: ['Dust and deposits on the fruit', 'Water and formulation make contact', 'Deposits loosen and disperse', 'Rinsing with potable water', 'Surface after washing'],
  },
  floorpod: {
    soil: 'dirt', tool: 'mop', area: [0.04, 0.74, 0.92, 0.23], pod: true, enzymes: true,
    stages: ['One pod', 'Into the water', 'The water-soluble layer dissolves', 'Ingredients disperse into the solution', 'Mopping with the prepared solution'],
  },
  thepods: {
    soil: 'stain', tool: 'rinse', area: [0.26, 0.26, 0.48, 0.46], pod: true, liquid: ['#5fb3a8', '#14514f'],
    stages: ['One pod', 'Into the wash water', 'The water-soluble layer dissolves', 'Ingredients disperse', 'Into the laundry wash'],
  },
  degaclean: {
    soil: 'grease', tool: 'wipe', area: [0.04, 0.68, 0.9, 0.29], surfactants: true, enzymes: true,
    stages: ['Grease and food residue', 'The solution spreads', 'Functional ingredients interact with the grease', 'Loosened grease is wiped away', 'Surface after wiping'],
  },
  dishpure: {
    soil: 'grease', tool: 'rinse', area: [0.36, 0.22, 0.48, 0.4], foam: true, surfactants: true,
    stages: ['Grease and food on the utensil', 'Water and liquid are applied', 'Foam forms and lifts the residue', 'Rinsing removes it', 'After rinsing'],
  },
  floorzyme: {
    soil: 'dirt', tool: 'mop', area: [0.03, 0.76, 0.92, 0.22], enzymes: true, surfactants: true,
    stages: ['Organic residue on the floor', 'The solution spreads', 'Enzymes act on susceptible residues', 'Mopping lifts what is loosened', 'Floor after mopping'],
  },
  fabwash: {
    soil: 'stain', tool: 'rinse', area: [0.12, 0.34, 0.76, 0.48], foam: true, surfactants: true, enzymes: true,
    stages: ['A stain in the fibres', 'Detergent is applied and wets the fabric', 'Surfactants and enzymes act', 'Washing and rinsing', 'Fabric after washing'],
  },
  washguard: {
    soil: 'deposit', tool: 'wipe', area: [0.04, 0.64, 0.92, 0.34], surfactants: true,
    stages: ['Soap residue and mineral marks', 'Spray and allow contact time', 'Deposits loosen', 'Wiping and rinsing', 'Surface after wiping'],
  },
  bowlguard: {
    soil: 'deposit', tool: 'brush', area: [0.54, 0.58, 0.32, 0.22], foam: true,
    stages: ['Deposits in the bowl', 'Applied beneath the rim', 'Deposits loosen in contact time', 'Brushing', 'After flushing'],
  },
  glasscleaner: {
    soil: 'smudge', tool: 'squeegee', area: [0.02, 0.02, 0.96, 0.96],
    stages: ['Fingerprints and water marks on glass', 'Spray onto the glass', 'Surface film is released', 'Wiping across', 'Clear finish'],
  },
  mirrorshine: {
    soil: 'smudge', tool: 'wipe', area: [0.385, 0.215, 0.305, 0.36],
    stages: ['Smears and fingerprints on the mirror', 'A light spray', 'Contaminants loosen', 'Wiping evenly', 'Clear reflection'],
  },
  exportguard: {
    soil: 'dirt', tool: 'rinse', area: [0.14, 0.26, 0.68, 0.34], enzymes: true,
    stages: ['Post-harvest surface residue', 'Diluted treatment makes contact', 'Enzymes act on susceptible organic material', 'Residue is rinsed where the protocol says', 'Surface after treatment'],
  },
};
