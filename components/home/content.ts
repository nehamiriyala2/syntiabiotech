// Home page copy. Facts come from content/source.md; photos are illustrative (see CREDITS.md).

export const PILLARS = [
  { image: 'pillar-sprout', alt: 'A single green sprout rising from dark soil', title: 'Sustainable solutions', text: 'Probiotics, biopesticides, biofertilizers and feed supplements made to support health, productivity and the environment.' },
  { image: 'pillar-scientist', alt: 'A researcher in goggles examining a test tube of liquid', title: 'Research', text: 'Research programs that develop improved Bacillus strains and formulations for diverse applications.' },
  { image: 'pillar-quality', alt: 'Rows of sample tubes in a rack', title: 'Quality', text: 'Rigorous testing protocols for consistent product performance and safety.' },
];

export const INDUSTRY_CARDS = [
  { image: 'ind-agriculture', alt: 'Crop rows at sunset', title: 'Agriculture', text: 'Biopesticides and biofertilizers' },
  { image: 'ind-animal', alt: 'Cattle feeding in a barn', title: 'Animal nutrition', text: 'Feed supplements and gut health boosters' },
  { image: 'ind-aquaculture', alt: 'Fish farm pens on a lake', title: 'Aquaculture', text: 'Probiotics, feed supplements and immunity boosters' },
  { image: 'ind-wastewater', alt: 'Settling tanks of a water treatment works from above', title: 'Wastewater treatment', text: 'Bioremediation and eco-friendly solutions' },
  { image: 'ind-food', alt: 'A bowl of yogurt with strawberries', title: 'Food', text: 'Probiotics and immunity boosters' },
];

export const WHY = [
  { title: 'Four Bacillus species', text: 'B. subtilis, B. licheniformis, B. coagulans and B. amyloliquefaciens.',
    icon: 'M6.5 4h4a2.5 2.5 0 010 5h-4a2.5 2.5 0 010-5zM13.5 11h4a2.5 2.5 0 010 5h-4a2.5 2.5 0 010-5zM7.5 17h4a2.5 2.5 0 010 5h-4a2.5 2.5 0 010-5z' },
  { title: 'Fermentation engineering', text: 'Experience in fermentation engineering and materials science, from research to manufacturing.',
    icon: 'M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M7.500 15h9' },
  { title: 'Formulations for your problem', text: 'Tailored formulations that address specific challenges and requirements.',
    icon: 'M4 6h10M18 6h2M4 12h3M11 12h9M4 18h12M18 6a2 2 0 11-4 0 2 2 0 014 0zM11 12a2 2 0 11-4 0 2 2 0 014 0zM20 18a2 2 0 11-4 0 2 2 0 014 0z' },
  { title: 'Tested for consistency', text: 'Testing protocols check performance and safety.',
    icon: 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5' },
];

export const PRODUCT_PHOTOS = {
  probiotics: { image: 'prod-probiotics', alt: 'Poultry at a feeder' },
  'bio-inputs': { image: 'prod-bioinputs', alt: 'Young plants in soil' },
  aquaculture: { image: 'prod-aquaculture', alt: 'Circular fish pens at sea' },
  enzymes: { image: 'prod-enzymes', alt: 'Laboratory pipettes on a stand' },
} as const;
