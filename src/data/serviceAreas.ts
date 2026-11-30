export interface Faq {
  q: string;
  a: string;
}

export interface ServiceArea {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  neighborhoods: string;
  localNotes: string[];
  faqs: Faq[];
}

export const serviceAreas: ServiceArea[] = [
  {
    slug: 'electrician-beverly-hills',
    name: 'Beverly Hills',
    title: 'Electrician in Beverly Hills, CA | Milton The Electrician',
    description:
      'Professional electrician serving Beverly Hills, CA — electrical repair, panel upgrades, lighting installation, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in Beverly Hills, CA',
    intro:
      'Beverly Hills homes range from Golden Age estates to sleek modern rebuilds, and both bring real electrical demands — whole-home automation, statement lighting, EV charging, and aging infrastructure behind beautiful walls. Milton The Electrician provides professional electrical services for Beverly Hills properties, with the care and clean workmanship these homes deserve.',
    neighborhoods:
      'We serve addresses throughout Beverly Hills, including neighborhoods around N Rexford Dr, N Crescent Dr, and the flats north of Wilshire Blvd.',
    localNotes: [
      'Many Beverly Hills estates built in the 1920s–1950s still carry original panel capacity — an evaluation is worthwhile before adding modern loads.',
      'Large remodeled homes often mix new wiring with original service equipment; we trace and document what you actually have.',
      'EV charging is common here — we install Level 2 chargers with clean conduit routing for luxury garages.',
    ],
    faqs: [
      {
        q: 'Do you serve homes throughout Beverly Hills?',
        a: 'Yes — call (424) 437-1333 to confirm availability for your specific address and schedule service.',
      },
      {
        q: 'Can you work on older estate properties?',
        a: 'Yes. Older homes are a big part of our work — we evaluate panel capacity, wiring condition, and grounding, then recommend the right scope.',
      },
      {
        q: 'Can you install EV chargers for luxury garages?',
        a: 'Yes. We install Level 2 chargers with neat conduit routing and load calculations appropriate for homes with multiple EVs.',
      },
      {
        q: 'Do you coordinate with designers and contractors?',
        a: 'Yes. We work alongside remodelers and designers on lighting layouts, switching plans, and rough-in schedules.',
      },
    ],
  },
  {
    slug: 'electrician-santa-monica',
    name: 'Santa Monica',
    title: 'Electrician in Santa Monica, CA | Milton The Electrician',
    description:
      'Professional electrician serving Santa Monica, CA — electrical repair, lighting, EV chargers, panel work, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in Santa Monica, CA',
    intro:
      'From craftsmen bungalows near Wilshire Blvd to coastal condos, Santa Monica homes mix character with modern electrical demands. Salt air is hard on outdoor equipment, older homes hide outdated wiring, and EV adoption here is among the highest in the state. Milton The Electrician provides professional electrical services throughout Santa Monica, CA.',
    neighborhoods:
      'We serve addresses throughout Santa Monica, including areas around Ocean Park, Wilshire Montana, and Sunset Park.',
    localNotes: [
      'Coastal air corrodes outdoor panels, disconnects, and light fixtures faster than inland — we check outdoor equipment carefully.',
      'Craftsman-era homes often have ungrounded two-prong outlets; we bring grounding up to date.',
      'Santa Monica\u2019s EV-friendly culture means Level 2 charger installs are one of our most requested services here.',
    ],
    faqs: [
      {
        q: 'Do you serve all Santa Monica neighborhoods?',
        a: 'We serve addresses throughout Santa Monica — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Does coastal air really affect electrical equipment?',
        a: 'Yes. Salt accelerates corrosion on outdoor panels, disconnects, and fixtures. We inspect outdoor equipment for corrosion and replace degraded parts.',
      },
      {
        q: 'Can you rewire parts of a craftsman home without destroying the walls?',
        a: 'We fish wiring through accessible paths and use strategic openings, keeping patching as limited as possible.',
      },
      {
        q: 'Do you install EV chargers in older garages and alleys?',
        a: 'Yes. We route circuits to detached garages, alley-access parking, and carports common in Santa Monica.',
      },
    ],
  },
  {
    slug: 'electrician-culver-city',
    name: 'Culver City',
    title: 'Electrician in Culver City, CA | Milton The Electrician',
    description:
      'Professional electrician serving Culver City, CA — electrical repair, panel upgrades, lighting installation, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in Culver City, CA',
    intro:
      'Culver City has grown into one of LA\u2019s most dynamic neighborhoods — media studios, renovated 1940s tract homes, and new mixed-use buildings side by side. Milton The Electrician provides professional electrical services across Culver City, CA, from home office circuits to whole-home lighting updates.',
    neighborhoods:
      'We serve addresses throughout Culver City, including neighborhoods around Carlson Park, Sully District, and McManus.',
    localNotes: [
      'Many 1940s–50s homes here have original 100-amp or smaller services — a load calculation matters before adding AC or EV charging.',
      'Work-from-home culture means dedicated office circuits and clean outlet placement are common requests.',
      'Studio-adjacent rentals need reliable, code-compliant electrical — we work with owners and property managers.',
    ],
    faqs: [
      {
        q: 'Do you serve all of Culver City?',
        a: 'We serve addresses throughout Culver City — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Can you add circuits for a home office or studio setup?',
        a: 'Yes. Dedicated circuits for computers, monitors, and equipment keep your office from tripping breakers during the workday.',
      },
      {
        q: 'Do you work with rental property owners?',
        a: 'Yes. We provide dependable electrical service for rentals, from turnover repairs to safety upgrades.',
      },
      {
        q: 'Can you upgrade the panel in a 1940s home?',
        a: 'Yes. Panel upgrades are one of our core services, and we handle permit and inspection coordination.',
      },
    ],
  },
  {
    slug: 'electrician-west-hollywood',
    name: 'West Hollywood',
    title: 'Electrician in West Hollywood, CA | Milton The Electrician',
    description:
      'Professional electrician serving West Hollywood, CA — electrical repair, lighting installation, panel work, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in West Hollywood, CA',
    intro:
      'West Hollywood packs character-dense condos, mid-century buildings, and design-forward homes into a compact, walkable city. Lighting design, smart controls, and updated panels are frequent requests here. Milton The Electrician provides professional electrical services throughout West Hollywood, CA.',
    neighborhoods: 'We serve addresses throughout West Hollywood, including areas along Santa Monica Blvd and the Sunset Strip corridor.',
    localNotes: [
      'Condo and apartment buildings here often need coordinated scheduling with building management — we handle that regularly.',
      'Design-focused homes want layered lighting — dimmers, cove lighting, and scene controls installed correctly.',
      'Compact parking means EV charger installs often involve creative conduit routing — we plan it before drilling.',
    ],
    faqs: [
      {
        q: 'Do you serve all of West Hollywood?',
        a: 'We serve addresses throughout West Hollywood — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Do you work in condos and apartment buildings?',
        a: 'Yes. We regularly work in multi-unit buildings and can coordinate with building management on access and scheduling.',
      },
      {
        q: 'Can you install smart lighting and dimmer systems?',
        a: 'Yes. We install dimmers, smart switches, and scene-capable controls, matched to the LED loads they run.',
      },
      {
        q: 'Can you help with EV charging where parking is tight?',
        a: 'Yes. Tight urban installs are routine — we plan the route from your panel to your parking spot before any drilling starts.',
      },
    ],
  },
  {
    slug: 'electrician-koreatown',
    name: 'Koreatown',
    title: 'Electrician in Koreatown, Los Angeles | Milton The Electrician',
    description:
      'Professional electrician serving Koreatown, Los Angeles — electrical repair, outlet work, lighting, panel service, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in Koreatown, Los Angeles',
    intro:
      'Koreatown is one of the densest neighborhoods in the country — high-rise condos, mid-century apartment buildings, and busy commercial corridors all sharing a few square miles. Milton The Electrician provides professional electrical services in Koreatown, Los Angeles, for condos, apartments, and the homes tucked between the boulevards.',
    neighborhoods:
      'We serve addresses throughout Koreatown, including areas around Wilshire Blvd and Western Ave.',
    localNotes: [
      'High-rise condos often have building-specific installation rules — we work within HOA and management requirements.',
      'Older low-rise buildings frequently need GFCI upgrades and outlet corrections for safety and compliance.',
      'Dense urban living means every outlet counts — we add outlets and USB devices where residents actually need them.',
    ],
    faqs: [
      {
        q: 'Do you serve all of Koreatown?',
        a: 'We serve addresses throughout Koreatown — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Do you work in high-rise condo buildings?',
        a: 'Yes. We regularly work in condo buildings and coordinate with building management for access and scheduling.',
      },
      {
        q: 'Can you add outlets in older apartments?',
        a: 'Yes. Adding outlets and updating two-prong receptacles with GFCI protection are common services here.',
      },
      {
        q: 'Do you handle small commercial spaces too?',
        a: 'Yes. We serve small offices and retail spaces across Koreatown — call to discuss your space.',
      },
    ],
  },
  {
    slug: 'electrician-mid-city',
    name: 'Mid-City',
    title: 'Electrician in Mid-City, Los Angeles | Milton The Electrician',
    description:
      'Professional electrician serving Mid-City Los Angeles — electrical repair, panel upgrades, wiring, lighting, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in Mid-City, Los Angeles',
    intro:
      'Mid-City sits at the geographic heart of Los Angeles — 1920s Spanish homes, craftsman bungalows, and tree-lined streets minutes from everywhere. Milton The Electrician is based nearby on W Pico Blvd, and provides professional electrical services throughout Mid-City, Los Angeles.',
    neighborhoods:
      'We serve addresses throughout Mid-City, including neighborhoods around Vineyard, Country Club Park, and Arlington Heights.',
    localNotes: [
      'Our shop is based in the heart of this area — this is home turf, and response scheduling is often the fastest here.',
      '1920s Spanish and craftsman homes frequently still run on original wiring — condition checks are worthwhile.',
      'Detached garages converted to studios and gyms need proper circuits — we wire garage conversions to code.',
    ],
    faqs: [
      {
        q: 'Do you serve all of Mid-City?',
        a: 'We serve addresses throughout Mid-City — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Are you based near Mid-City?',
        a: 'Yes — our business address is on W Pico Blvd in Los Angeles, right in this part of town.',
      },
      {
        q: 'Can you wire a converted garage or ADU?',
        a: 'Yes. Garage conversions and detached studios need properly sized circuits, GFCI protection, and code-compliant device placement.',
      },
      {
        q: 'Do older Spanish homes here often need rewiring?',
        a: 'Condition varies — some hold up well, others have brittle insulation. An inspection gives you a clear answer before you commit to a scope.',
      },
    ],
  },
  {
    slug: 'electrician-hancock-park',
    name: 'Hancock Park',
    title: 'Electrician in Hancock Park, Los Angeles | Milton The Electrician',
    description:
      'Professional electrician serving Hancock Park, Los Angeles — electrical repair, rewiring, panel upgrades, lighting, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in Hancock Park, Los Angeles',
    intro:
      'Hancock Park\u2019s 1920s and \u201930s estates are some of the most treasured homes in Los Angeles — and some of the most electrically challenged. Original wiring, beautiful but aging panels, and modern kitchen and climate demands all meet here. Milton The Electrician provides professional electrical services in Hancock Park, Los Angeles.',
    neighborhoods:
      'We serve addresses throughout Hancock Park, including streets around Rossmore Ave and Hudson Ave.',
    localNotes: [
      'Historic homes deserve careful, respectful work — we plan wire routes that preserve plaster, moldings, and original character.',
      'Original panels and knob-and-tube remnants are common; we evaluate and upgrade them safely.',
      'Kitchen remodels in historic homes need heavy new circuits — ranges, islands, and disposals — routed sensitively.',
    ],
    faqs: [
      {
        q: 'Do you serve all of Hancock Park?',
        a: 'We serve addresses throughout Hancock Park — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Do you have experience with historic homes?',
        a: 'Yes. Older homes are a core part of our work — we evaluate wiring condition, upgrade panels, and plan routes that respect the home\u2019s character.',
      },
      {
        q: 'Can you add modern kitchen circuits without tearing the house apart?',
        a: 'We fish wiring through attics, basements, and strategic access points, keeping openings as limited as possible.',
      },
      {
        q: 'Should I rewire or just update the panel?',
        a: 'It depends on wiring condition. An inspection tells you what is urgent, what can wait, and what does not need touching at all.',
      },
    ],
  },
  {
    slug: 'electrician-century-city',
    name: 'Century City',
    title: 'Electrician in Century City, Los Angeles | Milton The Electrician',
    description:
      'Professional electrician serving Century City, Los Angeles — electrical repair, lighting, outlet work, EV chargers, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in Century City, Los Angeles',
    intro:
      'Century City\u2019s glass towers get the attention, but the high-rise condos around them are homes — with the same electrical needs as any house, plus building rules on top. Milton The Electrician provides professional electrical services in Century City, Los Angeles, for condos, apartments, and nearby homes.',
    neighborhoods:
      'We serve addresses throughout Century City and the surrounding Westside corridors.',
    localNotes: [
      'High-rise condo work means building access rules, insurance requirements, and management coordination — we handle it.',
      'Tower condos often need outlet additions, lighting updates, and smart-device wiring.',
      'Nearby EV charging demand is high — we install Level 2 chargers where building rules allow.',
    ],
    faqs: [
      {
        q: 'Do you serve all of Century City?',
        a: 'We serve addresses throughout Century City — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Do you work in high-rise buildings?',
        a: 'Yes. We coordinate with building management for access, scheduling, and any insurance or rule requirements.',
      },
      {
        q: 'Can you install EV chargers in condo garages?',
        a: 'Where building rules allow it, yes — we plan the route and coordinate approvals with management.',
      },
      {
        q: 'Do you handle small offices near Century City?',
        a: 'Yes. We serve small offices and suites with outlet, lighting, and dedicated-circuit work.',
      },
    ],
  },
  {
    slug: 'electrician-inglewood',
    name: 'Inglewood',
    title: 'Electrician in Inglewood, CA | Milton The Electrician',
    description:
      'Professional electrician serving Inglewood, CA — electrical repair, panel upgrades, lighting, wiring, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in Inglewood, CA',
    intro:
      'Inglewood is one of LA\u2019s fastest-changing cities — new stadiums and transit alongside long-established neighborhoods of 1940s and \u201950s homes. Milton The Electrician provides professional electrical services throughout Inglewood, CA, from panel upgrades to outlet and lighting work.',
    neighborhoods:
      'We serve addresses throughout Inglewood, including neighborhoods around Morningside Park and Century Heights.',
    localNotes: [
      'Many 1940s–50s homes here have original panels — capacity checks are smart before adding AC or EV charging.',
      'Home renovation momentum means remodel wiring and panel upgrades are frequent requests.',
      'Game-day crowds aside, we schedule around your life — call and we will find a time that works.',
    ],
    faqs: [
      {
        q: 'Do you serve all of Inglewood?',
        a: 'We serve addresses throughout Inglewood — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Can you upgrade the panel in an older home?',
        a: 'Yes. Panel upgrades are a core service — we size the new panel to your home\u2019s actual loads and coordinate permitting.',
      },
      {
        q: 'Do you handle remodel wiring?',
        a: 'Yes. Kitchens, bathrooms, additions — we wire remodels to current code with proper GFCI and device placement.',
      },
      {
        q: 'Can you install an EV charger at my house?',
        a: 'Yes. We start with a load calculation to confirm your panel has headroom, then run a dedicated 240V circuit to your parking spot.',
      },
    ],
  },
  {
    slug: 'electrician-west-los-angeles',
    name: 'West Los Angeles',
    title: 'Electrician in West Los Angeles | Milton The Electrician',
    description:
      'Professional electrician serving West Los Angeles — electrical repair, lighting, panel service, EV chargers, and more. Call Milton The Electrician at (424) 437-1333.',
    h1: 'Electrician in West Los Angeles',
    intro:
      'West LA blends quiet residential streets with the energy of the Westside — mid-century apartments, updated bungalows, and families who have been here for generations. Milton The Electrician provides professional electrical services throughout West Los Angeles.',
    neighborhoods:
      'We serve addresses throughout West Los Angeles, including areas around Sawtelle and Westgate.',
    localNotes: [
      'Mid-century apartment buildings here need outlet, lighting, and GFCI updates regularly — we work with owners and managers.',
      'Detached garages converted to offices and gyms need real circuits — we wire them properly.',
      'Sawtelle\u2019s mix of homes and small commercial spaces keeps our work varied — residential and small-business service.',
    ],
    faqs: [
      {
        q: 'Do you serve all of West Los Angeles?',
        a: 'We serve addresses throughout West Los Angeles — call (424) 437-1333 to confirm availability for your address.',
      },
      {
        q: 'Do you work with apartment building owners?',
        a: 'Yes. We provide ongoing electrical service for small apartment buildings — outlets, lighting, panels, and turnovers.',
      },
      {
        q: 'Can you wire a converted garage office?',
        a: 'Yes. Converted garages need properly sized circuits, GFCI protection, and enough outlets to actually use the space.',
      },
      {
        q: 'Do you serve small businesses too?',
        a: 'Yes. We serve small offices and retail spaces across the Westside — call to discuss your space.',
      },
    ],
  },
];
