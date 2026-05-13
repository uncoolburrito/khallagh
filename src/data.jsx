/* Mock data + image lookups. All photography from Unsplash (no auth needed). */

const UNSPLASH = {
  // Editorial hero — woman in flowing dress
  hero1:    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=80&auto=format&fit=crop',
  hero2:    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=80&auto=format&fit=crop',
  hero3:    'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=900&q=80&auto=format&fit=crop',
  // Editorial accents
  ed1:      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80&auto=format&fit=crop',
  ed2:      'https://images.unsplash.com/photo-1485518882345-15568b007407?w=800&q=80&auto=format&fit=crop',
  ed3:      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80&auto=format&fit=crop',
  ed4:      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80&auto=format&fit=crop',
  ed5:      'https://images.unsplash.com/photo-1551803091-e20673f15770?w=800&q=80&auto=format&fit=crop',
  ed6:      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80&auto=format&fit=crop',
  // Garment / atelier
  fabric1:  'https://images.unsplash.com/photo-1558769132-92e6b8e3a575?w=600&q=80&auto=format&fit=crop',
  atelier1: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80&auto=format&fit=crop',
  atelier2: 'https://images.unsplash.com/photo-1581338834647-b0fb40704e21?w=900&q=80&auto=format&fit=crop',
  sewing1:  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=900&q=80&auto=format&fit=crop',
  // Mood board
  mood1:    'https://images.unsplash.com/photo-1483721310020-03333e577078?w=500&q=80&auto=format&fit=crop',
  mood2:    'https://images.unsplash.com/photo-1518049362265-d5b2a6b00b37?w=500&q=80&auto=format&fit=crop',
  mood3:    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&q=80&auto=format&fit=crop',
  mood4:    'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=500&q=80&auto=format&fit=crop',
  mood5:    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&q=80&auto=format&fit=crop',
  mood6:    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80&auto=format&fit=crop',
  mood7:    'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=500&q=80&auto=format&fit=crop',
  mood8:    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500&q=80&auto=format&fit=crop',
  // Portrait avatars (designers / tailors)
  av1:      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop',
  av2:      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80&auto=format&fit=crop',
  av3:      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop',
  av4:      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop',
  av5:      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop',
  av6:      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80&auto=format&fit=crop',
  // Tailor portfolio
  port1:    'https://images.unsplash.com/photo-1551803091-e20673f15770?w=400&q=80&auto=format&fit=crop',
  port2:    'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&q=80&auto=format&fit=crop',
  port3:    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&q=80&auto=format&fit=crop',
  port4:    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80&auto=format&fit=crop',
  // Reference images uploaded by customer
  ref1:     'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&q=80&auto=format&fit=crop',
  ref2:     'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&q=80&auto=format&fit=crop',
  // Fabric swatches
  sw_silk:    'https://images.unsplash.com/photo-1606293926249-ed22fdb13c92?w=300&q=80&auto=format&fit=crop',
  sw_velvet:  'https://images.unsplash.com/photo-1566275529824-cca6d008f3da?w=300&q=80&auto=format&fit=crop',
  sw_linen:   'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=300&q=80&auto=format&fit=crop',
  sw_cotton:  'https://images.unsplash.com/photo-1597983073512-99a4f3a4eaa3?w=300&q=80&auto=format&fit=crop',
  sw_wool:    'https://images.unsplash.com/photo-1599837565318-67429bde7162?w=300&q=80&auto=format&fit=crop',
  sw_denim:   'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=300&q=80&auto=format&fit=crop',
};

const STYLISTS_QUOTES = [
  { name: 'Renée K., Paris', body: 'I described "a coat that feels like a Joan Didion essay." They got it. First try.' },
  { name: 'Imani O., Brooklyn', body: 'My tailor never understood what I meant by "drape." Seeing it in 3D first changed everything.' },
  { name: 'Sofía R., Mexico City', body: 'For my wedding I wanted something that wasn\'t in any store. Atelier built it in three weeks.' },
];

