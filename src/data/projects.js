import { publicAsset } from '../utils/publicAsset'

export const renaatusImage = (path) => publicAsset(path)

const projectList = [
  {
    id: 'renaatus-varam',
    title: 'Renaatus Varam',
    location: 'Kalapatti, Coimbatore',
    region: 'India',
    category: 'Residential',
    status: 'Ongoing',
    year: '2026',
    metric: '144 homes',
    description:
      'The group’s first high-rise premium residential project in India: Vastu-compliant 2 and 3 BHK homes in a gated community.',
    image: renaatusImage('/images/varam/brochure/gatehouse-dusk.jpg'),
    featured: true,
    details:
      'In the heart of Kalapatti, Renaatus Varam brings timeless values and contemporary living together through Vastu-compliant homes, private rooftop gardens and a central clubhouse.',
    facts: [
      ['Homes', '144 across 2 blocks'],
      ['Configurations', '2 & 3 BHK'],
      ['Super built-up', '1,139–1,407 sq ft'],
      ['RERA', 'TN/11/BUILDING/0202/2025'],
    ],
    amenities: [
      'Fully equipped gym',
      'Rooftop gardens',
      'Clubhouse',
      'Sky lounge',
      'Indoor games room',
      'Kids’ play area',
      'Coworking space',
      'Landscaped garden',
    ],
    gallery: [
      '/images/varam/elevation-dusk.jpg',
      '/images/varam/rooftop-garden.jpg',
      '/images/varam/games-lounge.jpg',
      '/images/film/living-room.jpg',
      '/images/film/hallway.jpg',
    ].map((path) => renaatusImage(path)),
  },
  {
    id: 'medavakkam-grade-separator',
    title: 'Medavakkam Grade Separator',
    location: 'Chennai, Tamil Nadu',
    region: 'India',
    category: 'Infrastructure',
    status: 'Completed',
    year: '2023',
    metric: '2.96 km',
    description:
      'Built between 2018 and 2023, one of the longest flyovers within Chennai city.',
    image: renaatusImage('/images/portfolio/roads.jpg'),
  },
  {
    id: 'renacon-aac-perundurai',
    title: 'Renacon AAC Plant, Perundurai',
    location: 'Perundurai, Tamil Nadu',
    region: 'India',
    category: 'Manufacturing',
    status: 'Completed',
    year: '2023',
    metric: '1,500 m³ / day',
    description:
      'The second-largest AAC manufacturing facility in Asia, supplying Renacon blocks across South India.',
    image: renaatusImage('/images/film/factory-aerial.jpg'),
    gallery: [
      '/images/film/factory-aerial.jpg',
      '/images/film/factory-line.jpg',
      '/images/film/factory-blocks.jpg',
    ],
  },
  {
    id: 'renaatus-irumathi',
    title: 'Renaatus Irumathi',
    location: 'Maldives',
    region: 'International',
    category: 'Residential',
    status: 'Ongoing',
    year: '2026',
    description:
      'A luxury residential project conceived as a product for local families in the Maldives.',
    image: renaatusImage('/images/portfolio/irumathi.jpg'),
  },
  {
    id: 'renaatus-jawahiru',
    title: 'Renaatus Jawahiru',
    location: 'Maldives',
    region: 'International',
    category: 'Residential',
    status: 'Ongoing',
    year: '2026',
    description:
      'The third Renaatus real estate project in the Maldives, following Skyside.',
    image: renaatusImage('/images/portfolio/hulhumale-apartments.jpg'),
  },
  {
    id: 'skyside',
    title: 'Skyside by Renaatus',
    location: 'Maldives',
    region: 'International',
    category: 'Residential',
    status: 'Completed',
    year: '2018',
    metric: '392 homes',
    description:
      'A seaside residential development of towers and the group’s second real estate project in the Maldives.',
    image: renaatusImage('/images/portfolio/skyside.jpg'),
  },
  {
    id: 'ithaa-muiy',
    title: 'Renaatus Ithaa Muiy',
    location: 'Maldives',
    region: 'International',
    category: 'Residential',
    status: 'Completed',
    year: '2018',
    description:
      'A landmark housing project recognised with the Best Residential Building (Overseas) award.',
    image: renaatusImage('/images/portfolio/ithaa-muiy.jpg'),
  },
  {
    id: 'supreme-court-mauritius',
    title: 'Supreme Court Complex',
    location: 'Port Louis, Mauritius',
    region: 'International',
    category: 'Public & Institutional',
    status: 'Completed',
    year: '2019',
    description:
      'Completed on schedule and within the initial estimated cost, with timely completion appreciated by Prime Minister Narendra Modi.',
    image: renaatusImage('/images/portfolio/supreme-court-mauritius.jpg'),
  },
  {
    id: 'naidupeta-fibre-cement',
    title: 'Naidupeta Fibre Cement Board Plant',
    location: 'Naidupeta, Andhra Pradesh',
    region: 'India',
    category: 'Manufacturing',
    status: 'Completed',
    year: '2026',
    description:
      'The group’s fourth manufacturing unit, adding fibre cement boards to the Renacon range.',
    image: renaatusImage('/images/film/factory-blocks.jpg'),
  },
  {
    id: 'erode-road-over-bridge',
    title: 'Road Over Bridge, Erode',
    location: 'Erode, Tamil Nadu',
    region: 'India',
    category: 'Infrastructure',
    status: 'Completed',
    year: '2019',
    description:
      'Completed early, earning a memento from the Chief Minister of Tamil Nadu.',
    image: renaatusImage('/images/portfolio/erode-rob.jpg'),
  },
  {
    id: 'tnhb-erode',
    title: 'Tamil Nadu Housing Board, Erode',
    location: 'Erode, Tamil Nadu',
    region: 'India',
    category: 'Residential',
    status: 'Completed',
    year: '2015',
    description: 'Housing delivered for the Tamil Nadu Housing Board in Erode.',
    image: renaatusImage('/images/portfolio/tnhb-erode.jpg'),
  },
  {
    id: 'erode-railway-station',
    title: 'Erode Railway Station',
    location: 'Erode, Tamil Nadu',
    region: 'India',
    category: 'Infrastructure',
    status: 'Completed',
    year: '1974',
    description:
      'The project that began the family’s construction legacy under Mr Palaniappa Gounder and the RPP Group.',
    image: renaatusImage('/images/journey/erode-junction.jpg'),
  },
]

export const projects = projectList.map((project) => ({
  ...project,
  gallery: (project.gallery || [project.image]).map((path) => renaatusImage(path)),
}))

export const timeline = [
  ['Roots', 'Where it began', 'Mr Palaniappa Gounder starts the family construction legacy.'],
  ['1974', 'RPP Punkodi Bluemetal', 'Stone quarrying, material supply and transport operations begin.'],
  ['1980s', 'A new generation', 'Mr R. P. Selvasundaram carries the construction and infrastructure operations forward.'],
  ['2008', 'Renaatus Group is founded', 'The group grows from the roots of the RPP Group.'],
  ['2011', 'Into the Maldives', 'International execution begins with projects for the Government of India.'],
  ['2012', 'Renacon AAC blocks', 'AAC block manufacturing begins under Renacon.'],
  ['2016', 'Into Mauritius', 'International execution extends to Mauritius.'],
  ['2019', 'Supreme Court Complex', 'Renaatus completes the Supreme Court Complex in Mauritius.'],
  ['2023', 'Perundurai plant', 'A 1,500 m³/day AAC plant opens at Perundurai.'],
  ['2026', 'Renaatus Varam', 'The group launches its first high-rise premium residential project in India.'],
]
