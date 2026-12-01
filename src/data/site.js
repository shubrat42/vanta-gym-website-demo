export const categories = [
  {
    id: 'cardio',
    index: '01',
    title: 'Cardio',
    image: '/images/cat-cardio.webp',
    imageSmall: '/images/cat-cardio-560.webp',
    alt: 'Athlete sprinting on a commercial treadmill under a hard side light',
  },
  {
    id: 'strength',
    index: '02',
    title: 'Strength Machines',
    image: '/images/cat-strength.webp',
    imageSmall: '/images/cat-strength-560.webp',
    alt: 'Athlete gripping the handles of a pin-loaded chest press machine',
  },
  {
    id: 'free-weights',
    index: '03',
    title: 'Free Weights',
    image: '/images/cat-freeweights.webp',
    imageSmall: '/images/cat-freeweights-560.webp',
    alt: 'A heavy steel rack loaded with matte black hex dumbbells',
  },
  {
    id: 'benches',
    index: '04',
    title: 'Benches & Racks',
    image: '/images/cat-benches.webp',
    imageSmall: '/images/cat-benches-560.webp',
    alt: 'Power rack with an Olympic barbell and flat bench under a spotlight',
  },
  {
    id: 'functional',
    index: '05',
    title: 'Functional Training',
    image: '/images/cat-functional.webp',
    imageSmall: '/images/cat-functional-560.webp',
    alt: 'Athlete training on a dual cable cross machine in a dark gym',
  },
];

export const series = [
  {
    id: 'cardio',
    index: '01',
    kicker: 'Cardio Series',
    title: 'Cardio, refined.',
    filter: 'cardio',
    color: '#e3d9c4',
    ink: '#141311',
    sectionTint: '#17160f',
    description:
      'Quiet motion, considered ergonomics and consoles that stay out of the way. A conditioning floor that feels as good at minute forty as it did at minute one.',
    cta: 'Explore cardio',
    image: '/images/product-treadmill.webp',
    imageSmall: '/images/product-treadmill-700.webp',
    alt: 'Matte black commercial treadmill with a low-profile console',
  },
  {
    id: 'pin-loaded',
    index: '02',
    kicker: 'Pin Loaded Series',
    title: 'Guidance that feels natural.',
    filter: 'strength',
    color: '#a9aca6',
    ink: '#141311',
    sectionTint: '#161714',
    description:
      'Converging arms, dialled-in pivot points and a weight stack that runs smooth through every rep. Strength training with nothing to fight but the weight.',
    cta: 'Explore strength',
    image: '/images/product-chest.webp',
    imageSmall: '/images/product-chest-700.webp',
    alt: 'Pin-loaded chest press machine on a warm studio backdrop',
  },
  {
    id: 'plate-loaded',
    index: '03',
    kicker: 'Plate Loaded Series',
    title: 'Raw, controlled power.',
    filter: 'strength',
    color: '#b34a2d',
    ink: '#f6f1e6',
    sectionTint: '#1d110c',
    description:
      'Heavy-gauge steel, long tracks and a stance that lets athletes load up without hesitation. Built to take the kind of work that leaves a mark on the floor.',
    cta: 'Explore plate loaded',
    image: '/images/product-legpress.webp',
    imageSmall: '/images/product-legpress-700.webp',
    alt: 'Plate-loaded strength machine with a large footplate',
  },
  {
    id: 'cable',
    index: '04',
    kicker: 'Cable & Functional',
    title: 'No fixed path.',
    filter: 'functional',
    color: '#14372e',
    ink: '#f4efe4',
    sectionTint: '#0d1a15',
    description:
      'Dual pulleys, free-moving handles and room to rotate, reach and pull. The corner of the gym where programming opens up and members find their own work.',
    cta: 'Explore functional',
    image: '/images/product-cable.webp',
    imageSmall: '/images/product-cable-700.webp',
    alt: 'Dual adjustable pulley cable machine on a warm studio backdrop',
  },
];