const MOOD_LIBRARY = [
  { id: 'm1', img: 'mood1', tag: 'Slip dress' },
  { id: 'm2', img: 'mood2', tag: 'Wool coat' },
  { id: 'm3', img: 'mood3', tag: 'Tailored blazer' },
  { id: 'm4', img: 'mood4', tag: 'Linen set' },
  { id: 'm5', img: 'mood5', tag: 'Evening gown' },
  { id: 'm6', img: 'mood6', tag: 'Wrap dress' },
  { id: 'm7', img: 'mood7', tag: 'Trouser suit' },
  { id: 'm8', img: 'mood8', tag: 'Knit set' },
];

const MEASUREMENT_POINTS = [
  // x/y as % of body silhouette, label, video duration
  { id: 'neck',     label: 'Neck',           x: 50, y: 11, v: '0:48' },
  { id: 'shoulder', label: 'Shoulder width', x: 50, y: 17, v: '1:02' },
  { id: 'chest',    label: 'Bust',           x: 50, y: 26, v: '1:15' },
  { id: 'underbust',label: 'Underbust',      x: 50, y: 32, v: '0:42' },
  { id: 'waist',    label: 'Natural waist',  x: 50, y: 40, v: '0:58' },
  { id: 'hip',      label: 'Hip',            x: 50, y: 50, v: '1:08' },
  { id: 'thigh',    label: 'Thigh',          x: 44, y: 60, v: '0:50' },
  { id: 'knee',     label: 'Knee',           x: 46, y: 72, v: '0:36' },
  { id: 'inseam',   label: 'Inseam',         x: 56, y: 70, v: '1:20' },
  { id: 'arm',      label: 'Arm length',     x: 28, y: 36, v: '0:52' },
  { id: 'bicep',    label: 'Bicep',          x: 30, y: 28, v: '0:40' },
  { id: 'wrist',    label: 'Wrist',          x: 22, y: 50, v: '0:30' },
  { id: 'back',     label: 'Back length',    x: 72, y: 24, v: '1:05' },
  { id: 'rise',     label: 'Front rise',     x: 60, y: 45, v: '0:55' },
];

const TAILORS = [
  {
    id: 't1', name: 'Mira Adesanya', city: 'Brooklyn, NY', rating: 4.94, reviews: 137,
    avatar: 'av4', portfolio: ['port1','port2','port3','port4'],
    delivery: '14–18 days', specialty: 'Eveningwear & silk',
    materials: 184, labor: 310, platform: 60, shipping: 22,
    note: 'I love working with silk charmeuse — happy to source from my Garment District supplier.'
  },
  {
    id: 't2', name: 'Atelier Rivière', city: 'Montréal, QC', rating: 4.88, reviews: 92,
    avatar: 'av5', portfolio: ['port3','port4','port1','port2'],
    delivery: '18–24 days', specialty: 'Tailored coats & suiting',
    materials: 165, labor: 295, platform: 55, shipping: 34,
    note: 'Studio with two seamstresses. We pad-stitch lapels by hand — that\'s our signature.'
  },
  {
    id: 't3', name: 'Hana Sato', city: 'Lisbon, Portugal', rating: 4.81, reviews: 64,
    avatar: 'av6', portfolio: ['port2','port3','port4','port1'],
    delivery: '10–14 days', specialty: 'Day dresses & separates',
    materials: 142, labor: 220, platform: 44, shipping: 41,
    note: 'Fastest turnaround of the three bidders. Linens and lightweight wools are my home turf.'
  },
];

const DESIGNER = {
  id: 'd1', name: 'Lucie Marchetti', tagline: 'Senior designer · Milan',
  avatar: 'av2', joined: '2024',
};

const PRODUCTION_MILESTONES = [
  { id: 'sourced',  label: 'Materials sourced',     hint: 'Silk charmeuse arrived from supplier in NJ' },
  { id: 'cut',      label: 'Pattern cut',            hint: 'Pieces cut from your block; photos attached' },
  { id: 'fit',      label: 'First virtual fitting',  hint: 'Optional 15-min video call with Mira' },
  { id: 'stitch',   label: 'Final stitching',        hint: 'Hand-finished seams in progress' },
  { id: 'qa',       label: 'Quality check',          hint: 'Independent QA on measurements & finish' },
  { id: 'shipped',  label: 'Shipped',                hint: 'DHL Express · tracking provided' },
];

