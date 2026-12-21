export const NAV_ITEMS = [
  { id: 'explore', label: 'Explore' },
  { id: 'about', label: 'About' },
  { id: 'collections', label: 'Collections' },
  { id: 'story', label: 'Our Story' },
]

export const SHARED_UI = {
  ctaText: 'Explore Collection',
  headerCta: 'Sell Your Classic',
}

export const VEHICLES = [
  {
    id: 'volt',
    index: '01',
    shortName: 'Volt',
    name: 'Vajra Volt',
    subtitle: 'VAJRA VOLT',
    headlineLines: ['OWN A PIECE OF', 'AUTOMOTIVE', 'HISTORY.'],
    description:
      'Discover beautifully preserved vintage cars, handpicked for their character, craftsmanship, and unforgettable stories.',
    heroImage: '/images/vajra-hero-scene.jpg',
    studioImage: '/images/vajra-car-studio.jpg',
    year: 'Commission 01',
    finish: 'Glacier Ice Blue',
    swatch: '#9EBAC4',
    accent: '#A8C4CE',
    skyBase: '#556066',
    floorBase: '#E1E9EE',
    gradientBg:
      'linear-gradient(180deg, #4c565c 0%, #5f6a70 34%, #687379 58%, #8c989f 70%, #d2dde3 78%, #e2eaef 86%, #d6e0e6 100%)',
    allocation: 'Available for commission',
    summary:
      'Brushed stainless roll hoop, removable soft-top roof panel, forged five-spoke wheels, and dual-motor electric propulsion tuned for coastal touring.',
    specs: [
      {
        id: 'volt-acceleration',
        label: '0–100 km/h',
        value: '3.6 s',
        detailTitle: 'Instant Electric Torque',
        detail:
          'Precision torque vectoring delivers linear, silent acceleration from standstill to 100 km/h in 3.6 seconds without interrupting the classic analogue poise.',
        metric: '640 Nm peak torque',
      },
      {
        id: 'volt-drivetrain',
        label: 'Dual motor AWD',
        value: '540 hp',
        detailTitle: 'Balanced All-Wheel Architecture',
        detail:
          'Independent front and rear permanent-magnet motors distribute power dynamically across all four corners while preserving a low center of gravity.',
        metric: '48 / 52 weight split',
      },
      {
        id: 'volt-range',
        label: 'Estimated range',
        value: '760 km',
        detailTitle: 'Grand Touring Endurance',
        detail:
          'A structurally integrated 104 kWh high-density pack supports long alpine weekends, with 800 V DC fast charging adding 300 km in under 18 minutes.',
        metric: '104 kWh solid-pack',
      },
      {
        id: 'volt-topSpeed',
        label: 'Top speed',
        value: '250 km/h',
        detailTitle: 'Track-Calibrated Aero',
        detail:
          'Electronically limited at 250 km/h with a heritage ducktail rear deck that cuts lift at highway velocity while maintaining clean 1970s coachwork.',
        metric: 'Electronically governed',
      },
    ],
  },
  {
    id: 'apex',
    index: '02',
    shortName: 'Apex',
    name: 'Vajra Apex',
    subtitle: 'VAJRA APEX',
    headlineLines: ['PRECISION BUILT', 'FOR EVERY', 'CORNER.'],
    description:
      'A twin-turbocharged rear-drive coupe engineered for tactile balance, sharp turn-in, and unmistakable track-bred focus.',
    heroImage: '/images/vajra-apex-scene.jpg',
    studioImage: '/images/vajra-apex-scene.jpg',
    year: 'Commission 02',
    finish: 'Racing Yellow',
    swatch: '#EAB81F',
    accent: '#F0CB51',
    skyBase: '#4B4C44',
    floorBase: '#ECEBE4',
    gradientBg:
      'linear-gradient(180deg, #43453f 0%, #55564d 36%, #646356 60%, #999789 72%, #dfded5 80%, #ecebe4 88%, #e2e0d7 100%)',
    allocation: '2 build slots left',
    summary:
      'Finished in vivid Racing Yellow with forged dark five-spoke wheels, yellow calipers, a 3.0L twin-turbo flat-six, and an 8-speed PDK gearbox weighing just 1,470 kg.',
    specs: [
      {
        id: 'apex-acceleration',
        label: '0–100 km/h',
        value: '4.1 s',
        detailTitle: 'Launch-Ready Precision',
        detail:
          'Crisp 8-speed dual-clutch gearing pairs with rear-wheel traction to sprint to 100 km/h in 4.1 seconds with immediate mid-range response.',
        metric: '8-speed PDK',
      },
      {
        id: 'apex-power',
        label: '3.0L Twin-Turbo',
        value: '394 hp',
        detailTitle: 'Flat-Six Architecture',
        detail:
          'Low-slung twin-turbocharged flat-six produces 394 hp (290 kW) and a broad, tractable torque curve tuned for canyon and circuit driving.',
        metric: '290 kW · RWD',
      },
      {
        id: 'apex-torque',
        label: 'Peak torque',
        value: '450 Nm',
        detailTitle: 'Featherweight Agility',
        detail:
          'At 1,470 kg curb weight, 450 Nm of torque propels the Vajra Apex out of tight hairpins with composure and vivid steering feedback.',
        metric: '1,470 kg curb weight',
      },
      {
        id: 'apex-topSpeed',
        label: 'Top speed',
        value: '294 km/h',
        detailTitle: 'Autobahn Stability',
        detail:
          'Wind-tunnel sculpted flanks and active rear cooling louvers keep the nose planted cleanly all the way to its 294 km/h terminal velocity.',
        metric: 'Rear-wheel drive',
      },
    ],
  },
  {
    id: 'nova',
    index: '03',
    shortName: 'Nova',
    name: 'Vajra Nova',
    subtitle: 'VAJRA NOVA',
    headlineLines: ['SCULPTED POWER', 'WITHOUT', 'COMPROMISE.'],
    description:
      'Aggressive widebody aerodynamics and a handcrafted biturbo V8 unite with refined grand-touring luxury and everyday poise.',
    heroImage: '/images/vajra-nova-scene.jpg',
    studioImage: '/images/vajra-nova-scene.jpg',
    year: 'Commission 03',
    finish: 'Champagne Bronze',
    swatch: '#C9A68B',
    accent: '#D8B9A0',
    skyBase: '#4E4A49',
    floorBase: '#EAE7E4',
    gradientBg:
      'linear-gradient(180deg, #433f3e 0%, #585250 36%, #68605c 60%, #9b928d 72%, #dedad6 80%, #eae7e4 88%, #dfdbd7 100%)',
    allocation: 'Waitlist open',
    summary:
      'Satin champagne-bronze widebody coachwork equipped with a fixed rear aero wing, panoramic glass roof, forged multi-spoke wheels, and a handcrafted 4.0L V8 biturbo.',
    specs: [
      {
        id: 'nova-acceleration',
        label: '0–100 km/h',
        value: '3.7 s',
        detailTitle: 'Effortless Surge',
        detail:
          'Immediate twin-scroll boost catapults the Vajra Nova from rest to 100 km/h in 3.7 seconds with refined traction control and acoustic drama.',
        metric: 'AMG-C 63 S Coupe',
      },
      {
        id: 'nova-power',
        label: '4.0L V8 Biturbo',
        value: '503 hp',
        detailTitle: 'Handcrafted V8 Powerplant',
        detail:
          'Built one engine per master technician, delivering 503 hp between 5,500 and 6,250 rpm with seamless mid-gear pull and bold character.',
        metric: '@ 5,500–6,250 rpm',
      },
      {
        id: 'nova-transmission',
        label: 'Transmission',
        value: '9-speed',
        detailTitle: 'MCT Multi-Clutch Shifting',
        detail:
          'Wet start-off clutch delivers razor-sharp downshifts under braking and whisper-smooth highway cruising across nine well-spaced ratios.',
        metric: 'SPEEDSHIFT MCT',
      },
      {
        id: 'nova-capacity',
        label: 'Grand touring',
        value: '4 Seats',
        detailTitle: 'Everyday Usability',
        detail:
          'Sculpted bucket seating for four beneath a panoramic glass canopy pairs bespoke Vajra Aero Pack styling with full grand-touring comfort.',
        metric: 'Panorama glass roof',
      },
    ],
  },
  {
    id: 'aero',
    index: '04',
    shortName: 'Aero',
    name: 'Vajra Aero',
    subtitle: 'VAJRA AERO',
    headlineLines: ['TIMELESS FORM.', 'AERODYNAMIC', 'LEGACY.'],
    description:
      'An heirloom tribute to 1934 coachbuilding artistry—sweeping fenders, teardrop profile, and pure sculptural drama.',
    heroImage: '/images/vajra-aero-scene.jpg',
    studioImage: '/images/vajra-aero-scene.jpg',
    year: 'Commission 04',
    finish: 'Obsidian Gloss Black',
    swatch: '#B8229B',
    accent: '#E05AC8',
    skyBase: '#31343B',
    floorBase: '#E4E7EC',
    gradientBg:
      'linear-gradient(180deg, #282b31 0%, #373a42 36%, #454852 58%, #858894 72%, #d8dce3 80%, #e6e9ef 88%, #d7dbe2 100%)',
    allocation: 'Private allocation',
    summary:
      'Inspired by the legendary 1934 Type 57SC silhouette, dressed in deep obsidian lacquer with chrome twin headlamps and a riveted dorsal aero spine.',
    specs: [
      {
        id: 'aero-era',
        label: 'Heritage era',
        value: '1934',
        detailTitle: 'Golden Age of Streamlining',
        detail:
          'Honors the birth of pre-war teardrop aerodynamics, re-executed with modern metallurgy, balanced suspension, and gallery-grade paintwork.',
        metric: 'Concours inspiration',
      },
      {
        id: 'aero-type',
        label: 'Model lineage',
        value: '57SC',
        detailTitle: 'Iconic Atlantic Silhouette',
        detail:
          'Characterized by its low-slung chassis, dramatic sweeping pontoon fenders, split windscreen, and unmistakable dorsal seam detailing.',
        metric: 'Low-slung chassis',
      },
      {
        id: 'aero-topSpeed',
        label: 'Top speed',
        value: '360 km/h',
        detailTitle: 'Re-Imagined Velocity',
        detail:
          'Clean streamlined bodywork pairs heritage proportion with modern high-speed engineering capable of a benchmark 360 km/h.',
        metric: 'Aero-tuned body',
      },
      {
        id: 'aero-class',
        label: 'Classification',
        value: 'Vintage GT',
        detailTitle: 'Collector Flagship',
        detail:
          'Offered strictly by private commission for discerning collectors seeking a singular centerpiece uniting history and performance.',
        metric: 'Bespoke atelier build',
      },
    ],
  },
]

export const PERFORMANCE_SPECS = VEHICLES[0].specs

export const STORY_MILESTONES = [
  {
    year: '1934',
    title: 'Streamlined Heritage',
    copy: 'The Vajra Aero pays homage to the dawn of aerodynamic coachbuilding—long bonnets, sculpted fenders, and pure sculptural restraint.',
  },
  {
    year: '1973',
    title: 'Timeless Proportion',
    copy: 'The Vajra Volt honors the compact wheelbase, upright greenhouse, and unmistakable side silhouette of golden-era European grand tourers.',
  },
  {
    year: 'Today',
    title: 'Four Distinct Icons',
    copy: 'From silent electric restomods to twin-turbo precision and handcrafted V8 drama, every Vajra leaves the atelier as an individual commission.',
  },
]
