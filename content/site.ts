// All visible copy and contact details. Facts come from content/source.md (the old site).
// Unconfirmed claims are deliberately left out: see the TODO list in source.md.

export const CONTACT = {
  company: 'Synthia Biotech Private Limited',
  address: 'Villa no: 105, MAK Projects, Srisailam highway, Hyderabad. 501359',
  phones: ['8501994640', '9000002003'],
  email: 'Synthia.biotech@gmail.com',
  hours: [
    ['Monday - Friday', '9:00 AM - 6:00 PM'],
    ['Saturday', '10:00 AM - 2:00 PM'],
    ['Sunday', 'Closed'],
  ],
  instagram: 'https://www.instagram.com/synthia.biotech',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/r-and-d/', label: 'R&D' },
  { href: '/products/', label: 'Products' },
  { href: '/contact/', label: 'Contact' },
];

export const INDUSTRIES = [
  { name: 'Agriculture', offer: 'Biofertilizers, Biostimulants' },
  { name: 'Animal Nutrition', offer: 'Feed supplements, Gut health boosters' },
  { name: 'Aquaculture', offer: 'Probiotics, Feed supplements, Immunity boosters' },
  { name: 'Home and Personal Care', offer: 'Cleaning, hygiene and personal care products' },
];

export const STRENGTHS = [
  { title: 'Cutting-edge R&D', text: 'Our research team continuously innovates to develop new strains and formulations.' },
  { title: 'Microbial Expertise', text: 'Specialized in Bacillus strains with proven benefits across multiple applications.' },
  { title: 'Customized Solutions', text: 'We develop tailored formulations to address specific challenges and requirements.' },
  { title: 'Quality Assurance', text: 'Rigorous testing protocols ensure consistent product performance and safety.' },
];

export type Category = {
  id: 'probiotics' | 'bio-inputs' | 'aquaculture' | 'enzymes';
  name: string;
  text: string;
  uses: { title: string; text: string }[];
};

export const CATEGORIES: Category[] = [
  {
    id: 'probiotics',
    name: 'Probiotics',
    text: 'Specialized Bacillus strains for gut health and immune support in livestock and aquaculture.',
    uses: [
      { title: 'Gut health', text: 'Bacillus species such as B. subtilis, B. licheniformis and B. pumilus improve gut health in fish and shrimp.' },
      { title: 'Stress and immunity', text: 'Reduces stress, enhances immune responses and increases survival rates in aquaculture systems.' },
      { title: 'Animal nutrition', text: 'Feed supplements and gut health boosters.' },
    ],
  },
  {
    id: 'bio-inputs',
    name: 'Biofertilizers & Biostimulants',
    text: 'Bacillus-based solutions that stimulate plant growth, support strong roots and shoots, and help crops make better use of soil nutrients.',
    uses: [
      { title: 'Plant growth promotion', text: 'Produces phytohormones (IAA, gibberellins) that stimulate plant growth.' },
      { title: 'Root and shoot development', text: 'Supports stronger roots and vigorous shoot growth.' },
      { title: 'Nutrient uptake', text: 'Helps crops take up and use soil nutrients.' },
      { title: 'Nitrogen fixation', text: 'Certain Bacillus species enhance soil fertility by fixing nitrogen.' },
      { title: 'Phosphate solubilization', text: 'Converts unavailable phosphorus into usable forms, boosting crop growth.' },
      { title: 'Drought and stress tolerance', text: 'Enhances plant resilience under harsh environmental conditions.' },
    ],
  },
  {
    id: 'aquaculture',
    name: 'Aquaculture Enhancers',
    text: 'Probiotics and feed supplements designed to improve growth rates and disease resistance in aquatic species.',
    uses: [
      { title: 'Pathogen control', text: 'Produces antimicrobial compounds that inhibit harmful bacteria like Vibrio spp.' },
      { title: 'Water quality', text: 'Breaks down organic waste and reduces ammonia, nitrites and nitrates, preventing toxic buildup.' },
      { title: 'Biofloc formation', text: 'Supports microbial communities that enhance nutrient recycling and water clarity.' },
      { title: 'Eco-friendly alternative', text: 'Reduces reliance on antibiotics, making aquaculture more sustainable.' },
    ],
  },
  {
    id: 'enzymes',
    name: 'Industrial Enzymes',
    text: 'Bacillus-derived enzymes for various industrial applications, including waste treatment and bio-remediation.',
    uses: [
      { title: 'Proteases', text: 'Used in detergents, leather processing and the food industry.' },
      { title: 'Amylases', text: 'Essential for starch breakdown in baking, brewing and textile industries.' },
      { title: 'Lipases', text: 'Break down fats, used in biodegradable cleaners and biodiesel production.' },
      { title: 'Cellulases and xylanases', text: 'Improve paper, textile and biofuel industries by degrading plant materials.' },
      { title: 'Pectinases', text: 'Used in fruit juice clarification and wine production.' },
    ],
  },
];

export const STRAINS = [
  {
    name: 'Bacillus subtilis',
    text: 'Versatile strain with applications in agriculture, food production, and enzyme manufacturing.',
    focus: ['Plant growth promotion', 'Biosurfactant production', 'Antimicrobial compounds', 'Enzyme production'],
  },
  {
    name: 'Bacillus licheniformis',
    text: 'Industrial workhorse known for producing enzymes and antibiotics at commercial scale.',
    focus: ['Bioremediation capabilities', 'Thermostable enzymes', 'Biosurfactant production'],
  },
  {
    name: 'Bacillus coagulans',
    text: 'Probiotic strain used in animal nutrition and human dietary supplements.',
    focus: ['Heat stability', 'Gastrointestinal survival', 'Immune modulation'],
  },
  {
    name: 'Bacillus amyloliquefaciens',
    text: 'Agricultural strain with strong plant-growth promotion and biocontrol properties.',
    focus: ['Antifungal metabolites', 'Root colonization', 'Induced systemic resistance', 'Siderophore production'],
  },
];
