/**
 * What each product's demonstration shows: the picture's settings and, for each of the five stages,
 * a short title and explanation. Wording stays with the presentation: surface dirt and residues
 * are loosened and removed; nothing is said about germs, pesticides or a measured result.
 */
import type { Water } from './water';

export type Demo = {
  /** the surface the water meets, placed on the photo */
  water?: Water;
  /** what is drawn on the photo before the product acts */
  soil: 'grease' | 'dirt' | 'stain' | 'smudge' | 'deposit' | 'skin' | 'dry';
  tool: 'rinse' | 'wipe' | 'mop' | 'brush' | 'squeegee' | 'swirl' | 'spread';
  /** where it sits on the photo, as fractions: left, top, width, height */
  area: [number, number, number, number];
  pod?: boolean;
  /** the two shades of the second liquid in the pod */
  liquid?: [string, string];
  foam?: boolean;
  enzymes?: boolean;
  surfactants?: boolean;
  /** a pump bottle that dispenses the product */
  pump?: boolean;
  /** a fragrance sequence in place of a cleaning one; nozzle as fractions of the photo */
  fragrance?: { style: 'mist' | 'ribbon'; nozzle: [number, number] };
  stages: [title: string, note: string][];
};

export const DEMOS: Record<string, Demo> = {
  vegiwash: {
    soil: 'dirt', tool: 'rinse', area: [0.22, 0.34, 0.68, 0.56], surfactants: true,
    water: { kind: 'leaf', along: [[[0.62, 0.62], [0.42, 0.74], [0.22, 0.85], [0.07, 0.92]], [[0.64, 0.63], [0.56, 0.78], [0.46, 0.93]], [[0.68, 0.62], [0.7, 0.76], [0.66, 0.95]], [[0.72, 0.55], [0.84, 0.7], [0.9, 0.9]], [[0.55, 0.6], [0.37, 0.66], [0.21, 0.73]], [[0.73, 0.48], [0.85, 0.43], [0.95, 0.5]]] },
    stages: [
      ['Fresh produce, surface dirt', 'Soil particles and unwanted surface residues can stay on vegetables after routine washing.'],
      ['Water is sprayed on', 'The diluted wash is brought to the leaves.'],
      ['Drops collect on the leaves', 'Drops settle along the leaves and improve water contact with the surface.'],
      ['Drops merge, dirt loosens', 'Small drops join into larger ones; residues are loosened and dispersed.'],
      ['Runoff and rinsing', 'Water follows each leaf to its tip and carries the loosened dirt away.'],
      ['Washed produce', 'The surface after washing. Always rinse thoroughly before use.'],
    ],
  },
  fruitwash: {
    soil: 'dirt', tool: 'rinse', area: [0.46, 0.26, 0.5, 0.42], surfactants: true,
    water: { kind: 'fruit', on: [[0.64, 0.36, 0.09, 0.08], [0.79, 0.33, 0.085, 0.07], [0.56, 0.48, 0.09, 0.075], [0.75, 0.5, 0.09, 0.085], [0.58, 0.61, 0.11, 0.09], [0.74, 0.7, 0.11, 0.07]] },
    stages: [
      ['Fruit with surface deposits', 'Dust, soil particles and wax-associated deposits can collect during handling and transport.'],
      ['Water is sprayed on', 'The wash is brought to the fruit.'],
      ['Beads form on the skin', 'Drops cling to the curved surface; surfactants enhance wetting.'],
      ['Beads merge, deposits loosen', 'Drops join up and surface contaminants are loosened into the water.'],
      ['Water rolls off', 'Larger drops run down the fruit, and rinsing carries residues away.'],
      ['Washed fruit', 'The surface after washing and a thorough rinse.'],
    ],
  },
  floorpod: {
    soil: 'dirt', tool: 'mop', area: [0.03, 0.56, 0.94, 0.42], pod: true, enzymes: true,
    water: { kind: 'floor', box: [0.03, 0.62, 0.94, 0.34] },
    stages: [
      ['One pre-measured pod', 'A concentrated formulation in a water-soluble layer. No measuring.'],
      ['Into the water', 'Drop one pod in the specified quantity of water.'],
      ['The outer layer breaks down', 'The water-soluble layer dissolves and opens.'],
      ['Ingredients disperse', 'Enzymes and surfactants spread through the water to make the solution.'],
      ['Mopping the floor', 'The solution spreads over the floor and is worked with the mop.'],
      ['Floor after mopping', 'For routine floor cleaning.'],
    ],
  },
  thepods: {
    soil: 'stain', tool: 'swirl', area: [0.22, 0.2, 0.56, 0.56], pod: true, liquid: ['#b8606f', '#4d121c'], foam: true,
    water: { kind: 'fabric', on: [[0.38, 0.49, 0.17, 0.11], [0.62, 0.43, 0.19, 0.09], [0.5, 0.67, 0.1, 0.065], [0.74, 0.45, 0.085, 0.07]], outline: [[0.22, 0.48], [0.29, 0.39], [0.44, 0.34], [0.57, 0.36], [0.63, 0.3], [0.77, 0.32], [0.87, 0.4], [0.85, 0.48], [0.72, 0.55], [0.67, 0.63], [0.6, 0.74], [0.47, 0.76], [0.4, 0.69], [0.31, 0.65], [0.23, 0.59]] },
    stages: [
      ['One wash, one pod', 'A concentrated laundry detergent in a water-soluble layer.'],
      ['Into the wash water', 'The pod goes into the drum before the clothes.'],
      ['The outer layer breaks down', 'The water-soluble layer dissolves and opens.'],
      ['Detergent disperses', 'Surfactants and, where incorporated, enzymes spread through the water.'],
      ['The laundry wash', 'The solution soaks into the fabric and washing loosens everyday stains.'],
      ['After the wash', 'Follow the care label.'],
    ],
  },
  degaclean: {
    soil: 'grease', tool: 'wipe', area: [0.04, 0.68, 0.9, 0.29], surfactants: true, enzymes: true,
    water: { kind: 'counter', box: [0.05, 0.66, 0.8, 0.28], nozzle: [0.545, 0.205] },
    stages: [
      ['A greasy surface', 'Grease, oil films and food residues build up on kitchen surfaces.'],
      ['Spray from the bottle', 'The formulation leaves the nozzle as a fine spray.'],
      ['Drops land', 'They settle on the surface and begin to wet the residue.'],
      ['Liquid spreads, grease loosens', 'Drops join into one film. Lipases act on fats, proteases on proteins and amylases on starch.'],
      ['Wiping', 'After the contact time, liquid and loosened residue are wiped away.'],
      ['Surface after wiping', 'Follow the product label for surfaces and contact time.'],
    ],
  },
  dishpure: {
    soil: 'grease', tool: 'rinse', area: [0.36, 0.22, 0.48, 0.4], foam: true, surfactants: true,
    water: { kind: 'utensil', on: [0.575, 0.52, 0.2, 0.17] },
    stages: [
      ['A dirty utensil', 'Grease-coated surfaces, dried food and cooking residues.'],
      ['Liquid and water arrive', 'The liquid is applied to the wet utensil.'],
      ['Drops spread on the pan', 'Surfactants reduce interfacial tension and wet the residue.'],
      ['Foam forms', 'Working it up makes foam that helps emulsify oily residues.'],
      ['Rinsing', 'Running water sheets over the pan and takes grease and food with it.'],
      ['After rinsing', 'Rinse thoroughly with water.'],
    ],
  },
  floorzyme: {
    soil: 'dirt', tool: 'mop', area: [0.03, 0.76, 0.92, 0.22], enzymes: true, surfactants: true,
    water: { kind: 'floor', box: [0.03, 0.82, 0.66, 0.16] },
    stages: [
      ['A soiled floor', 'Spills, dirt and organic residues on frequently used floors.'],
      ['Diluted solution applied', 'The prepared solution is brought to the floor.'],
      ['Drops land', 'Surfactants enhance surface wetting.'],
      ['The liquid spreads', 'It joins into a sheet while selected enzymes break down susceptible residues.'],
      ['Mopping', 'Loosened contaminants and liquid are lifted by the mop.'],
      ['Floor after mopping', 'Suitable for compatible washable floors.'],
    ],
  },
  fabwash: {
    soil: 'stain', tool: 'rinse', area: [0.12, 0.34, 0.76, 0.48], foam: true, surfactants: true, enzymes: true,
    water: { kind: 'fabric', on: [[0.47, 0.34, 0.34, 0.045], [0.45, 0.44, 0.42, 0.045], [0.5, 0.55, 0.42, 0.05], [0.45, 0.68, 0.39, 0.055]], outline: [[0, 0.25], [0.24, 0.27], [0.53, 0.285], [0.77, 0.215], [0.9, 0.235], [0.93, 0.31], [1, 0.36], [0.98, 0.43], [0.93, 0.46], [1, 0.56], [0.98, 0.6], [0.91, 0.62], [0.96, 0.66], [0.9, 0.69], [0.62, 0.715], [0.32, 0.75], [0.06, 0.79], [0, 0.72]] },
    stages: [
      ['A stain in the fibres', 'Particulate dirt, oily deposits and organic stains.'],
      ['Water and detergent arrive', 'The measured dose reaches the textile.'],
      ['The fabric takes it in', 'Drops flatten and soak into the fibres instead of resting on top.'],
      ['Saturation', 'The cloth wets through; surfactants and, where present, enzymes act on the stain.'],
      ['Washing and rinsing', 'Loosened soil leaves with the wash water.'],
      ['Fabric after washing', 'Follow the care label.'],
    ],
  },
  washguard: {
    soil: 'deposit', tool: 'wipe', area: [0.04, 0.64, 0.92, 0.34], surfactants: true,
    water: { kind: 'glass', box: [0.05, 0.42, 0.9, 0.3] },
    stages: [
      ['Soap residue and marks', 'Soap residues, mineral deposits and body oils on washroom surfaces.'],
      ['Spray', 'Applied to the surface from the bottle.'],
      ['Drops cling to the surface', 'They stay in contact for the recommended time.'],
      ['Drops run, deposits loosen', 'Drops join and slide, leaving wet trails as deposits are loosened.'],
      ['Wiping', 'Liquid and contaminants are removed by wiping and rinsing.'],
      ['Surface after wiping', 'For compatible washroom surfaces.'],
    ],
  },
  bowlguard: {
    soil: 'deposit', tool: 'brush', area: [0.54, 0.58, 0.32, 0.22], foam: true,
    water: { kind: 'bowl', on: [0.7, 0.735, 0.155, 0.11] },
    stages: [
      ['Deposits in the bowl', 'Stains, mineral deposits and organic residues.'],
      ['Applied beneath the rim', 'The neck of the bottle directs the liquid under the rim.'],
      ['It runs down the bowl', 'The liquid follows the curve towards the water.'],
      ['Contact time', 'The formulation stays on the soiled surface and loosens deposits.'],
      ['Brushing and flushing', 'Brushing disperses what has loosened and the flush carries it away.'],
      ['After flushing', 'Follow the label directions.'],
    ],
  },
  glasscleaner: {
    soil: 'smudge', tool: 'squeegee', area: [0.02, 0.02, 0.96, 0.96],
    water: { kind: 'glass', box: [0.03, 0.04, 0.94, 0.86] },
    stages: [
      ['Fingerprints on glass', 'Fingerprints, dust, oily smudges and water marks.'],
      ['Spray onto the glass', 'A light spray reaches the surface film.'],
      ['Drops form on the pane', 'They stick where they land.'],
      ['Drops merge and run', 'Larger drops slide down, leaving trails, as the film is released.'],
      ['Wiping across', 'Wiped with a clean, dry microfibre cloth or squeegee.'],
      ['Clear finish', 'Designed for a streak-conscious finish.'],
    ],
  },
  mirrorshine: {
    soil: 'smudge', tool: 'wipe', area: [0.385, 0.215, 0.305, 0.36],
    water: { kind: 'glass', on: [0.458, 0.418, 0.14, 0.19] },
    stages: [
      ['Smears on the mirror', 'Fingerprints, smears and fine deposits reduce clarity.'],
      ['A light spray', 'Sprayed onto the surface or the cloth.'],
      ['Fine drops on the mirror', 'They cling to the smooth surface.'],
      ['Marks loosen', 'Drops gather and run while cleaning components loosen the marks.'],
      ['Wiping evenly', 'A clean microfibre cloth removes them.'],
      ['Clear reflection', 'Formulated to minimise visible streaking.'],
    ],
  },
  exportguard: {
    soil: 'dirt', tool: 'rinse', area: [0.14, 0.26, 0.68, 0.34], enzymes: true,
    water: { kind: 'leaf', along: [[[0.2, 0.36], [0.13, 0.46], [0.07, 0.56]], [[0.33, 0.44], [0.27, 0.55], [0.18, 0.61]], [[0.5, 0.42], [0.42, 0.52], [0.35, 0.62]], [[0.64, 0.6], [0.52, 0.66], [0.43, 0.74]], [[0.68, 0.65], [0.76, 0.73], [0.8, 0.8]], [[0.2, 0.41], [0.34, 0.5], [0.4, 0.57]]] },
    stages: [
      ['Post-harvest produce', 'Surface residues from cultivation, harvest and handling.'],
      ['Diluted treatment sprayed', 'Prepared at the recommended dilution and brought to the produce.'],
      ['Drops settle on the leaves', 'The solution forms drops and wets the surface.'],
      ['Enzymes act', 'Selected enzymes break down susceptible organic materials.'],
      ['Rinsing where specified', 'Water runs off along the leaves where the product protocol calls for rinsing.'],
      ['After treatment', 'A treatment concept, used under validated conditions.'],
    ],
  },
  facepure: {
    soil: 'skin', tool: 'rinse', area: [0.29, 0.14, 0.42, 0.58], foam: true, surfactants: true, pump: true,
    water: { kind: 'skin', on: [[0.5, 0.42, 0.18, 0.25]] },
    stages: [
      ['Everyday impurities', 'Sebum, environmental particles and surface dirt collect on facial skin.'],
      ['Cleanser is dispensed', 'Applied to damp skin.'],
      ['Gentle lather', 'Massaged gently; surfactants lift impurities and excess oil.'],
      ['Rinsing', 'Water carries the lather and what it has lifted away.'],
      ['Refreshed skin feel', 'Conditioning components support a refreshed feel.'],
    ],
  },
  biobliss: {
    soil: 'skin', tool: 'rinse', area: [0.1, 0.2, 0.62, 0.6], foam: true, pump: true,
    water: { kind: 'skin', on: [[0.35, 0.47, 0.16, 0.15], [0.55, 0.76, 0.24, 0.06]] },
    stages: [
      ['Before the bath', 'Sweat, excess sebum and environmental impurities.'],
      ['Liquid body wash', 'A pump of body wash onto wet skin or a sponge.'],
      ['Water and lather', 'The surfactant system lathers and disperses impurities.'],
      ['Rinsing', 'The lather rinses away.'],
      ['Soft, refreshed feel', 'Moisturising ingredients contribute to the skin feel.'],
    ],
  },
  purehands: {
    soil: 'skin', tool: 'rinse', area: [0.06, 0.3, 0.82, 0.48], foam: true, surfactants: true, pump: true,
    water: { kind: 'skin', on: [[0.42, 0.48, 0.26, 0.13], [0.66, 0.62, 0.18, 0.08]] },
    stages: [
      ['Everyday dirt on hands', 'Dirt and oils from contact with surfaces.'],
      ['Apply to wet hands', 'One pump of hand wash.'],
      ['Lather thoroughly', 'Surfactants loosen and disperse the contaminants.'],
      ['Rinse with clean water', 'Water carries them away.'],
      ['Clean, comfortable hands', 'Formulated for routine hand washing.'],
    ],
  },
  dermasoft: {
    soil: 'dry', tool: 'spread', area: [0.08, 0.14, 0.84, 0.72],
    stages: [
      ['Dry, rough-feeling skin', 'Loss of moisture can contribute to dryness and roughness.'],
      ['The cream', 'An emollient-based moisturising cream.'],
      ['Gentle application', 'Massaged over clean, dry skin.'],
      ['A conditioning layer', 'Emollients form a layer that helps reduce moisture loss.'],
      ['Softer, smoother feel', 'An illustration of the concept, not a clinical result.'],
    ],
  },
  'elite-1': {
    soil: 'skin', tool: 'rinse', area: [0, 0, 1, 1], fragrance: { style: 'mist', nozzle: [0.5, 0.17] },
    stages: [
      ['The bottle arrives', 'Eau de parfum in a rounded flacon.'],
      ['Cap and atomiser', 'The spray head, for application to pulse points.'],
      ['Ready to spray', 'A balanced composition of aromatic compounds in a carrier system.'],
      ['The mist', 'A fine spray, applied from a suitable distance.'],
      ['The scent unfolds', 'Ingredients evaporate at different rates, so the profile evolves.'],
    ],
  },
  'elite-3': {
    soil: 'skin', tool: 'rinse', area: [0, 0, 1, 1], fragrance: { style: 'ribbon', nozzle: [0.27, 0.16] },
    stages: [
      ['Composed in layers', 'A signature fragrance built from several aromatic notes.'],
      ['A square flacon', 'A compact, portable bottle.'],
      ['The first release', 'Lighter ingredients lift first from the spray.'],
      ['Notes rise', 'Controlled release and evaporation build a layered scent.'],
      ['The signature remains', 'A lasting fragrance impression.'],
    ],
  },
};