const DESIGNER_QUEUE = [
  {
    id: 'q1', customer: 'Anaïs L.', city: 'Paris', budget: '$540–$720',
    occasion: 'Sister\'s wedding · garden ceremony in June',
    brief: 'A long slip dress in clay or champagne silk. Cowl neck, bias cut, no slit. Not too "wedding."',
    refs: ['ref1','ref2'], fabric: 'Silk', status: 'New', age: '12 min',
  },
  {
    id: 'q2', customer: 'Theodora K.', city: 'London', budget: '$320–$460',
    occasion: 'Everyday wear', brief: 'A cream linen jumpsuit, wide leg, deep pockets, no buttons.',
    refs: ['mood4','mood7'], fabric: 'Linen', status: 'In progress', age: '2 hr',
  },
  {
    id: 'q3', customer: 'Jules M.', city: 'Antwerp', budget: '$900–$1,200',
    occasion: 'Studio portrait series', brief: 'Oversized double-breasted wool coat, charcoal, dropped shoulder.',
    refs: ['mood2','mood3'], fabric: 'Wool', status: 'Awaiting brief', age: '5 hr',
  },
  {
    id: 'q4', customer: 'Priya S.', city: 'Toronto', budget: '$220–$340',
    occasion: 'Diwali dinner', brief: 'Velvet wrap top with kimono sleeves, deep plum, no shoulder pads.',
    refs: ['mood5','mood8'], fabric: 'Velvet', status: 'Revisions', age: '1 day',
  },
];

const TAILOR_FEED = [
  { id: 'b1', title: 'Bias-cut silk slip dress', customer: 'Anaïs L.', city: 'Paris',
    budget: '$540–$720', fabric: 'Silk charmeuse', deadline: 'Approved 2 hr ago', heat: 'Hot' },
  { id: 'b2', title: 'Cream linen jumpsuit',     customer: 'Theodora K.', city: 'London',
    budget: '$320–$460', fabric: 'Belgian linen', deadline: 'Approved yesterday', heat: 'Open' },
  { id: 'b3', title: 'Oversized wool overcoat',  customer: 'Jules M.', city: 'Antwerp',
    budget: '$900–$1,200', fabric: 'Italian wool melton', deadline: 'Approved 3 days ago', heat: 'Open' },
  { id: 'b4', title: 'Velvet wrap top',          customer: 'Priya S.', city: 'Toronto',
    budget: '$220–$340', fabric: 'Cotton velvet', deadline: 'Approved 4 days ago', heat: 'Cooling' },
];

const FABRIC_CATALOG = [
  { id: 'f1', name: 'Silk charmeuse',     supplier: 'B&J Fabrics, NY',   price: '$48/yd',  swatch: 'sw_silk',   stock: 'In stock' },
  { id: 'f2', name: 'Belgian linen',      supplier: 'Libeco',            price: '$32/yd',  swatch: 'sw_linen',  stock: 'In stock' },
  { id: 'f3', name: 'Italian wool melton',supplier: 'Mood Fabrics',      price: '$62/yd',  swatch: 'sw_wool',   stock: '3 yd left' },
  { id: 'f4', name: 'Cotton velvet',      supplier: 'Dharma Trading',    price: '$28/yd',  swatch: 'sw_velvet', stock: 'In stock' },
  { id: 'f5', name: 'Pima cotton lawn',   supplier: 'Spechler-Vogel',    price: '$22/yd',  swatch: 'sw_cotton', stock: 'In stock' },
  { id: 'f6', name: 'Japanese selvedge',  supplier: 'Cone Mills',        price: '$54/yd',  swatch: 'sw_denim',  stock: 'Backorder' },
];

window.AT = {
  UNSPLASH, STYLISTS_QUOTES, MOOD_LIBRARY, MEASUREMENT_POINTS,
  TAILORS, DESIGNER, PRODUCTION_MILESTONES, DESIGNER_QUEUE,
  TAILOR_FEED, FABRIC_CATALOG,
};
