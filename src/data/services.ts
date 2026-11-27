export interface Faq {
  q: string;
  a: string;
}

export interface ServiceSection {
  h3: string;
  body: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  h1: string;
  icon: string;
  intro: string;
  problems: ServiceSection[];
  benefits: string[];
  expect: string[];
  faqs: Faq[];
}

export const services: Service[] = [
  {
    slug: 'electrical-repair-los-angeles',
    name: 'Electrical Repair',
    shortName: 'Electrical Repair',
    title: 'Electrical Repair in Los Angeles, CA | Milton The Electrician',
    description:
      'Faulty outlets, flickering lights, tripping breakers? Milton The Electrician provides professional electrical repair across Los Angeles, CA. Call (424) 512-1540.',
    h1: 'Electrical Repair in Los Angeles, CA',
    icon: 'wrench',
    intro:
      'When an outlet stops working, a breaker keeps tripping, or lights flicker every time the AC kicks on, you need a dependable electrician — not guesswork. Milton The Electrician provides professional electrical repair for homes and businesses throughout Los Angeles, CA, finding the real cause of the problem and fixing it correctly the first time.',
    problems: [
      {
        h3: 'Dead Outlets and Switches',
        body: 'A dead outlet can point to a loose connection, a tripped GFCI upstream, or damaged wiring behind the wall. We trace the circuit, find the fault, and restore safe power.',
      },
      {
        h3: 'Flickering or Dimming Lights',
        body: 'Lights that flicker when large appliances start can signal loose neutrals, overloaded circuits, or a failing panel. We diagnose the source and correct it before it becomes a hazard.',
      },
      {
        h3: 'Breakers That Keep Tripping',
        body: 'A breaker that trips repeatedly is protecting your home from an overloaded or shorted circuit. We identify whether the issue is the circuit, the load, or the breaker itself.',
      },
      {
        h3: 'Burning Smells or Warm Fixtures',
        body: 'Any burning odor, scorch mark, or warm outlet cover is urgent. We locate hot connections and damaged conductors, then repair the circuit safely.',
      },
      {
        h3: 'Partial Power Outages',
        body: 'When half the house works and half does not, the cause is often a lost leg of power, a failing main breaker, or a damaged conductor. We restore full, reliable power.',
      },
      {
        h3: 'Intermittent Problems That Come and Go',
        body: 'Problems that appear only sometimes are the hardest to catch. We use proper test equipment and systematic troubleshooting to pin down elusive faults.',
      },
    ],
    benefits: [
      'Proper diagnosis instead of repeated symptom-chasing',
      'Code-compliant repairs that protect your home and insurance standing',
      'Quality materials and clean workmanship on every job',
      'Clear communication about what failed and why',
    ],
    expect: [
      'We start by listening to what you have noticed and when it started',
      'We test the circuit, panel, and affected devices to isolate the fault',
      'You get a clear explanation and a straightforward price before work begins',
      'We complete the repair, test everything, and leave the work area clean',
    ],
    faqs: [
      {
        q: 'How fast can you get here for an electrical repair in Los Angeles?',
        a: 'It depends on the day\u2019s schedule, so the quickest way to get an accurate answer is to call (424) 512-1540 directly. We prioritize clear communication about timing when you call.',
      },
      {
        q: 'Do you repair both homes and businesses?',
        a: 'Yes. We handle electrical repair for houses, apartments, condos, retail spaces, and offices across Los Angeles.',
      },
      {
        q: 'Why do my breakers keep tripping?',
        a: 'Repeated tripping usually means a circuit is overloaded, there is a short somewhere on the circuit, or the breaker itself is worn out. It should be diagnosed rather than repeatedly reset.',
      },
      {
        q: 'Can I fix an outlet myself?',
        a: 'Even simple-looking outlet work carries shock and fire risk, and DIY repairs can create code violations and insurance problems. A licensed professional ensures the repair is safe and compliant.',
      },
    ],
  },
  {
    slug: 'electrical-installation-los-angeles',
    name: 'Electrical Installation',
    shortName: 'Electrical Installation',
    title: 'Electrical Installation in Los Angeles, CA | Milton The Electrician',
    description:
      'New circuits, dedicated appliance lines, remodels and additions — Milton The Electrician handles professional electrical installation across Los Angeles. Call (424) 512-1540.',
    h1: 'Electrical Installation in Los Angeles, CA',
    icon: 'zap',
    intro:
      'Adding a new appliance, remodeling a kitchen, or finishing a garage? New electrical work needs to be sized, routed, and installed correctly from the start. Milton The Electrician provides professional electrical installation in Los Angeles, CA — from a single dedicated circuit to complete wiring for remodels and additions.',
    problems: [
      {
        h3: 'New Circuits and Dedicated Lines',
        body: 'Microwaves, AC units, workshop tools, and dryers each have specific circuit requirements. We install dedicated circuits sized for the appliance so breakers stop tripping and equipment runs as designed.',
      },
      {
        h3: 'Remodel and Addition Wiring',
        body: 'Kitchens, bathrooms, garages, and ADUs all need properly planned wiring, GFCI protection, and code-compliant device placement. We wire remodels and additions to current code.',
      },
      {
        h3: 'Appliance and Equipment Hookups',
        body: 'We professionally connect ranges, dryers, and other major loads so connections are tight, grounded, and safe under continuous load.',
      },
      {
        h3: 'Junction Boxes, Conduit, and Surface Wiring',
        body: 'Garages, basements, and older homes often need conduit and surface-mounted wiring. We install it neat, protected, and to code.',
      },
      {
        h3: 'Smoke and CO Detector Circuits',
        body: 'Interconnected detector circuits wake you up when it matters. We install and wire interconnected smoke and CO detection where required.',
      },
      {
        h3: 'Smart Device and Low-Voltage Wiring',
        body: 'Smart thermostats, doorbells, and lighting controls need proper transformers and connections. We install the electrical side so your devices run reliably.',
      },
    ],
    benefits: [
      'Circuits sized correctly for today\u2019s appliance loads',
      'Permit and inspection-ready workmanship',
      'Clean routing, tight connections, and labeled panels',
      'One local electrician for the whole project',
    ],
    expect: [
      'We review what you are installing and what power it needs',
      'We plan the circuit routing and device locations with you',
      'The work is installed cleanly, tested, and left inspection-ready',
      'We walk you through what was installed and how it works',
    ],
    faqs: [
      {
        q: 'Do I need a permit for new electrical work in Los Angeles?',
        a: 'Many installations — new circuits, panel work, remodel wiring — require permits in the City of Los Angeles. We can walk you through what your project needs when you call.',
      },
      {
        q: 'Can you add an outlet where I need one?',
        a: 'Yes. We install new outlets and switches, including GFCI-protected outlets in kitchens, bathrooms, garages, and outdoors.',
      },
      {
        q: 'Can you wire a room addition or ADU?',
        a: 'Yes. We install complete electrical for additions and accessory dwelling units, coordinated with the rest of your project.',
      },
      {
        q: 'How much does electrical installation cost in Los Angeles?',
        a: 'Cost depends on the scope — a single dedicated circuit is very different from wiring a whole addition. Call (424) 512-1540 for a straightforward quote on your specific project.',
      },
    ],
  },
  {
    slug: 'circuit-breaker-repair-los-angeles',
    name: 'Circuit Breaker Repair',
    shortName: 'Circuit Breaker Repair',
    title: 'Circuit Breaker Repair in Los Angeles, CA | Milton The Electrician',
    description:
      'Tripping, hot, or dead breakers? Milton The Electrician diagnoses and repairs circuit breakers and panels across Los Angeles. Call (424) 512-1540.',
    h1: 'Circuit Breaker Repair in Los Angeles, CA',
    icon: 'toggle',
    intro:
      'Your breaker panel is the safety heart of your electrical system. When breakers trip repeatedly, feel hot, or refuse to reset, the panel is telling you something. Milton The Electrician provides professional circuit breaker repair in Los Angeles, CA — accurate diagnosis, honest answers, and safe, code-compliant fixes.',
    problems: [
      {
        h3: 'Breakers That Trip Repeatedly',
        body: 'A breaker that trips every time you run the microwave and the toaster together is telling you the circuit is overloaded. We calculate the load, identify what belongs on the circuit, and correct the underlying issue.',
      },
      {
        h3: 'Breakers That Will Not Reset',
        body: 'A breaker that trips immediately on reset usually means a short circuit or a failed breaker. We isolate the fault and replace what is actually broken.',
      },
      {
        h3: 'Hot Breakers or Burning Smell at the Panel',
        body: 'Heat at the panel is serious. Loose lugs, failing breakers, or overloaded circuits generate heat that damages equipment and creates fire risk. We find the hot connection and make it right.',
      },
      {
        h3: 'Flickering Lights Across the Whole Home',
        body: 'When lights dim throughout the house rather than on one circuit, the issue is often at the panel — a loose service conductor or failing main breaker. This needs prompt professional attention.',
      },
      {
        h3: 'Failed and Worn Breakers',
        body: 'Breakers wear out like any mechanical device. We test suspect breakers and replace them with correct, listed replacements for your panel type.',
      },
      {
        h3: 'Breakers That Trip on Nothing at All',
        body: 'A breaker that trips with no load running points to a breaker fault or a wiring fault such as a ground fault or short. We test to tell the difference.',
      },
    ],
    benefits: [
      'Root-cause diagnosis instead of repeatedly resetting breakers',
      'Correct breaker sizing and type for your panel',
      'Tight, torque-checked connections throughout the panel',
      'Protection for your appliances, electronics, and home',
    ],
    expect: [
      'We inspect the panel and the affected circuits with proper test equipment',
      'We explain exactly what is tripping and why, in plain language',
      'You approve the repair before any work begins',
      'We test the circuit under load and confirm everything holds',
    ],
    faqs: [
      {
        q: 'Why does my breaker keep tripping?',
        a: 'The three most common causes are an overloaded circuit, a short circuit, or a worn breaker. Which one applies determines the fix, so proper diagnosis matters.',
      },
      {
        q: 'Can I just replace the breaker myself?',
        a: 'Panel work happens inside the live equipment that powers your entire home. It is not a DIY project — mistakes inside a panel can cause shock, arc flash, fire, and failed inspections.',
      },
      {
        q: 'How do I know if a breaker is bad versus the circuit being overloaded?',
        a: 'A bad breaker often trips immediately with nothing running on the circuit. An overloaded circuit trips under specific load combinations. We test to tell the difference.',
      },
      {
        q: 'How long does breaker repair take?',
        a: 'Many breaker repairs are completed in a single visit. Diagnosis is the variable — once the fault is found, the fix itself is usually straightforward.',
      },
    ],
  },
  {
    slug: 'electrical-panel-upgrade-los-angeles',
    name: 'Electrical Panel Upgrade',
    shortName: 'Panel Upgrade',
    title: 'Electrical Panel Upgrade in Los Angeles, CA | Milton The Electrician',
    description:
      'Fuse boxes, flickering, or not enough power for modern loads? Milton The Electrician upgrades electrical panels across Los Angeles, CA. Call (424) 512-1540.',
    h1: 'Electrical Panel Upgrade in Los Angeles, CA',
    icon: 'panel',
    intro:
      'Many Los Angeles homes were wired for the 1950s — one TV, no central AC, no EV. Modern life demands far more power. Milton The Electrician upgrades electrical panels across Los Angeles, CA, giving your home the capacity, safety, and code compliance it needs for decades to come.',
    problems: [
      {
        h3: 'Not Enough Power for Modern Living',
        body: 'If your main breaker is 100 amps or less and you are adding AC, an EV charger, or an induction range, a panel upgrade gives you real headroom instead of constant load juggling.',
      },
      {
        h3: 'Outdated Panels and Fuse Boxes',
        body: 'Fuse boxes and certain older panel designs were never designed for modern loads. We replace outdated equipment with modern, listed, code-compliant panels.',
      },
      {
        h3: 'Double-Tapped Breakers and Crowded Panels',
        body: 'Two wires under one breaker lug, tangled wiring, and no room to grow are common in older panels. An upgrade replaces the chaos with a clean, labeled, properly loaded panel.',
      },
      {
        h3: 'Preparing for Solar, Battery, or EV Charging',
        body: 'Solar, batteries, and Level 2 EV charging all need panel capacity and busbar rating to match. Upgrading first avoids redoing work later.',
      },
      {
        h3: 'Warm Panels, Buzzing, or Scorch Marks',
        body: 'Any sign of heat at your panel — warmth on the face, buzzing, discoloration — deserves immediate evaluation. We assess whether repair or full replacement is the right call.',
      },
      {
        h3: 'Insurance and Safety Requirements',
        body: 'Some insurers flag older panel types. We document what you have and, when replacement is the right move, install equipment insurers recognize.',
      },
    ],
    benefits: [
      'Real capacity for AC, EV charging, and all-electric appliances',
      'Modern breaker technology with better fault protection',
      'Space to grow — spare spaces for future circuits',
      'Peace of mind from new, listed, warrantied equipment',
    ],
    expect: [
      'We assess your current panel, service, and load requirements',
      'We recommend the right amperage and panel size for your home — no overselling',
      'Power is safely shut down, the old panel removed, and the new one installed',
      'Everything is labeled, tested, and coordinated with inspection requirements',
    ],
    faqs: [
      {
        q: 'How do I know if I need a panel upgrade?',
        a: 'Common signs are a 100-amp or smaller main breaker, a fuse box, breakers that trip when major appliances run, warm panel surfaces, or plans to add EV charging, AC, or solar.',
      },
      {
        q: 'How long does a panel upgrade take?',
        a: 'Most residential panel upgrades are completed in a single day, though coordination with the utility and inspection can extend the overall timeline. We explain the schedule up front.',
      },
      {
        q: 'Will I lose power all day?',
        a: 'There is a planned outage while the panel is swapped, typically several hours. We schedule it with you and restore power the same day in most cases.',
      },
      {
        q: 'What size panel does my Los Angeles home need?',
        a: 'It depends on your home\u2019s size, HVAC, appliances, and plans. We perform a load calculation rather than guessing, then recommend the right size — often 200 amps for modern all-electric homes.',
      },
    ],
  },
  {
    slug: 'outlet-and-switch-repair-los-angeles',
    name: 'Outlet & Switch Repair',
    shortName: 'Outlet & Switch Repair',
    title: 'Outlet & Switch Repair in Los Angeles, CA | Milton The Electrician',
    description:
      'Dead outlets, loose plugs, broken switches — Milton The Electrician repairs and replaces outlets and switches across Los Angeles, CA. Call (424) 512-1540.',
    h1: 'Outlet & Switch Repair in Los Angeles, CA',
    icon: 'plug',
    intro:
      'Outlets and switches are the parts of your electrical system you touch every day — and the ones most often neglected until they fail. Milton The Electrician repairs and replaces outlets and switches across Los Angeles, CA, from a single dead receptacle to whole-home device upgrades.',
    problems: [
      {
        h3: 'Dead Outlets',
        body: 'Dead receptacles and outlets that work intermittently usually trace back to loose connections or a tripped GFCI somewhere upstream. We find and fix the real fault.',
      },
      {
        h3: 'Loose or Damaged Receptacles',
        body: 'A plug that falls out of an outlet is a worn receptacle — and worn contacts cause arcing and heat. We replace worn devices before they damage cords or start fires.',
      },
      {
        h3: 'Broken or Failing Switches',
        body: 'Switches that crackle, stick, or only work at a certain angle are failing. We replace them with quality devices, including dimmers and smart-switch compatible options.',
      },
      {
        h3: 'Two-Prong Outlets and No Ground',
        body: 'Ungrounded two-prong outlets cannot safely power modern electronics. We can add grounding, install GFCI protection where grounding is impractical, or rewire the circuit.',
      },
      {
        h3: 'GFCI Outlets That Trip Constantly',
        body: 'A GFCI that trips repeatedly is either protecting you from a real fault or has failed. We test which it is and replace or correct the circuit accordingly.',
      },
      {
        h3: 'Outdoor and Wet-Location Outlets',
        body: 'Outdoor receptacles need weatherproof covers and GFCI protection. We install and repair outdoor outlets that stand up to LA sun, rain, and sprinkler overspray.',
      },
    ],
    benefits: [
      'Safe, tight connections instead of worn, arcing devices',
      'GFCI protection where code requires it',
      'USB, smart, and specialty devices installed correctly',
      'Whole-home device consistency and reliability',
    ],
    expect: [
      'We test the outlet or switch and trace its circuit',
      'We identify whether the device, the wiring, or an upstream GFCI is at fault',
      'We replace or repair with quality devices, not the cheapest hardware-store part',
      'We test the circuit and verify every device works as it should',
    ],
    faqs: [
      {
        q: 'Why would only half of an outlet work?',
        a: 'Half-hot outlets are often intentional — switched receptacles — but a suddenly half-dead outlet usually means a lost neutral or a loose connection on one side of the circuit.',
      },
      {
        q: 'Are two-prong outlets dangerous?',
        a: 'They are ungrounded, which means surge protectors cannot work properly and modern electronics with three-prong plugs are not safely powered. GFCI protection or rewiring addresses it.',
      },
      {
        q: 'Why does my GFCI outlet keep tripping?',
        a: 'Either there is a genuine ground fault on the circuit or the GFCI itself has failed. GFCI devices wear out; after many years, replacement is often the fix.',
      },
      {
        q: 'Can you install USB outlets?',
        a: 'Yes. We install USB and USB-C combination receptacles, smart outlets, and other specialty devices throughout Los Angeles homes.',
      },
    ],
  },
  {
    slug: 'lighting-installation-los-angeles',
    name: 'Lighting Installation',
    shortName: 'Lighting Installation',
    title: 'Lighting Installation in Los Angeles, CA | Milton The Electrician',
    description:
      'Recessed lighting, chandeliers, under-cabinet and outdoor lighting — Milton The Electrician installs all types of lighting in Los Angeles, CA. Call (424) 512-1540.',
    h1: 'Lighting Installation in Los Angeles, CA',
    icon: 'lightbulb',
    intro:
      'Lighting changes how a home looks and feels more than almost any other upgrade. Milton The Electrician installs recessed lighting, fixtures, chandeliers, under-cabinet lighting, and outdoor lighting across Los Angeles, CA — installed neatly, switched intelligently, and built to last.',
    problems: [
      {
        h3: 'Recessed Lighting and Can Lights',
        body: 'We install recessed lighting in living rooms, kitchens, and ceilings of every construction type, including older homes with plaster ceilings.',
      },
      {
        h3: 'Chandeliers and Heavy Fixtures',
        body: 'Heavy fixtures need properly rated boxes and support. We install heavy-duty, listed boxes so your chandelier hangs safely for good.',
      },
      {
        h3: 'Under-Cabinet and Task Lighting',
        body: 'Under-cabinet lighting transforms kitchen work surfaces. We install hardwired LED task lighting with clean wiring and convenient switching.',
      },
      {
        h3: 'Outdoor and Landscape Lighting',
        body: 'Entry lighting, pathway lights, and patio lighting add safety and curb appeal. We install weatherproof outdoor lighting on GFCI-protected, weather-rated circuits.',
      },
      {
        h3: 'Dimmers, Timers, and Smart Switching',
        body: 'We install dimmers, timers, motion sensors, and smart switches, and make sure the dimmer is rated for the LED load it controls.',
      },
      {
        h3: 'LED Retrofits and Conversions',
        body: 'We convert inefficient fluorescent and incandescent layouts to LED — lower bills, less heat, and far fewer bulb changes.',
      },
    ],
    benefits: [
      'Clean wiring and sealed ceiling penetrations',
      'Correct boxes and supports for heavy fixtures',
      'Dimmers matched to LED loads — no flicker or buzz',
      'Better light quality in the rooms where you actually live',
    ],
    expect: [
      'We walk the space and talk through placement, switching, and fixture choice',
      'We confirm what is in the wall and plan clean wire routes',
      'Fixtures are installed on properly rated boxes with tight connections',
      'We test every control, aim adjustable fixtures, and clean up completely',
    ],
    faqs: [
      {
        q: 'Can you add recessed lighting to an existing ceiling?',
        a: 'Yes. We fish wiring through attics and crawl spaces and install canless LED retrofit fixtures with minimal patching and repair.',
      },
      {
        q: 'Why do my LED lights flicker on a dimmer?',
        a: 'Most flicker comes from dimmers not rated for low LED loads or non-dimmable bulbs. We match the dimmer to the load and the load to the dimmer.',
      },
      {
        q: 'Can you install a customer-supplied fixture?',
        a: 'Yes, we install customer-supplied fixtures, and we will flag any unsafe or damaged fixture before hanging it.',
      },
      {
        q: 'How many recessed lights does a room need?',
        a: 'It depends on ceiling height, room size, and brightness preference. We help you plan an even, glare-free layout rather than a grid of dim circles.',
      },
    ],
  },
  {
    slug: 'ceiling-fan-installation-los-angeles',
    name: 'Ceiling Fan Installation',
    shortName: 'Ceiling Fan Installation',
    title: 'Ceiling Fan Installation in Los Angeles, CA | Milton The Electrician',
    description:
      'New fans, fan replacements, and fan-rated electrical boxes — Milton The Electrician installs ceiling fans across Los Angeles, CA. Call (424) 512-1540.',
    h1: 'Ceiling Fan Installation in Los Angeles, CA',
    icon: 'fan',
    intro:
      'A properly installed ceiling fan quiets a stuffy room, spreads AC more evenly, and cuts cooling costs. Milton The Electrician installs ceiling fans across Los Angeles, CA — on properly rated boxes, with balanced mounting and clean switching.',
    problems: [
      {
        h3: 'New Fan Locations',
        body: 'Adding a fan where there is no existing fixture? We install the electrical box, run the wiring, add wall control or remote control, and mount the fan — complete, from nothing to finished.',
      },
      {
        h3: 'Replacing an Existing Light Fixture with a Fan',
        body: 'Standard ceiling boxes are not rated for the weight and torque of a fan. We swap in fan-rated boxes so your fan stays up where it belongs.',
      },
      {
        h3: 'Wobbling or Noisy Fans',
        body: 'Wobble usually comes from mounting, box support, or blade tracking rather than the fan itself. We correct the installation, not just the symptom.',
      },
      {
        h3: 'Fan and Light Switching',
        body: 'Pull chains are annoying at 2 a.m. We install separate wall controls for fan and light, or remote-control kits where running new switching is impractical.',
      },
      {
        h3: 'Fans on High or Vaulted Ceilings',
        body: 'Tall ceilings need the right downrod length and safe access equipment. We install fans on vaulted and two-story-height ceilings correctly.',
      },
      {
        h3: 'Outdoor-Rated Fans',
        body: 'Patio and covered-porch fans need weather-rated equipment on GFCI-protected circuits. We install outdoor fans built for the exposure.',
      },
    ],
    benefits: [
      'Fan-rated boxes properly secured to structure',
      'Balanced mounting — no wobble, no noise',
      'Separate fan and light control the way you actually use it',
      'Support for heavy or statement fans',
    ],
    expect: [
      'We confirm the box, bracing, and circuit are appropriate for the fan',
      'We install or upgrade the electrical box to a fan-rated unit',
      'The fan is assembled, mounted, and balanced',
      'We test fan and light controls and walk you through operation',
    ],
    faqs: [
      {
        q: 'Can a ceiling fan be added to an existing light box?',
        a: 'Only if the box is fan-rated. Most standard fixture boxes are not. We check and replace the box when needed — it is the difference between a fan that lasts and one that loosens over time.',
      },
      {
        q: 'How much does ceiling fan installation cost in Los Angeles?',
        a: 'It depends on whether wiring exists, whether the box needs upgrading, and control options. Call (424) 512-1540 for a quote on your specific room.',
      },
      {
        q: 'Can you install a fan on a vaulted or high ceiling?',
        a: 'Yes. We install fans on vaulted and high ceilings using appropriate downrods and safe access equipment.',
      },
      {
        q: 'Why does my fan wobble?',
        a: 'Most wobble comes from mounting issues, an inadequate box, or blade tracking. We correct the installation rather than just eyeballing the blades.',
      },
    ],
  },
  {
    slug: 'ev-charger-installation-los-angeles',
    name: 'EV Charger Installation',
    shortName: 'EV Charger Installation',
    title: 'EV Charger Installation in Los Angeles, CA | Milton The Electrician',
    description:
      'Level 2 home EV charger installation, dedicated circuits, and load calculations — Milton The Electrician installs EV chargers in Los Angeles, CA. Call (424) 512-1540.',
    h1: 'EV Charger Installation in Los Angeles, CA',
    icon: 'ev',
    intro:
      'Driving electric in Los Angeles is easy — charging at home is what makes it convenient. Milton The Electrician installs Level 2 EV chargers across Los Angeles, CA, from the load calculation and permit through the dedicated circuit and final test.',
    problems: [
      {
        h3: 'Load Calculation and Panel Capacity',
        body: 'An EV charger adds a significant continuous load. We calculate your home\u2019s actual capacity first, so the install is safe and passes inspection — and tell you honestly if a panel upgrade is needed first.',
      },
      {
        h3: 'Dedicated 240V Circuit Installation',
        body: 'Level 2 charging needs a dedicated 240-volt circuit sized to the charger. We run the circuit from panel to parking spot with properly sized wire and the correct breaker.',
      },
      {
        h3: 'Charger Mounting and Configuration',
        body: 'We mount your charger — or a customer-supplied unit — at the right height and location, indoors or out, with weather-rated equipment where required.',
      },
      {
        h3: 'Garage, Driveway, and Carport Installs',
        body: 'Every home is different. We route conduit cleanly along garages, through walls, or underground to reach where your car actually parks.',
      },
      {
        h3: 'Permits and Inspection Coordination',
        body: 'EV charger circuits require permits in Los Angeles. We install to code and coordinate with inspection so the install is legal and insurable.',
      },
      {
        h3: 'Tesla, ChargePoint, Emporia, and More',
        body: 'We install all major listed Level 2 charger brands, hardwired or NEMA plug-in, and configure amperage settings to match your panel\u2019s capacity.',
      },
    ],
    benefits: [
      'Charge overnight at residential rates instead of paying public charging prices',
      'Dedicated circuit sized for your charger and vehicle',
      'Honest advice on whether your panel can handle the load',
      'Permitted, inspected, insurable installation',
    ],
    expect: [
      'We ask about your vehicle, charger, and where you park',
      'We perform a load calculation on your electrical service',
      'We route the dedicated circuit cleanly from panel to parking spot',
      'We mount and test the charger, then walk you through using it',
    ],
    faqs: [
      {
        q: 'Do I need a panel upgrade before installing an EV charger?',
        a: 'Not always. Many homes have headroom for a 30–48 amp charger. We perform a load calculation first and give you an honest answer rather than upselling.',
      },
      {
        q: 'How long does EV charger installation take?',
        a: 'Most installations are completed in a single visit once the load calculation is done. Longer panel-to-parking runs take more time.',
      },
      {
        q: 'Can you install a charger I bought myself?',
        a: 'Yes. We install customer-supplied chargers — Tesla, ChargePoint, Wallbox, Emporia, and others — as long as the unit is listed and in safe condition.',
      },
      {
        q: 'Do EV chargers need a permit in Los Angeles?',
        a: 'Yes, new 240V circuits require permits. We install to code and coordinate inspection so the installation is legal and insurable.',
      },
    ],
  },
  {
    slug: 'electrical-wiring-los-angeles',
    name: 'Electrical Wiring',
    shortName: 'Electrical Wiring',
    title: 'Electrical Wiring Services in Los Angeles, CA | Milton The Electrician',
    description:
      'Whole or partial rewires, knob-and-tube replacement, aluminum wiring correction — Milton The Electrician handles wiring projects in Los Angeles, CA. Call (424) 512-1540.',
    h1: 'Electrical Wiring Services in Los Angeles, CA',
    icon: 'wires',
    intro:
      'Wiring is the hidden backbone of your home\u2019s electrical system. Milton The Electrician handles wiring projects across Los Angeles, CA — from replacing degraded cloth wiring to wiring a remodel, always to current code.',
    problems: [
      {
        h3: 'Knob-and-Tube and Cloth Wiring Replacement',
        body: 'Much of LA\u2019s older housing stock still runs on wiring that predates modern insulation. We replace degraded wiring with modern cable, circuit by circuit or whole home.',
      },
      {
        h3: 'Aluminum Wiring Correction',
        body: 'Homes wired with aluminum branch wiring need special devices and connectors to remain safe. We apply certified correction methods that make aluminum-wired homes safe and insurable.',
      },
      {
        h3: 'Remodel and Addition Wiring',
        body: 'Open walls are the best time to wire right. We wire remodels and additions with modern cable, proper box counts, and code-required device placement.',
      },
      {
        h3: 'Damaged Wiring Repair',
        body: 'Rodent damage, cables nailed into during other projects, heat-damaged conductors — we locate damaged cable runs, repair them, and correct what caused the damage.',
      },
      {
        h3: 'Grounding and Bonding Upgrades',
        body: 'Many older LA homes lack proper grounding. We add grounding electrode systems and bonding so the whole system performs as designed.',
      },
      {
        h3: 'Grounded Receptacle Circuits',
        body: 'We extend grounding to outlets on ungrounded circuits — with GFCI protection where full rewiring is not practical — so three-prong outlets are actually safe to use.',
      },
    ],
    benefits: [
      'Modern insulation rated for today\u2019s loads',
      'Properly sized conductors and tight terminations',
      'Grounding and bonding that protects people and electronics',
      'Inspection-ready, insurable work',
    ],
    expect: [
      'We evaluate the existing wiring and your goals — safety, capacity, or remodel',
      'We propose the right scope: targeted circuits or a phased whole-home rewire',
      'Work proceeds room by room, coordinated around your schedule',
      'Circuits are tested and labeled, and everything is documented',
    ],
    faqs: [
      {
        q: 'Does my 1950s house need rewiring?',
        a: 'Not necessarily — condition matters more than age. We evaluate insulation condition, grounding, and capacity, then give you an honest recommendation.',
      },
      {
        q: 'How disruptive is a rewire?',
        a: 'We open walls strategically and coordinate patching. Many rewires are done circuit by circuit so parts of the home stay livable throughout.',
      },
      {
        q: 'What is knob-and-tube wiring?',
        a: 'Many pre-1950 homes were wired with individual conductors run through knobs and tubes in wall cavities. Its insulation becomes brittle with age and it has no ground conductor.',
      },
      {
        q: 'Is aluminum wiring safe?',
        a: 'Original aluminum branch wiring from the late 1960s can be made safe with certified correction methods — special devices and connectors. It should not be ignored.',
      },
    ],
  },
  {
    slug: 'electrical-inspection-los-angeles',
    name: 'Electrical Inspection',
    shortName: 'Electrical Inspection',
    title: 'Electrical Inspection in Los Angeles, CA | Milton The Electrician',
    description:
      'Escrow inspections, renovation planning, and safety check-ups — Milton The Electrician provides electrical inspections across Los Angeles, CA. Call (424) 512-1540.',
    h1: 'Electrical Inspection in Los Angeles, CA',
    icon: 'inspect',
    intro:
      'Buying a home, adding an EV charger, or just want to know where you stand? An electrical inspection gives you facts instead of worries. Milton The Electrician provides electrical inspections across Los Angeles, CA — a thorough evaluation of panel, wiring, grounding, and devices, with a clear written summary of findings.',
    problems: [
      {
        h3: 'Pre-Purchase (Escrow) Inspections',
        body: 'Before you close on an LA home, we evaluate the panel, wiring type, grounding, and visible devices, and flag what needs attention now versus later.',
      },
      {
        h3: 'Renovation and Permit-Ready Evaluations',
        body: 'Before a remodel, we evaluate whether the panel and wiring can support the project, so there are no surprises mid-construction.',
      },
      {
        h3: 'Safety Check-Ups for Peace of Mind',
        body: 'Panel condition, GFCI protection, smoke and CO detector circuits, grounding, and visible wiring condition — a systematic review of the essentials.',
      },
      {
        h3: 'Insurance and Solar-Ready Evaluations',
        body: 'Insurers increasingly ask about panel type and wiring. We document what you have and what, if anything, needs updating.',
      },
    ],
    benefits: [
      'Facts before you buy, remodel, or upgrade',
      'Prioritized findings — what is urgent versus what can wait',
      'Documentation useful for escrow, insurance, and planning',
      'An honest local electrician\u2019s opinion, not a sales pitch',
    ],
    expect: [
      'We inspect the panel interior, wiring type, grounding, and accessible devices',
      'We test GFCI protection and check detector circuits',
      'You get a clear written summary: urgent, recommended, and optional items',
      'What happens next is entirely up to you',
    ],
    faqs: [
      {
        q: 'What gets checked in an electrical inspection?',
        a: 'Panel type and condition, breaker sizing, wiring type, grounding and bonding, GFCI protection, and accessible outlets, switches, and fixtures.',
      },
      {
        q: 'Should I get an electrical inspection before buying an older LA home?',
        a: 'Electrical issues are among the most expensive surprises in older homes. An inspection before close gives you negotiating power and budget certainty.',
      },
      {
        q: 'How long does an inspection take?',
        a: 'Most residential inspections take one to two hours depending on home size and panel accessibility.',
      },
      {
        q: 'Is an electrical inspection the same as a city inspection?',
        a: 'No. A city inspection checks a specific permitted job for code compliance. Our inspection evaluates the overall condition and safety of your system for you.',
      },
    ],
  },
];
