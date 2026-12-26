/**
 * What each product's demonstration shows: the picture's settings and, for each of the five stages,
 * a short title and explanation. Wording stays with the presentation: surface dirt and residues
 * are loosened and removed; nothing is said about germs, pesticides or a measured result.
 */
export type Demo = {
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
    stages: [
      ['Fresh produce, surface dirt', 'Soil particles and unwanted surface residues can stay on vegetables after routine washing.'],
      ['Cleaning solution arrives', 'The diluted wash improves water contact with the surface.'],
      ['Dirt loosens and disperses', 'Functional ingredients support wetting, loosening and dispersion of residues.'],
      ['Rinsing with potable water', 'Thorough rinsing carries the loosened dirt away.'],
      ['Washed produce', 'The surface after washing. Always rinse thoroughly before use.'],
    ],
  },
  fruitwash: {
    soil: 'dirt', tool: 'rinse', area: [0.46, 0.26, 0.5, 0.42], surfactants: true,
    stages: [
      ['Fruit with surface deposits', 'Dust, soil particles and wax-associated deposits can collect during handling and transport.'],
      ['Cleaning solution arrives', 'Selected surfactants enhance wetting.'],
      ['Deposits loosen and disperse', 'Surface contaminants are loosened and held in the water.'],
      ['Rinsing with potable water', 'Washing and rinsing support their removal.'],
      ['Washed fruit', 'The surface after washing and a thorough rinse.'],
    ],
  },
  floorpod: {
    soil: 'dirt', tool: 'mop', area: [0.03, 0.56, 0.94, 0.42], pod: true, enzymes: true,
    stages: [
      ['One pre-measured pod', 'A concentrated formulation in a water-soluble layer. No measuring.'],
      ['Into the water', 'Drop one pod in the specified quantity of water.'],
      ['The outer layer breaks down', 'The water-soluble layer dissolves and opens.'],
      ['Ingredients disperse', 'Enzymes and surfactants spread through the water to make the solution.'],
      ['Mopping the floor', 'The prepared solution is used for routine floor cleaning.'],
    ],
  },
  thepods: {
    soil: 'stain', tool: 'swirl', area: [0.22, 0.2, 0.56, 0.56], pod: true, liquid: ['#b8606f', '#4d121c'], foam: true,
    stages: [
      ['One wash, one pod', 'A concentrated laundry detergent in a water-soluble layer.'],
      ['Into the wash water', 'The pod goes into the drum before the clothes.'],
      ['The outer layer breaks down', 'The water-soluble layer dissolves and opens.'],
      ['Detergent disperses', 'Surfactants and, where incorporated, enzymes spread through the water.'],
      ['The laundry wash', 'Washing helps loosen and disperse everyday stains.'],
    ],
  },
  degaclean: {
    soil: 'grease', tool: 'wipe', area: [0.04, 0.68, 0.9, 0.29], surfactants: true, enzymes: true,
    stages: [
      ['A greasy surface', 'Grease, oil films and food residues build up on kitchen surfaces.'],
      ['The formulation is applied', 'It spreads over the surface and wets the residue.'],
      ['Grease loosens', 'Lipases act on fats and oils, proteases on proteins and amylases on starch.'],
      ['Wiping', 'After the contact time, loosened residue is rinsed and wiped away.'],
      ['Surface after wiping', 'Follow the product label for surfaces and contact time.'],
    ],
  },
  dishpure: {
    soil: 'grease', tool: 'rinse', area: [0.36, 0.22, 0.48, 0.4], foam: true, surfactants: true,
    stages: [
      ['A dirty utensil', 'Grease-coated surfaces, dried food and cooking residues.'],
      ['Liquid is applied', 'Applied to a wet sponge and worked over the utensil.'],
      ['Foam forms', 'Surfactants reduce interfacial tension and help emulsify oily residues.'],
      ['Washing and rinsing', 'Loosened food particles and grease are removed with the water.'],
      ['After rinsing', 'Rinse thoroughly with water.'],
    ],
  },
  floorzyme: {
    soil: 'dirt', tool: 'mop', area: [0.03, 0.76, 0.92, 0.22], enzymes: true, surfactants: true,
    stages: [
      ['A soiled floor', 'Spills, dirt and organic residues on frequently used floors.'],
      ['Diluted solution spreads', 'Surfactants enhance surface wetting.'],
      ['Enzymes act', 'Selected enzymes break down susceptible organic residues.'],
      ['Mopping', 'Loosened contaminants are dispersed and lifted by the mop.'],
      ['Floor after mopping', 'Suitable for compatible washable floors.'],
    ],
  },
  fabwash: {
    soil: 'stain', tool: 'rinse', area: [0.12, 0.34, 0.76, 0.48], foam: true, surfactants: true, enzymes: true,
    stages: [
      ['A stain in the fibres', 'Particulate dirt, oily deposits and organic stains.'],
      ['Detergent wets the fabric', 'The measured dose reaches into the textile surface.'],
      ['Surfactants and enzymes act', 'Surfactants loosen and disperse; enzymes, where present, target organic stains.'],
      ['Washing and rinsing', 'Loosened soil leaves with the wash water.'],
      ['Fabric after washing', 'Follow the care label.'],
    ],
  },
  washguard: {
    soil: 'deposit', tool: 'wipe', area: [0.04, 0.64, 0.92, 0.34], surfactants: true,
    stages: [
      ['Soap residue and marks', 'Soap residues, mineral deposits and body oils on washroom surfaces.'],
      ['Spray and wait', 'Applied to the surface and left for the recommended contact time.'],
      ['Deposits loosen', 'Ingredients wet the surface and loosen what has deposited.'],
      ['Wiping', 'Contaminants are removed by wiping and rinsing.'],
      ['Surface after wiping', 'For compatible washroom surfaces.'],
    ],
  },
  bowlguard: {
    soil: 'deposit', tool: 'brush', area: [0.54, 0.58, 0.32, 0.22], foam: true,
    stages: [
      ['Deposits in the bowl', 'Stains, mineral deposits and organic residues.'],
      ['Applied beneath the rim', 'The neck of the bottle directs the liquid under the rim.'],
      ['Contact time', 'The formulation contacts the soiled surface and loosens deposits.'],
      ['Brushing', 'Brushing disperses what has loosened.'],
      ['After flushing', 'Flushing carries it away.'],
    ],
  },
  glasscleaner: {
    soil: 'smudge', tool: 'squeegee', area: [0.02, 0.02, 0.96, 0.96],
    stages: [
      ['Fingerprints on glass', 'Fingerprints, dust, oily smudges and water marks.'],
      ['Spray onto the glass', 'A light spray reaches the surface film.'],
      ['The film is released', 'Selected cleaning agents help lift surface films.'],
      ['Wiping across', 'Wiped with a clean, dry microfibre cloth or squeegee.'],
      ['Clear finish', 'Designed for a streak-conscious finish.'],
    ],
  },
  mirrorshine: {
    soil: 'smudge', tool: 'wipe', area: [0.385, 0.215, 0.305, 0.36],
    stages: [
      ['Smears on the mirror', 'Fingerprints, smears and fine deposits reduce clarity.'],
      ['A light spray', 'Sprayed onto the surface or the cloth.'],
      ['Marks loosen', 'Cleaning components spread and loosen the contaminants.'],
      ['Wiping evenly', 'A clean microfibre cloth removes them.'],
      ['Clear reflection', 'Formulated to minimise visible streaking.'],
    ],
  },
  exportguard: {
    soil: 'dirt', tool: 'rinse', area: [0.14, 0.26, 0.68, 0.34], enzymes: true,
    stages: [
      ['Post-harvest produce', 'Surface residues from cultivation, harvest and handling.'],
      ['Diluted treatment', 'Prepared at the recommended dilution and brought into contact.'],
      ['Enzymes act', 'Selected enzymes break down susceptible organic materials.'],
      ['Rinsing where specified', 'Rinse where the product protocol calls for it.'],
      ['After treatment', 'A treatment concept, used under validated conditions.'],
    ],
  },
  facepure: {
    soil: 'skin', tool: 'rinse', area: [0.29, 0.14, 0.42, 0.58], foam: true, surfactants: true, pump: true,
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