export const equipment = [
  {
    id: 'arc-treadmill-a9',
    name: 'Arc Treadmill A9',
    category: 'cardio',
    categoryLabel: 'Cardio',
    image: '/images/product-treadmill.webp',
    imageSmall: '/images/product-treadmill-700.webp',
    alt: 'Arc Treadmill A9 commercial treadmill',
    description:
      'A commercial treadmill with a generous running surface, a low-profile console and a deck that stays composed under long, daily use.',
  },
  {
    id: 'vector-chest-press',
    name: 'Vector Pin-Loaded Chest Press',
    category: 'strength',
    categoryLabel: 'Strength Machines',
    image: '/images/product-chest.webp',
    imageSmall: '/images/product-chest-700.webp',
    alt: 'Vector pin-loaded chest press machine',
    description:
      'Converging press arms and an adjustable seat create a stable, natural pressing path for members of every size.',
  },
  {
    id: 'linear-leg-press',
    name: '45° Linear Leg Press',
    category: 'strength',
    categoryLabel: 'Strength Machines',
    image: '/images/product-legpress.webp',
    imageSmall: '/images/product-legpress-700.webp',
    alt: '45 degree linear leg press machine',
    description:
      'A plate-loaded leg press with a long, smooth track, a wide footplate and a frame that keeps its footing when the load gets serious.',
  },
  {
    id: 'dual-pulley',
    name: 'Dual Adjustable Pulley',
    category: 'functional',
    categoryLabel: 'Functional Training',
    image: '/images/product-cable.webp',
    imageSmall: '/images/product-cable-700.webp',
    alt: 'Dual adjustable pulley cable machine',
    description:
      'Two independently adjustable pulleys built for pressing, pulling, rotation and everything a coach writes between the two.',
  },
  {
    id: 'olympic-flat-bench',
    name: 'Olympic Flat Bench',
    category: 'benches',
    categoryLabel: 'Benches & Racks',
    image: '/images/product-bench.webp',
    imageSmall: '/images/product-bench-700.webp',
    alt: 'Olympic flat bench with barbell and rack',
    description:
      'A fixed flat bench on a heavy-gauge frame, with a firm pad that holds position under a loaded bar.',
  },
  {
    id: 'hex-dumbbell-set',
    name: 'Hex Dumbbell Set',
    category: 'free-weights',
    categoryLabel: 'Free Weights',
    image: '/images/product-dumbbell.webp',
    imageSmall: '/images/product-dumbbell-700.webp',
    alt: 'Rack of hex dumbbells in a commercial gym',
    description:
      'Urethane-coated hex dumbbells with knurled steel handles, built to survive drops, racks and a full training floor.',
  },
  {
    id: 'adjustable-utility-bench',
    name: 'Adjustable Utility Bench',
    category: 'benches',
    categoryLabel: 'Benches & Racks',
    image: '/images/product-bench.webp',
    imageSmall: '/images/product-bench-700.webp',
    alt: 'Adjustable utility bench for commercial gyms',
    description:
      'A multi-position bench for flat, incline and decline work, with a quick, positive adjustment and a stable base.',
  },
];

export const services = [
  {
    index: '01',
    title: 'Gym Setup',
    image: '/images/service-setup.webp',
    imageSmall: '/images/service-setup-900.webp',
    width: 1200,
    height: 800,
    alt: 'Empty premium gym with rows of black strength machines and morning light',
    description:
      'From first floor plan to opening day. We plan the layout, specify the equipment and build a facility around how members actually move.',
  },
  {
    index: '02',
    title: 'Equipment Installation',
    image: '/images/service-install.webp',
    imageSmall: '/images/service-install-900.webp',
    width: 1000,
    height: 667,
    alt: 'Power rack and Olympic bench installed under a single overhead light',
    description:
      'Delivery, assembly and calibration handled by our own team, with the floor left clean and every station ready to load.',
  },
  {
    index: '03',
    title: 'Gym Consultation',
    image: '/images/service-consult.webp',
    imageSmall: '/images/service-consult-900.webp',
    width: 1200,
    height: 800,
    alt: 'Commercial gym interior with barbell and rows of machines',
    description:
      'An honest read on your space, your mix and your budget — including what to keep, what to replace and where the floor is working against you.',
  },
  {
    index: '04',
    title: 'Maintenance & Support',
    image: '/images/service-care.webp',
    imageSmall: '/images/service-care-900.webp',
    width: 1000,
    height: 667,
    alt: 'Close-up of an athlete using a cable machine',
    description:
      'Scheduled servicing and fast-response repairs that keep cables, stacks and consoles in service instead of out of order.',
  },
];

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'strength', label: 'Strength' },
  { id: 'free-weights', label: 'Free Weights' },
  { id: 'benches', label: 'Benches' },
  { id: 'functional', label: 'Functional' },
];
