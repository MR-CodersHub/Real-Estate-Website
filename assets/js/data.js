/* ==========================================================================
   VALEN ESTATES — STRUCTURED SAMPLE PORTFOLIO DATASET
   NOTE (SRS Section 14 & TC-18 Compliance):
   All property records, pricing, metrics, team profiles, client reviews,
   office details, and contact endpoints in this file are clearly marked
   demonstration placeholders for layout and functional testing.
   Replace with client-approved verified data prior to production launch.
   ========================================================================== */

window.VALEN_CONFIG = {
  brandName: 'VALEN',
  brandSub: 'ESTATES',
  isDemoData: true,
  // Official business contact & WhatsApp endpoints
  whatsappNumber: '919876543210',
  displayPhone: '+91 9876543210',
  telHref: 'tel:+919876543210',
  email: 'enquiries@valen-estates.example',
  officeAddress: 'Suite 1400, Sample Architectural District (To be confirmed by client)',
  businessHours: 'Mon – Sat: 09:30 – 19:00 | Sun: By private appointment',
  mapCoordsLabel: 'Demo Pin · Approved Office Coordinates Pending',
  disclaimerShort: 'Demo showcase portfolio — replace sample listings, figures, and contact details with approved client data before launch.'
};

window.VALEN_DEFAULT_PROPERTIES = [
  {
    id: 'VE-101',
    slug: 'cliffside-villa',
    title: 'The Cliffside Residence',
    subtitle: 'Cantilevered concrete sanctuary above calm coastal waters',
    category: 'Residential',
    type: 'Villa',
    status: 'Available',
    featured: true,
    isNew: true,
    mosaicSlot: 'tall',
    location: 'Coastal Ridge',
    city: 'Sample Bay District',
    priceValue: 4850000,
    priceLabel: '$4,850,000',
    priceSuffix: 'Guide (Sample)',
    areaSqFt: 6420,
    bedrooms: 5,
    bathrooms: 6,
    parking: 3,
    yearBuilt: 2025,
    plotSize: '0.68 Acres',
    agentId: 'AG-01',
    images: [
      'assets/images/prop-cliffside-villa.jpg',
      'assets/images/prop-oak-stone-villa.jpg',
      'assets/images/hero-residential.jpg',
      'assets/images/hero-main.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'Set along an elevated coastal ridge, this sample villa study demonstrates our editorial presentation for bespoke cantilevered residences. Board-formed concrete planes frame uninterrupted sea horizons, paired with warm recessed cedar soffits, full-height bronze-anodised glazing, and an infinity pool aligned to dusk reflections.',
    overviewHighlights: [
      'Double-height oceanfront living gallery with acoustic oak slats',
      'Zero-edge heated infinity pool with basalt sun terrace',
      'Private lower-level wellness suite, sauna, and screening room',
      'Smart architectural lighting, geothermal climate, and solar array'
    ],
    amenities: [
      'Infinity Pool', 'Ocean Panorama', 'Private Gym', 'Wine Cellar',
      'Home Cinema', 'Smart Automation', '3-Car Garage', 'Elevator',
      'Staff Suite', 'Landscaped Deck', 'EV Charging', '24/7 Security'
    ],
    specifications: {
      'Structure': 'Post-tensioned architectural concrete & steel',
      'Glazing': 'Low-iron triple-glazed bronze aluminium frames',
      'Flooring': 'Honed limestone & smoked European oak',
      'Ceiling Height': '3.8 m main living / 3.2 m suites',
      'Energy Rating': 'Sample Target: Class A+ Passive Envelope',
      'Tenure': 'Freehold (Sample Record)'
    },
    floorPlans: [
      { label: 'Ground Level', area: '3,480 sq ft', summary: 'Arrival courtyard, double-height living gallery, show kitchen, dining pavilion, guest suite, and infinity pool deck.' },
      { label: 'Upper Level', area: '2,120 sq ft', summary: 'Primary coastal suite with private cantilevered terrace, dressing gallery, stone bath, and three en-suite bedrooms.' },
      { label: 'Lower Wellness', area: '820 sq ft', summary: 'Private screening lounge, temperature-controlled cellar, cedar sauna, gym, and service quarters.' }
    ],
    nearby: [
      { place: 'Coastal Promenade (Demo)', distance: '4 min drive' },
      { place: 'International Marina (Demo)', distance: '9 min drive' },
      { place: 'Private Academy (Demo)', distance: '12 min drive' },
      { place: 'City Financial Core (Demo)', distance: '24 min drive' }
    ],
    addedOrder: 12
  },
  {
    id: 'VE-102',
    slug: 'courtyard-house',
    title: 'The Courtyard Home',
    subtitle: 'Introverted twilight sanctuary with slatted timber privacy screens',
    category: 'Residential',
    type: 'Independent House',
    status: 'Available',
    featured: true,
    isNew: true,
    mosaicSlot: 'left-bottom',
    location: 'Botanical Quarter',
    city: 'Greenridge North',
    priceValue: 2640000,
    priceLabel: '$2,640,000',
    priceSuffix: 'Guide (Sample)',
    areaSqFt: 4180,
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    yearBuilt: 2024,
    plotSize: '0.32 Acres',
    agentId: 'AG-02',
    images: [
      'assets/images/prop-courtyard-home.jpg',
      'assets/images/blog-interiors.jpg',
      'assets/images/prop-maple-pavilion.jpg',
      'assets/images/prop-oak-stone-villa.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'An architectural townhouse study wrapped around a planted internal lightwell. Vertical dark timber fins filter afternoon sun while basalt walkways and warm recessed lanterns guide arrival through a quiet walled garden.',
    overviewHighlights: [
      'Central planted courtyard bringing diffused daylight to every room',
      'Hand-trowelled mineral plaster interiors with bronze hardware',
      'Separate garden studio suitable for library or private office',
      'Integrated rainwater harvesting and shaded outdoor dining'
    ],
    amenities: [
      'Internal Courtyard', 'Private Garden', 'Home Office Studio', 'Underfloor Heating',
      'Stone Kitchen', 'Security System', 'EV Charger', 'Outdoor Kitchen', 'Walk-in Pantry'
    ],
    specifications: {
      'Structure': 'Monolithic concrete facade with timber louvres',
      'Glazing': 'Acoustic floor-to-ceiling sliding courtyard doors',
      'Flooring': 'Flamed basalt exterior, honed travertine interior',
      'Ceiling Height': '3.4 m ground / 3.0 m upper',
      'Energy Rating': 'Sample Target: Class A',
      'Tenure': 'Freehold (Sample Record)'
    },
    floorPlans: [
      { label: 'Ground Level', area: '2,380 sq ft', summary: 'Gated basalt entry, central atrium tree, open living/dining wing, kitchen, and detached garden studio.' },
      { label: 'Upper Level', area: '1,800 sq ft', summary: 'Primary bedroom suite facing courtyard canopy, two secondary suites, and quiet reading landing.' }
    ],
    nearby: [
      { place: 'Botanical Park (Demo)', distance: '3 min walk' },
      { place: 'Arts & Design District (Demo)', distance: '7 min drive' },
      { place: 'Regional Rail Link (Demo)', distance: '10 min drive' },
      { place: 'Medical Centre (Demo)', distance: '14 min drive' }
    ],
    addedOrder: 11
  },
  {
    id: 'VE-103',
    slug: 'maple-pavilion',
    title: 'Maple Pavilion',
    subtitle: 'Low-slung modernist pavilion framed by mature garden canopy',
    category: 'Residential',
    type: 'Villa',
    status: 'Under Construction',
    featured: true,
    isNew: true,
    mosaicSlot: 'tr-top',
    location: 'Hillside Estates',
    city: 'Cedar Valley',
    priceValue: 3290000,
    priceLabel: '$3,290,000',
    priceSuffix: 'Est. (Sample)',
    areaSqFt: 4860,
    bedrooms: 4,
    bathrooms: 5,
    parking: 3,
    yearBuilt: 2026,
    plotSize: '0.52 Acres',
    agentId: 'AG-01',
    images: [
      'assets/images/prop-maple-pavilion.jpg',
      'assets/images/prop-oak-stone-villa.jpg',
      'assets/images/hero-main.jpg',
      'assets/images/prop-courtyard-home.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'Single-level living refined to pure horizon lines. Deep overhanging eaves shelter expansive terraces framed by sculptural maple foliage, turning shifting twilight into part of the interior composition.',
    overviewHighlights: [
      'Seamless indoor-outdoor terrace spanning 22 metres',
      'Bespoke brushed-bronze kitchen monolith with concealed prep room',
      'Geothermal radiant floors beneath wide-plank oak',
      'Private gated driveway framed by natural boulder landscaping'
    ],
    amenities: [
      'Single-Level Layout', 'Lap Pool', 'Private Terrace', 'Chef Pantry',
      'Solar Roof', '3-Car Garage', 'Gated Entry', 'Fireplace', 'Smart HVAC'
    ],
    specifications: {
      'Structure': 'Exposed concrete frame with deep steel canopy',
      'Glazing': 'Pocket sliding corner glass walls',
      'Flooring': 'Wide-plank smoked oak & poured terrazzo',
      'Ceiling Height': '3.6 m continuous datum',
      'Energy Rating': 'Sample Target: Net-Zero Ready',
      'Tenure': 'Freehold (Sample Record)'
    },
    floorPlans: [
      { label: 'Main Pavilion', area: '4,860 sq ft', summary: 'Linear bedroom wing separated from social living pavilion by a glazed gallery overlooking the lap pool.' }
    ],
    nearby: [
      { place: 'Golf & Country Club (Demo)', distance: '6 min drive' },
      { place: 'Hillside Lookout Trail (Demo)', distance: '2 min walk' },
      { place: 'Boutique Village (Demo)', distance: '11 min drive' },
      { place: 'Airport Corridor (Demo)', distance: '29 min drive' }
    ],
    addedOrder: 10
  },
  {
    id: 'VE-104',
    slug: 'oak-stone-villa',
    title: 'Oak & Stone Residence',
    subtitle: 'Warm limestone hearth paired with smoked oak architectural millwork',
    category: 'Residential',
    type: 'Apartment',
    status: 'Available',
    featured: true,
    isNew: false,
    mosaicSlot: 'tr-mid',
    location: 'Gallery Square',
    city: 'Harbour Central',
    priceValue: 1920000,
    priceLabel: '$1,920,000',
    priceSuffix: 'Guide (Sample)',
    areaSqFt: 2840,
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    yearBuilt: 2024,
    plotSize: 'Duplex Residence',
    agentId: 'AG-04',
    images: [
      'assets/images/prop-oak-stone-villa.jpg',
      'assets/images/blog-interiors.jpg',
      'assets/images/prop-skyline-penthouse.jpg',
      'assets/images/hero-residential.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'A quiet urban sanctuary balancing monumental stone massing with tactile warmth. Designed for collectors and executives seeking effortless lock-and-leave luxury minutes from cultural venues.',
    overviewHighlights: [
      'Floor-to-ceiling honed limestone hearth wall',
      'Custom vertical smoked oak joinery with concealed storage',
      'Private lift lobby serving just one residence per floor',
      'Concierge desk, resident lounge, and wellness pavilion'
    ],
    amenities: [
      'Private Lift Lobby', '24/7 Concierge', 'Fireplace', 'Smart Lighting',
      'Acoustic Glazing', 'Valet Parking', 'Residents Lounge', 'Gym Access'
    ],
    specifications: {
      'Structure': 'Boutique concrete mid-rise (18 residences)',
      'Glazing': 'Acoustic laminated curtain wall',
      'Flooring': 'Wide-format natural limestone & oak',
      'Ceiling Height': '3.3 m clear',
      'Energy Rating': 'Sample Target: Class A',
      'Tenure': 'Long Leasehold (Sample Record)'
    },
    floorPlans: [
      { label: 'Residence Plate', area: '2,840 sq ft', summary: 'Direct lift foyer opens to living gallery with fireplace, recessed study, open dining, and three private bedroom suites.' }
    ],
    nearby: [
      { place: 'Museum Quarter (Demo)', distance: '5 min walk' },
      { place: 'Fine Dining Row (Demo)', distance: '3 min walk' },
      { place: 'Metro Interchange (Demo)', distance: '6 min walk' },
      { place: 'Harbourfront Park (Demo)', distance: '8 min drive' }
    ],
    addedOrder: 9
  },
  {
    id: 'VE-105',
    slug: 'desert-pavilion',
    title: 'Desert Pavilion',
    subtitle: 'Horizontal rammed-earth retreat shaped by horizon light',
    category: 'Residential',
    type: 'Independent House',
    status: 'Sold',
    featured: true,
    isNew: false,
    mosaicSlot: 'bottom-mid',
    location: 'High Mesa Reserve',
    city: 'West Plateau',
    priceValue: 3750000,
    priceLabel: '$3,750,000',
    priceSuffix: 'Archived (Sample)',
    areaSqFt: 5120,
    bedrooms: 4,
    bathrooms: 4,
    parking: 3,
    yearBuilt: 2023,
    plotSize: '1.80 Acres',
    agentId: 'AG-01',
    images: [
      'assets/images/prop-desert-pavilion.jpg',
      'assets/images/prop-oak-stone-villa.jpg',
      'assets/images/blog-interiors.jpg',
      'assets/images/banner-timeless.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'An archived showcase illustrating low-impact desert architecture. Thick insulated concrete walls anchor the pavilion against arid winds while a single amber-lit entry cuts cleanly through dusk gravel courts.',
    overviewHighlights: [
      'High thermal-mass envelope minimizing cooling loads',
      'Unobstructed 270-degree horizon and stargazing courtyard',
      'Private desert reflection basin and shaded fire terrace',
      'Independent two-suite guest casita'
    ],
    amenities: [
      'Guest Casita', 'Stargazing Court', 'Fire Terrace', 'Solar Microgrid',
      'Water Storage', 'Private Drive', 'Studio Wing', 'Thermal Walls'
    ],
    specifications: {
      'Structure': 'Insulated board-formed concrete & rammed earth',
      'Glazing': 'Solar-control low-E bronze steel frames',
      'Flooring': 'Power-trowelled mineral concrete',
      'Ceiling Height': '3.5 m',
      'Energy Rating': 'Sample Target: Off-grid Capable',
      'Tenure': 'Freehold (Sample Record)'
    },
    floorPlans: [
      { label: 'Site & Main Level', area: '5,120 sq ft', summary: 'Linear main pavilion joined via covered colonnade to detached guest casita and courtyard parking court.' }
    ],
    nearby: [
      { place: 'Reserve Trailhead (Demo)', distance: '1 min walk' },
      { place: 'Wellness Retreat (Demo)', distance: '15 min drive' },
      { place: 'Regional Airport (Demo)', distance: '38 min drive' },
      { place: 'Market Town (Demo)', distance: '22 min drive' }
    ],
    addedOrder: 8
  },
  {
    id: 'VE-106',
    slug: 'barbican-monolith',
    title: 'The Monolith Terrace',
    subtitle: 'Board-formed dark concrete architectural residence with recessed balconies',
    category: 'Residential',
    type: 'Villa',
    status: 'Available',
    featured: true,
    isNew: true,
    mosaicSlot: 'bottom-right',
    location: 'Waterfront Sanctuary',
    city: 'Eastbend',
    priceValue: 4120000,
    priceLabel: '$4,120,000',
    priceSuffix: 'Guide (Sample)',
    areaSqFt: 5640,
    bedrooms: 5,
    bathrooms: 5,
    parking: 3,
    yearBuilt: 2025,
    plotSize: '0.75 Acres',
    agentId: 'AG-04',
    images: [
      'assets/images/prop-riverbend-estate.jpg',
      'assets/images/hero-main.jpg',
      'assets/images/prop-oak-stone-villa.jpg',
      'assets/images/hero-residential.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'Sculpted from deeply textured dark concrete, this brutalist residence showcases dramatic vertical proportions, wind-sheltered recessed loggias, and timeless monochrome massing crafted for architectural collectors.',
    overviewHighlights: [
      'Deeply recessed concrete loggias providing passive solar shading',
      'Board-formed monolithic exterior requiring minimal lifecycle upkeep',
      'Acoustic triple-glazed sliders opening to private terrace bays',
      'Dedicated gallery corridor and double-height reading lounge'
    ],
    amenities: [
      'Waterfront Jetty', 'Skylight Atrium', 'Cinema Lounge', 'Outdoor Dining',
      'Smart Security', '3-Car Garage', 'Guest Wing', 'Garden Lighting'
    ],
    specifications: {
      'Structure': 'Two-storey concrete cantilever with steel trusses',
      'Glazing': 'Full-height thermally broken curtain glass',
      'Flooring': 'Basalt tile & oiled walnut boards',
      'Ceiling Height': '3.7 m living / 3.1 m upper',
      'Energy Rating': 'Sample Target: Class A+',
      'Tenure': 'Freehold (Sample Record)'
    },
    floorPlans: [
      { label: 'Ground & River Deck', area: '3,140 sq ft', summary: 'Double-height reception, glazed dining wing opening to riverside terrace, catering kitchen, and guest suite.' },
      { label: 'Upper Cantilever', area: '2,500 sq ft', summary: 'Primary riverside suite with terrace, three en-suite bedrooms, and gallery study.' }
    ],
    nearby: [
      { place: 'Riverside Rowing Club (Demo)', distance: '5 min drive' },
      { place: 'Forest Preserve (Demo)', distance: '6 min drive' },
      { place: 'International School (Demo)', distance: '14 min drive' },
      { place: 'Central Business District (Demo)', distance: '21 min drive' }
    ],
    addedOrder: 7
  },
  {
    id: 'VE-107',
    slug: 'skyline-penthouse',
    title: 'Obsidian Skyline Penthouse',
    subtitle: 'Full-floor penthouse above twilight city avenues',
    category: 'Residential',
    type: 'Apartment',
    status: 'Rented',
    featured: false,
    isNew: false,
    mosaicSlot: '',
    location: 'Crown District',
    city: 'Metro Centre',
    priceValue: 18500,
    priceLabel: '$18,500',
    priceSuffix: '/ month (Sample)',
    areaSqFt: 3450,
    bedrooms: 3,
    bathrooms: 4,
    parking: 2,
    yearBuilt: 2024,
    plotSize: '42nd Floor Plate',
    agentId: 'AG-02',
    images: [
      'assets/images/prop-skyline-penthouse.jpg',
      'assets/images/prop-oak-stone-villa.jpg',
      'assets/images/blog-interiors.jpg',
      'assets/images/banner-timeless.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'Occupying the entire 42nd floor of a landmark tower, this leased demonstration residence features monolithic dark marble kitchen islands, recessed bronze cove lighting, and panoramic skyline views.',
    overviewHighlights: [
      'Uninterrupted 360-degree skyline exposure',
      'Bespoke dark marble island & integrated wine vault',
      'Private lift entrance and dedicated concierge',
      'Acoustic glazing with motorized blackout drapery'
    ],
    amenities: [
      'Skyline Views', 'Private Lift', 'Concierge', 'Wine Vault',
      'Rooftop Pool', 'Private Lounge', 'Valet Parking', 'Fitness Studio'
    ],
    specifications: {
      'Floor Level': '42nd Floor (Full Plate)',
      'Glazing': 'Acoustic floor-to-ceiling low-iron glass',
      'Flooring': 'Dark terrazzo & engineered oak',
      'Ceiling Height': '3.6 m clear',
      'Energy Rating': 'Sample Target: LEED Gold Equivalent',
      'Tenure': 'Corporate Lease (Sample Record)'
    },
    floorPlans: [
      { label: 'Penthouse Plate', area: '3,450 sq ft', summary: 'Corner skyline salon, marble culinary island, private study, and three suites positioned for quiet evening light.' }
    ],
    nearby: [
      { place: 'Financial Exchange (Demo)', distance: '4 min walk' },
      { place: 'Opera & Symphony Hall (Demo)', distance: '7 min walk' },
      { place: 'Private Aviation Lounge (Demo)', distance: '22 min drive' },
      { place: 'Express Rail Hub (Demo)', distance: '5 min walk' }
    ],
    addedOrder: 6
  },
  {
    id: 'VE-108',
    slug: 'kestrel-gated-enclave',
    title: 'Kestrel Enclave Residences',
    subtitle: 'Curated gated community of twelve architectural villas',
    category: 'Residential',
    type: 'Villa',
    status: 'Under Construction',
    featured: false,
    isNew: true,
    mosaicSlot: '',
    location: 'North Ridge',
    city: 'Cedar Valley',
    priceValue: 2980000,
    priceLabel: '$2,980,000',
    priceSuffix: 'From (Sample)',
    areaSqFt: 4320,
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    yearBuilt: 2027,
    plotSize: 'Gated Community',
    agentId: 'AG-04',
    images: [
      'assets/images/prop-gated-enclave.jpg',
      'assets/images/prop-courtyard-home.jpg',
      'assets/images/hero-residential.jpg',
      'assets/images/prop-maple-pavilion.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'A low-density gated enclave uniting twelve architect-designed residences with shared basalt walkways, warm bollard landscape lighting, clubhouse amenities, and discreet perimeter security.',
    overviewHighlights: [
      'Twelve individually oriented private villa plots',
      'Dedicated resident clubhouse, lap pool, and garden pavilion',
      'Underground utilities and EV-ready private carports',
      '24-hour manned gatehouse with license-plate access'
    ],
    amenities: [
      'Gated Security', 'Clubhouse', 'Shared Gardens', 'Walking Trails',
      'Lap Pool', 'EV Ready', 'Concierge Gate', 'Private Courtyard'
    ],
    specifications: {
      'Community Size': '12 residences across 4.5 acres',
      'Architecture': 'Uniform concrete, stone & dark timber palette',
      'Handover Target': 'Q4 2027 (Sample Schedule)',
      'Energy Rating': 'Sample Target: Class A',
      'Tenure': 'Freehold Strata (Sample Record)',
      'Parking': '2 covered + visitor bays'
    },
    floorPlans: [
      { label: 'Type A Villa', area: '4,320 sq ft', summary: 'Courtyard arrival, open garden living room, double-height dining, and four upper suites.' }
    ],
    nearby: [
      { place: 'International School (Demo)', distance: '8 min drive' },
      { place: 'Wellness Spa Club (Demo)', distance: '5 min drive' },
      { place: 'Organic Market (Demo)', distance: '9 min drive' },
      { place: 'Highway Arterial (Demo)', distance: '6 min drive' }
    ],
    addedOrder: 5
  },
  {
    id: 'VE-201',
    slug: 'meridian-glass-office',
    title: 'Meridian Glass Atrium',
    subtitle: 'Class-A commercial office complex with architectural plaza',
    category: 'Commercial',
    type: 'Commercial Space',
    status: 'Available',
    featured: true,
    isNew: true,
    mosaicSlot: '',
    location: 'Financial Quarter',
    city: 'Metro Centre',
    priceValue: 7400000,
    priceLabel: '$7,400,000',
    priceSuffix: 'Floor Plate (Sample)',
    areaSqFt: 14800,
    bedrooms: 0,
    bathrooms: 6,
    parking: 18,
    yearBuilt: 2025,
    plotSize: 'Class-A Tower',
    agentId: 'AG-03',
    images: [
      'assets/images/prop-glass-office.jpg',
      'assets/images/hero-commercial.jpg',
      'assets/images/about-studio.jpg',
      'assets/images/proj-cultural-tower.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'Flexible column-free Grade-A commercial floor plate tailored for corporate headquarters, family offices, and design practices. Features dark steel facade fins, triple-height atrium lobby, and high-speed smart elevators.',
    overviewHighlights: [
      'Column-free 14,800 sq ft floor plate with raised access floors',
      'Triple-height stone lobby with executive concierge',
      'Direct fiber redundancy and backup power generation',
      '18 allocated underground EV-ready parking bays'
    ],
    amenities: [
      'Grade-A Atrium', 'High-Speed Lifts', 'Backup Power', 'Fibre Ready',
      '18 Parking Bays', 'Boardroom Suite', 'Access Control', 'Bike Storage', 'Café Plaza'
    ],
    specifications: {
      'Sub-type': 'Corporate Office / Business Complex',
      'Floor Efficiency': '84% net-to-gross (Sample)',
      'Slab-to-Slab': '4.2 m clear height',
      'Sustainability': 'LEED Platinum Target (Sample)',
      'Occupancy': 'Immediate Fit-Out Ready',
      'Zoning': 'Commercial Core B1'
    },
    floorPlans: [
      { label: 'Full Office Plate', area: '14,800 sq ft', summary: 'Central core with 6 executive restrooms, four-sided daylight glazing, flexible open studio zones, and boardroom wing.' }
    ],
    nearby: [
      { place: 'Central Rail Terminal (Demo)', distance: '3 min walk' },
      { place: 'Stock & Trade District (Demo)', distance: '5 min walk' },
      { place: 'Five-Star Business Hotel (Demo)', distance: '2 min walk' },
      { place: 'International Airport (Demo)', distance: '26 min drive' }
    ],
    addedOrder: 4
  },
  {
    id: 'VE-202',
    slug: 'monolith-retail-showroom',
    title: 'Monolith Flagship Showroom',
    subtitle: 'Double-height luxury retail & gallery frontage on prime boulevard',
    category: 'Commercial',
    type: 'Commercial Space',
    status: 'Available',
    featured: false,
    isNew: true,
    mosaicSlot: '',
    location: 'Design Boulevard',
    city: 'Harbour Central',
    priceValue: 3850000,
    priceLabel: '$3,850,000',
    priceSuffix: 'Guide (Sample)',
    areaSqFt: 5900,
    bedrooms: 0,
    bathrooms: 3,
    parking: 8,
    yearBuilt: 2024,
    plotSize: 'Corner Frontage',
    agentId: 'AG-03',
    images: [
      'assets/images/prop-retail-showroom.jpg',
      'assets/images/hero-commercial.jpg',
      'assets/images/about-studio.jpg',
      'assets/images/prop-glass-office.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'Architectural retail and showroom flagship engineered for luxury automotive, bespoke furniture, fashion, or art gallery brands. Blackened steel frames double-height glazing across 28 metres of street frontage.',
    overviewHighlights: [
      '28 m high-visibility corner glass frontage',
      '6.4 m soaring showroom volume with travertine display plinths',
      'Mezzanine private client salon & back-of-house logistics bay',
      'Dedicated delivery entrance shielded from public boulevard'
    ],
    amenities: [
      'Corner Frontage', 'Mezzanine Salon', 'Track Lighting', 'Loading Access',
      '8 Customer Bays', 'Private Office', 'Climate Control', 'Security Glass'
    ],
    specifications: {
      'Sub-type': 'Retail Shop / Flagship Showroom',
      'Frontage Width': '28 metres corner exposure',
      'Ceiling Height': '6.4 m double-height zone',
      'Power Supply': '3-phase heavy commercial load',
      'Zoning': 'Prime Retail / Showroom',
      'Tenure': 'Freehold / Lease Option (Sample)'
    },
    floorPlans: [
      { label: 'Showroom & Mezzanine', area: '5,900 sq ft', summary: '4,200 sq ft open display floor with service bay plus 1,700 sq ft overlooking client lounge and offices.' }
    ],
    nearby: [
      { place: 'Design Museum (Demo)', distance: '4 min walk' },
      { place: 'Luxury Shopping Arcade (Demo)', distance: '2 min walk' },
      { place: 'Public Underground Garage (Demo)', distance: '1 min walk' },
      { place: 'Harbourfront Promenade (Demo)', distance: '9 min walk' }
    ],
    addedOrder: 3
  },
  {
    id: 'VE-203',
    slug: 'kuro-industrial-hub',
    title: 'Kuro Logistics & Industrial Hub',
    subtitle: 'Architectural Grade-A warehouse & light industrial campus',
    category: 'Commercial',
    type: 'Commercial Space',
    status: 'Under Construction',
    featured: false,
    isNew: false,
    mosaicSlot: '',
    location: 'Transit Corridor East',
    city: 'Port Belt',
    priceValue: 5900000,
    priceLabel: '$5,900,000',
    priceSuffix: 'Investment (Sample)',
    areaSqFt: 28500,
    bedrooms: 0,
    bathrooms: 6,
    parking: 26,
    yearBuilt: 2026,
    plotSize: '1.90 Acres',
    agentId: 'AG-03',
    images: [
      'assets/images/prop-industrial-hub.jpg',
      'assets/images/hero-commercial.jpg',
      'assets/images/prop-glass-office.jpg',
      'assets/images/banner-timeless.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'Modern industrial facility redefining logistics architecture with dark anodized cladding, clear-span 11-metre eaves, six hydraulic dock levellers, and a glazed corporate administration front block.',
    overviewHighlights: [
      '28,500 sq ft clear-span high-bay warehouse + office wing',
      '6 hydraulic dock levellers & heavy-vehicle turning apron',
      'Reinforced high-load slab & automated fire sprinkler system',
      'Rooftop solar array allocation for reduced tenant OpEx'
    ],
    amenities: [
      '6 Loading Docks', '11 m Eaves', 'Fire Suppression', 'Office Wing',
      '26 Parking Bays', 'Gated Yard', '3-Phase Power', 'CCTV Perimeter'
    ],
    specifications: {
      'Sub-type': 'Industrial / Warehouse Campus',
      'Clear Eave Height': '11.0 metres',
      'Floor Load': '50 kN/m² reinforced slab (Sample)',
      'Yard Depth': '32 m articulated truck apron',
      'Completion': 'Q3 2026 (Sample Schedule)',
      'Zoning': 'Industrial Logistics I-2'
    },
    floorPlans: [
      { label: 'Campus Plan', area: '28,500 sq ft', summary: 'Clear-span racking bay, six rear loading docks, dedicated guardhouse, and two-storey glazed admin offices.' }
    ],
    nearby: [
      { place: 'Deepwater Freight Port (Demo)', distance: '12 min drive' },
      { place: 'Interstate Freight Ring (Demo)', distance: '3 min drive' },
      { place: 'Cargo Airport Terminal (Demo)', distance: '18 min drive' },
      { place: 'Workforce Transit Stop (Demo)', distance: '4 min walk' }
    ],
    addedOrder: 2
  },
  {
    id: 'VE-301',
    slug: 'solstice-coastal-plot',
    title: 'Solstice Coastal Land Plot',
    subtitle: 'Elevated freehold sea-view parcel ready for bespoke villa build',
    category: 'Residential',
    type: 'Plot',
    status: 'Available',
    featured: false,
    isNew: true,
    mosaicSlot: '',
    location: 'Headland Reserve',
    city: 'Sample Bay District',
    priceValue: 1380000,
    priceLabel: '$1,380,000',
    priceSuffix: 'Freehold (Sample)',
    areaSqFt: 24500,
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    yearBuilt: 2026,
    plotSize: '0.56 Acres',
    agentId: 'AG-02',
    images: [
      'assets/images/prop-coastal-plot.jpg',
      'assets/images/hero-main.jpg',
      'assets/images/prop-cliffside-villa.jpg',
      'assets/images/prop-desert-pavilion.jpg'
    ],
    floorPlanImage: 'assets/images/floorplan-modern.svg',
    description: 'Rare elevated coastal land parcel bordered by natural dry-stone walls, offering unobstructed horizon exposure for buyers seeking to commission a custom single-residence architectural estate.',
    overviewHighlights: [
      '24,500 sq ft (0.56 acre) rectangular freehold site',
      'Underground power, water, and fibre ready at boundary',
      'Preliminary geotechnical & contour surveys available (demo)',
      'Low-density zoning preserving adjacent sea sightlines'
    ],
    amenities: [
      'Ocean Sightline', 'Stone Boundary', 'Utility Stubs', 'Private Access Road',
      'Surveyed Parcel', 'Low-Density Zone', 'Architectural Guidelines'
    ],
    specifications: {
      'Sub-type': 'Residential Development Plot',
      'Plot Dimensions': 'Approx. 45 m × 50 m (Sample)',
      'Max Coverage': '35% footprint allowance (Sample)',
      'Elevation': '62 m above mean sea level',
      'Access': 'Paved private estate road',
      'Tenure': 'Freehold (Sample Record)'
    },
    floorPlans: [
      { label: 'Buildable Envelope', area: '24,500 sq ft', summary: 'Indicative site setback diagram preserving coastal views and natural stone wall perimeter.' }
    ],
    nearby: [
      { place: 'Cliffside Beach Access (Demo)', distance: '5 min drive' },
      { place: 'Village Harbour (Demo)', distance: '10 min drive' },
      { place: 'Golf Links (Demo)', distance: '14 min drive' },
      { place: 'Town Centre (Demo)', distance: '18 min drive' }
    ],
    addedOrder: 1
  }
];

window.VALEN_PROJECTS = [
  {
    id: 'PRJ-01',
    title: 'The Vespera Cultural & Mixed-Use Tower',
    status: 'Ongoing',
    category: 'Mixed-Use Development',
    location: 'Harbour Arts District (Sample)',
    progress: 68,
    completion: 'Q2 2027 (Sample)',
    units: '42 Residences · 6 Gallery Floors',
    image: 'assets/images/proj-cultural-tower.jpg',
    gallery: [
      'assets/images/proj-cultural-tower.jpg',
      'assets/images/hero-commercial.jpg',
      'assets/images/prop-glass-office.jpg'
    ],
    summary: 'Sculptural curved-concrete waterfront landmark pairing private sky residences with public art galleries and a reflective water plaza.',
    amenities: ['Mirror Pool Plaza', 'Private Art Vault', 'Residents Spa', '24/7 Concierge', 'Valet Basement'],
    specs: { 'Height': '28 Storeys (Sample)', 'Architect': 'Concept Placeholder', 'Envelope': 'Architectural Precast & Low-Iron Glass' }
  },
  {
    id: 'PRJ-02',
    title: 'Kestrel Ridge Enclave',
    status: 'Ongoing',
    category: 'Gated Villa Community',
    location: 'North Ridge, Cedar Valley (Sample)',
    progress: 44,
    completion: 'Q4 2027 (Sample)',
    units: '12 Architectural Villas',
    image: 'assets/images/prop-gated-enclave.jpg',
    gallery: [
      'assets/images/prop-gated-enclave.jpg',
      'assets/images/prop-maple-pavilion.jpg',
      'assets/images/prop-courtyard-home.jpg'
    ],
    summary: 'Low-density sanctuary combining twelve custom concrete and timber villas framed by native woodlands, basalt trails, and a resident pavilion.',
    amenities: ['Private Gatehouse', 'Lap Pool Clubhouse', 'Woodland Trails', 'Underground Utilities'],
    specs: { 'Site Area': '4.5 Acres (Sample)', 'Plot Sizes': '0.28 – 0.45 Acres', 'Typology': '4–5 Bedroom Villas' }
  },
  {
    id: 'PRJ-03',
    title: 'Meridian Business Quarter',
    status: 'Completed',
    category: 'Commercial Campus',
    location: 'Financial Quarter (Sample)',
    progress: 100,
    completion: 'Delivered 2025 (Sample)',
    units: '3 Class-A Towers · Retail Plaza',
    image: 'assets/images/hero-commercial.jpg',
    gallery: [
      'assets/images/hero-commercial.jpg',
      'assets/images/prop-glass-office.jpg',
      'assets/images/prop-retail-showroom.jpg'
    ],
    summary: 'A completed commercial colonnade unifying Grade-A corporate offices, flagship ground-floor showrooms, and landscaped reflecting pools.',
    amenities: ['Executive Atrium', 'Retail Promenade', 'EV Hub (240 Bays)', 'Fibre Redundancy'],
    specs: { 'Total GLA': '310,000 sq ft (Sample)', 'Certification': 'LEED Platinum Target', 'Occupancy': 'Demo Showcase Completed' }
  },
  {
    id: 'PRJ-04',
    title: 'Coastal Terrace Collection',
    status: 'Completed',
    category: 'Residential Estates',
    location: 'Coastal Ridge (Sample)',
    progress: 100,
    completion: 'Delivered 2024 (Sample)',
    units: '6 Cliffside Residences',
    image: 'assets/images/hero-residential.jpg',
    gallery: [
      'assets/images/hero-residential.jpg',
      'assets/images/prop-cliffside-villa.jpg',
      'assets/images/prop-oak-stone-villa.jpg'
    ],
    summary: 'Intimate run of six stepped cliffside homes engineered for unobstructed sea views, wind-sheltered terraces, and timeless concrete patina.',
    amenities: ['Private Sea Steps', 'Infinity Pools', 'Solar Microgrid', 'Concierge Care'],
    specs: { 'Residences': '6 Bespoke Villas', 'Avg. Area': '5,800 sq ft (Sample)', 'Status': 'Delivered Portfolio' }
  },
  {
    id: 'PRJ-05',
    title: 'Solstice Horizon Residences',
    status: 'Upcoming',
    category: 'New Launch · Residential',
    location: 'Headland Reserve (Sample)',
    progress: 15,
    completion: 'Pre-Launch · 2028 (Sample)',
    units: '18 Panoramic Apartments & 4 Penthouses',
    image: 'assets/images/banner-timeless.jpg',
    gallery: [
      'assets/images/banner-timeless.jpg',
      'assets/images/prop-skyline-penthouse.jpg',
      'assets/images/prop-coastal-plot.jpg'
    ],
    summary: 'Upcoming cantilevered residential launch positioned above the waterfront corridor with deep dusk loggias and private lift lobbies.',
    amenities: ['Private Lift Foyer', 'Thermal Pool', 'Library Lounge', 'Concierge Wine Room'],
    specs: { 'Pre-Launch': 'Registration Open (Demo)', 'Sizes': '2,400 – 6,100 sq ft', 'Architect': 'Announcement Pending' }
  },
  {
    id: 'PRJ-06',
    title: 'Kuro Logistics Park Phase II',
    status: 'Upcoming',
    category: 'Commercial & Industrial',
    location: 'Transit Corridor East (Sample)',
    progress: 10,
    completion: 'Groundbreaking 2027 (Sample)',
    units: '8 Modular Warehouse Units',
    image: 'assets/images/prop-industrial-hub.jpg',
    gallery: [
      'assets/images/prop-industrial-hub.jpg',
      'assets/images/prop-glass-office.jpg'
    ],
    summary: 'Next-generation light industrial campus pairing clean architectural facades with flexible racking bays, solar roofs, and freight access.',
    amenities: ['11 m Clear Bays', 'Smart Yard Gate', 'Rooftop Solar', 'Office Mezzanines'],
    specs: { 'Total Area': '220,000 sq ft (Sample)', 'Unit Sizes': '18,000 – 45,000 sq ft', 'Target': 'Institutional Grade' }
  }
];

window.VALEN_AGENTS = [
  {
    id: 'AG-01',
    name: 'Adrian Hale',
    role: 'Founding Partner · Private Estates (Demo)',
    location: 'Coastal Ridge & West Plateau',
    experience: '14 Years (Sample Profile)',
    specializations: ['Architectural Villas', 'Coastal Estates', 'Off-Market Advisory'],
    languages: 'English, French',
    phone: '+91 9876543210',
    email: 'a.hale@valen-estates.example',
    image: 'assets/images/agent-1.svg',
    bio: 'Placeholder executive profile representing senior private-client residential advisory across coastal villas, collector residences, and architectural land acquisitions.'
  },
  {
    id: 'AG-02',
    name: 'Elena Moreau',
    role: 'Director · Urban Residences & Penthouses (Demo)',
    location: 'Metro Centre & Greenridge North',
    experience: '11 Years (Sample Profile)',
    specializations: ['Luxury Penthouses', 'Courtyard Homes', 'Residential Plots'],
    languages: 'English, Spanish',
    phone: '+91 9876543210',
    email: 'e.moreau@valen-estates.example',
    image: 'assets/images/agent-2.svg',
    bio: 'Placeholder director profile specializing in turnkey urban residences, executive leasing, and boutique architectural developments.'
  },
  {
    id: 'AG-03',
    name: 'Rohan Nair',
    role: 'Head of Commercial & Investment (Demo)',
    location: 'Financial Quarter & Port Belt',
    experience: '12 Years (Sample Profile)',
    specializations: ['Class-A Offices', 'Retail Showrooms', 'Industrial & Warehousing'],
    languages: 'English, Tamil, Hindi',
    phone: '+91 9876543210',
    email: 'r.nair@valen-estates.example',
    image: 'assets/images/agent-3.svg',
    bio: 'Placeholder commercial advisory lead overseeing corporate headquarters placements, flagship retail acquisitions, and industrial yield assets.'
  },
  {
    id: 'AG-04',
    name: 'Clara Lindholm',
    role: 'Senior Advisor · Gated Communities & Waterfront (Demo)',
    location: 'Cedar Valley & Eastbend',
    experience: '9 Years (Sample Profile)',
    specializations: ['Gated Enclaves', 'Waterfront Homes', 'Buyer Representation'],
    languages: 'English, Swedish',
    phone: '+91 9876543210',
    email: 'c.lindholm@valen-estates.example',
    image: 'assets/images/agent-4.svg',
    bio: 'Placeholder senior advisor guiding international families through new-launch residential enclaves, relocation searches, and waterfront purchases.'
  }
];

window.VALEN_SERVICES = [
  {
    num: '01',
    title: 'Property Buying Assistance',
    summary: 'Discreet sourcing, architectural due diligence, private viewing curation, and negotiation strategy across residential and commercial markets.',
    details: 'From defining your spatial and lifestyle brief to inspecting structural documentation and negotiating final terms, our buying desk represents your interest exclusively through closing.'
  },
  {
    num: '02',
    title: 'Property Selling & Listing Support',
    summary: 'Editorial photography, architectural staging, global private-buyer syndication, and tailored valuation guidance.',
    details: 'Every property is positioned like an architectural monograph—with twilight photography, floor-plan clarity, targeted investor outreach, and qualified private viewings only.'
  },
  {
    num: '03',
    title: 'Rental & Leasing Services',
    summary: 'Executive residential placements, corporate tenancy structuring, flagship retail leases, and industrial portfolio leasing.',
    details: 'We align discerning landlords with vetted corporate and private tenants, managing lease terms, renewal strategies, and asset presentation seamlessly.'
  },
  {
    num: '04',
    title: 'Real Estate Consultation',
    summary: 'Strategic portfolio planning, site feasibility briefings, and architect/planner introductions for ground-up acquisitions.',
    details: 'Whether acquiring a coastal land plot for a bespoke residence or repositioning an urban asset, advisors provide objective market context and coordinated specialist input.'
  },
  {
    num: '05',
    title: 'Valuation & Investment Guidance',
    summary: 'Comparative market analysis, yield benchmarking, hold-vs-sell evaluations, and commercial capital allocation frameworks.',
    details: 'Structured comparative appraisals draw on verified local transactions once connected to approved market feeds—helping owners and investors price with confidence.'
  },
  {
    num: '06',
    title: 'Legal Documentation Coordination',
    summary: 'Seamless coordination with independent conveyancers, title auditors, escrow teams, and closing counsel.',
    details: 'We orchestrate timelines, disclosure checklists, and inspection milestones alongside your appointed legal counsel so every closing proceeds without friction. (Advisory coordination only, not legal advice.)'
  }
];

window.VALEN_ARTICLES = [
  {
    id: 'BLG-01',
    featured: true,
    category: 'Market Trends',
    date: 'Demo · Dec 2026',
    readTime: '6 min read',
    author: 'VALEN Editorial (Sample)',
    title: 'Why Quiet Architectural Materiality Drives Long-Term Property Value',
    excerpt: 'An editorial guide examining how raw concrete, natural stone, balanced proportions, and daylight orientation outperform short-lived decorative trends.',
    image: 'assets/images/prop-oak-stone-villa.jpg',
    content: [
      'Across international prime markets, discerning buyers increasingly differentiate between superficial luxury finishes and enduring architectural craft. Properties shaped around natural light, honest structural materials, and generous ceiling volumes consistently retain stronger appeal across market cycles.',
      'Key value indicators include acoustic glazing quality, passive thermal envelopes, flexible floor plates that accommodate evolving work-life patterns, and timeless exterior materials—such as board-formed concrete, limestone, bronze anodised aluminium, and seasoned timber—that age with grace.',
      'Note: This article is a clearly marked demonstration insight written to showcase the editorial reader layout. Replace with approved company commentary and verified local market data prior to launch.'
    ]
  },
  {
    id: 'BLG-02',
    featured: false,
    category: 'Buying Guide',
    date: 'Demo · Nov 2026',
    readTime: '5 min read',
    author: 'Advisory Desk (Sample)',
    title: 'Checklist for Acquiring Your First Coastal or Hillside Plot',
    excerpt: 'Essential contour, geotechnical, utility setback, and sun-path evaluations to complete before closing on raw residential land.',
    image: 'assets/images/prop-coastal-plot.jpg',
    content: [
      'Purchasing raw land offers unmatched architectural freedom, yet requires disciplined upfront verification. Confirm boundary surveys, coastal or slope setback regulations, soil bearing tests, and utility stub-outs well before contract exchange.',
      'Evaluate wind exposure and winter-to-summer solar paths on site at dusk as well as midday—orienting glazed elevations properly delivers lifelong comfort and reduced energy demand.',
      'Demonstration content placeholder for layout preview. Always engage licensed local surveyors and legal counsel prior to acquisition.'
    ]
  },
  {
    id: 'BLG-03',
    featured: false,
    category: 'Investment Tips',
    date: 'Demo · Nov 2026',
    readTime: '7 min read',
    author: 'Commercial Research (Sample)',
    title: 'Evaluating Class-A Offices vs. Modern Logistics Hubs in 2027',
    excerpt: 'Comparing lease covenants, sustainability standards, tenant stickiness, and capital expenditure profiles across commercial asset classes.',
    image: 'assets/images/prop-glass-office.jpg',
    content: [
      'Commercial investors increasingly prioritize ESG-ready specifications. In offices, floor efficiency, natural daylight, transit adjacency, and flexible layouts command resilient corporate occupancy.',
      'Meanwhile, modern logistics assets differentiate through clear eave heights, articulated truck aprons, heavy floor slabs, and rooftop solar readiness—supporting long institutional leases.',
      'Placeholder analysis for template demonstration; verify figures and market assumptions with licensed financial advisors.'
    ]
  },
  {
    id: 'BLG-04',
    featured: false,
    category: 'Interior Inspiration',
    date: 'Demo · Oct 2026',
    readTime: '4 min read',
    author: 'Design Journal (Sample)',
    title: 'Designing with Shadow: Evening Lighting in Dark Architectural Homes',
    excerpt: 'How layered warm 2700K indirect lighting transforms concrete, smoked oak, and linen textures after sunset.',
    image: 'assets/images/blog-interiors.jpg',
    content: [
      'True architectural calm emerges when lighting stops trying to illuminate every corner equally. Low-glare floor washers, concealed ceiling coves, and restrained bronze sconces sculpt depth and guide circulation effortlessly.',
      'Pair matte mineral plasters and tactile linens with dark structural stone so twilight interiors feel deeply restorative rather than stark.',
      'Sample editorial content for demonstration of article cards, filtering, and reading modal.'
    ]
  },
  {
    id: 'BLG-05',
    featured: false,
    category: 'Selling Guide',
    date: 'Demo · Oct 2026',
    readTime: '5 min read',
    author: 'Listing Advisory (Sample)',
    title: 'Preparing an Architectural Residence for Private-Market Presentation',
    excerpt: 'Staging restraint, blue-hour photography timing, and technical dossier preparation that accelerate qualified offers.',
    image: 'assets/images/prop-maple-pavilion.jpg',
    content: [
      'High-calibre buyers expect clarity from the very first impression. Assemble floor plans, recent maintenance logs, utility averages, and approved architectural drawings into a clean digital dossier before private viewings commence.',
      'Schedule exterior photography at twilight when interior lighting glows gently against dusk skies, allowing architecture and landscape to read as one cohesive composition.',
      'Placeholder seller guide prepared for website prototype evaluation.'
    ]
  },
  {
    id: 'BLG-06',
    featured: false,
    category: 'Real Estate News',
    date: 'Demo · Sep 2026',
    readTime: '4 min read',
    author: 'VALEN Newsroom (Sample)',
    title: 'Mixed-Use Cultural Districts Gain Momentum Among Global Buyers',
    excerpt: 'Walkable developments blending art institutions, residences, and boutique retail lead buyer enquiry trends across showcase cities.',
    image: 'assets/images/proj-cultural-tower.jpg',
    content: [
      'Buyers relocating internationally increasingly favour neighborhoods that pair residential privacy with walkable access to galleries, dining, transit hubs, and waterfront parks.',
      'Integrated mixed-use districts thoughtfully separate private residential lift lobbies from active public plazas to maintain quiet sanctuary upstairs.',
      'Demonstration article placeholder — replace with verified press updates and approved newsroom items.'
    ]
  }
];

window.VALEN_TESTIMONIALS = [
  {
    id: 'TM-01',
    quote: 'Working with the VALEN advisory team felt structured, unhurried, and deeply attuned to architectural quality rather than generic listings.',
    author: 'Hannah Lindholm',
    avatar: 'assets/images/client-1.jpg',
    context: 'Residential Acquisition · Coastal Villa',
    transaction: 'Villa Purchase',
    rating: 5
  },
  {
    id: 'TM-02',
    quote: 'From clear floor-plan dossiers to twilight viewings, every detail communicated discretion, clarity, and real market expertise.',
    author: 'Adrian Holloway',
    avatar: 'assets/images/client-2.jpg',
    context: 'Corporate Office Placement · Financial Quarter',
    transaction: 'Commercial Lease',
    rating: 5
  },
  {
    id: 'TM-03',
    quote: 'Comparing gated villas and waterfront residences side by side made our family relocation evaluation effortless at every stage.',
    author: 'Claire Bennett',
    avatar: 'assets/images/client-3.jpg',
    context: 'Private Relocation · Courtyard Residence',
    transaction: 'Family Residence',
    rating: 5
  },
  {
    id: 'TM-04',
    quote: 'Transparent documentation coordination and calm, informed communication turned a complex commercial showroom acquisition into a seamless handover.',
    author: 'David Mercer',
    avatar: 'assets/images/client-4.jpg',
    context: 'Flagship Retail Acquisition · Design Blvd',
    transaction: 'Showroom Purchase',
    rating: 5
  },
  {
    id: 'TM-05',
    quote: 'Their marketing approach focused on restraint, architectural storytelling, and qualified private buyers rather than high-volume foot traffic.',
    author: 'Sofia Alvarez',
    avatar: 'assets/images/client-5.jpg',
    context: 'Exclusive Seller Mandate · Desert Pavilion',
    transaction: 'Private Sale',
    rating: 5
  },
  {
    id: 'TM-06',
    quote: 'Having residential, commercial, and land plots curated under one cohesive standard simplified our multi-asset portfolio review tremendously.',
    author: 'Devon Cruz',
    avatar: 'assets/images/client-6.jpg',
    context: 'Portfolio Advisory · Mixed-Use Assets',
    transaction: 'Investment Brief',
    rating: 5
  }
];
