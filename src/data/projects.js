import saab1 from '../images/saab-9-2x/DSC01353-768x512.jpg'
import saab2 from '../images/saab-9-2x/DSC01369-768x512.jpg'
import saab3 from '../images/saab-9-2x/DSC01373-768x512.jpg'
import saab4 from '../images/saab-9-2x/DSC01374-768x512.jpg'
import saab5 from '../images/saab-9-2x/DSC01376-768x512.jpg'
import saab6 from '../images/saab-9-2x/DSC01402-768x512.jpg'
import saab7 from '../images/saab-9-2x/DSC01403-768x512.jpg'
import saab8 from '../images/saab-9-2x/DSC01404-2-768x512.jpg'
import saab9 from '../images/saab-9-2x/DSC01413-2-768x512.jpg'
import saab10 from '../images/saab-9-2x/DSC01447-768x512.jpg'
import saab11 from '../images/saab-9-2x/DSC01452-768x512.jpg'
import saab12 from '../images/saab-9-2x/DSC01467-768x512.jpg'
import saab13 from '../images/saab-9-2x/DSC01470-768x512.jpg'
import saab14 from '../images/saab-9-2x/DSC01472-768x512.jpg'
import saab15 from '../images/saab-9-2x/DSC01484-scaled.jpg'
import saab16 from '../images/saab-9-2x/DSC01485-2048x1365.jpg'
import saab17 from '../images/saab-9-2x/DSC01487-2048x1365.jpg'

import camaro1 from '../images/2017-camaro/cramro-0-81.jpg'
import camaro2 from '../images/2017-camaro/cramro-0-40.jpg'
import camaro3 from '../images/2017-camaro/cramro-0-43.jpg'
import camaro4 from '../images/2017-camaro/cramro-0-44.jpg'
import camaro5 from '../images/2017-camaro/cramro-0-45.jpg'
import camaro6 from '../images/2017-camaro/cramro-0-47.jpg'
import camaro7 from '../images/2017-camaro/cramro-0-48.jpg'
import camaro8 from '../images/2017-camaro/cramro-0-49.jpg'
import camaro9 from '../images/2017-camaro/cramro-0-50.jpg'
import camaro10 from '../images/2017-camaro/cramro-0-55.jpg'
import camaro11 from '../images/2017-camaro/cramro-0-59.jpg'
import camaro12 from '../images/2017-camaro/cramro-0-60.jpg'
import camaro13 from '../images/2017-camaro/cramro-0-62.jpg'
import camaro14 from '../images/2017-camaro/cramro-0-63.jpg'
import camaro15 from '../images/2017-camaro/cramro-0-65.jpg'
import camaro16 from '../images/2017-camaro/cramro-0-66.jpg'
import camaro17 from '../images/2017-camaro/cramro-0-67.jpg'
import camaro18 from '../images/2017-camaro/cramro-0-69.jpg'
import camaro19 from '../images/2017-camaro/cramro-0-70.jpg'
import camaro20 from '../images/2017-camaro/cramro-0-71.jpg'
import camaro21 from '../images/2017-camaro/cramro-0-72.jpg'
import camaro22 from '../images/2017-camaro/cramro-0-75.jpg'
import camaro23 from '../images/2017-camaro/cramro-0-78.jpg'
import camaro24 from '../images/2017-camaro/cramro-0-80.jpg'
import camaro25 from '../images/2017-camaro/DSC00421.jpg'

import saab18 from '../images/saab-9-2x/DSC01363.jpg'
import saab19 from '../images/saab-9-2x/DSC01371.jpg'
import saab20 from '../images/saab-9-2x/DSC01383.jpg'
import saab21 from '../images/saab-9-2x/DSC01457.jpg'
import saab22 from '../images/saab-9-2x/DSC01461.jpg'
import saab23 from '../images/saab-9-2x/DSC01463.jpg'
import saab24 from '../images/saab-9-2x/DSC01464.jpg'
import saab25 from '../images/saab-9-2x/DSC01465.jpg'
import saab26 from '../images/saab-9-2x/DSC01483.jpg'
import saab27 from '../images/saab-9-2x/DSC01490.jpg'
import camaro26 from '../images/2017-camaro/cramro-0-41.jpg'
import photoComingSoon from '../images/photo-coming-soon.svg'

// Photos in these folders are picked up automatically (add more with scripts/import-photos.sh)
const vehiclePhotos = import.meta.glob(
  '../images/{1968-firebird,1977-datsun-280z,geo-tracker,viggen-3-door,viggen-5-door,saab-9-5-aero}/*.jpg',
  { eager: true, import: 'default' }
)

// All photos for a folder, with the named cover shots first
function photos(folder, ...first) {
  const prefix = `../images/${folder}/`
  const rank = path => {
    const index = first.indexOf(path.slice(prefix.length))
    return index === -1 ? first.length : index
  }
  const images = Object.keys(vehiclePhotos)
    .filter(path => path.startsWith(prefix))
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map(path => vehiclePhotos[path])

  return { imageUrl: images[0] ?? photoComingSoon, images }
}

const noWork = {
  bodyExterior: [],
  interior: [],
  engineBay: [],
  engineFuel: [],
  chassis: [],
  maintenance: []
}

export const projects = [
  {
    id: 5,
    slug: "2000-saab-9-3-viggen-3-door",
    title: "2000 Saab 9-3 Viggen (3-Door)",
    category: "For Sale",
    price: "$3,500",
    mileage: "205,000 miles",
    specs: "2000 Saab 9-3 Viggen 3-door",
    ...photos('viggen-3-door', 'IMG_6347.jpg', 'saab-3-door.jpg'),
    originalSpecs: {
      color: "Silver (front bumper is Steel Grey)"
    },
    history: "A California 2000 Saab 9-3 Viggen 3-door with 205,000 miles. Body, interior and front bumper are in good condition, and the car rides on original Viggen wheels.",
    rustInspection: "",
    restorationNote: "This one is a work in progress and comes with a large stockpile of Viggen parts.",
    restorationWork: {
      ...noWork,
      bodyExterior: ["New windshield"],
      interior: [
        "9-5 Aero driver seat (temporary, until a nice quality Viggen driver seat is found)",
        "Newer Viggen passenger seat in nice condition"
      ],
      chassis: ["New front and rear rotors"]
    },
    includedParts: [
      "New remanufactured steering rack",
      "Brake master cylinder (rare)",
      "New TD-04 turbo",
      "BSR exhaust components",
      "Stock exhaust components"
    ],
    needs: [
      "Calipers",
      "Air intake box",
      "Turbo installation",
      "Exhaust installation",
      "Rear shocks"
    ],
    modifications: []
  },
  {
    id: 6,
    slug: "2000-saab-9-3-viggen-5-door",
    title: "2000 Saab 9-3 Viggen (5-Door)",
    category: "For Sale",
    price: "$4,500",
    mileage: "217,000 miles",
    specs: "2000 Saab 9-3 Viggen 5-door",
    ...photos('viggen-5-door', 'IMG_7790.jpg', 'IMG_7954.jpg'),
    originalSpecs: {
      color: "Silver"
    },
    history: "A California 2000 Saab 9-3 Viggen 5-door with 217,000 miles and 20 years with the same owner. Stock and unmodified.",
    rustInspection: "",
    restorationNote: "The interior and front bumper are in good condition. The body shows normal wear with some dings and dents. The 9-5 Aero wheels are in poor condition with curb rash. The front tires are new budget-brand tires; the rear tires are mismatched following a screw puncture.",
    restorationWork: noWork,
    modifications: []
  },
  {
    id: 7,
    slug: "2002-saab-9-5-aero",
    title: "2002 Saab 9-5 Aero",
    category: "In Collection",
    price: "N/A",
    mileage: "N/A",
    specs: "2002 Saab 9-5 Aero",
    ...photos('saab-9-5-aero'),
    originalSpecs: {},
    history: "Details and photos coming soon.",
    rustInspection: "",
    restorationNote: "",
    restorationWork: noWork,
    modifications: []
  },
  {
    id: 8,
    slug: "1993-geo-tracker",
    title: "1993 Geo Tracker",
    category: "Sold",
    price: "$5,000",
    mileage: "N/A",
    specs: "1993 Geo Tracker 2-door 2WD convertible",
    ...photos('geo-tracker', 'IMG_6373.jpg', 'IMG_4135.jpg', 'IMG_6355.jpg', 'IMG_4133.jpg', 'scotts-valley-portrait.jpg', 'IMG_6361.jpg', 'IMG_6360.jpg'),
    originalSpecs: {
      engine: "1.6L 8-valve 4-cylinder, single point fuel injection, 80 horsepower, 94 lb-ft torque",
      transmission: "Automatic",
      color: "Yellow with lavender, pink and purple graphics",
      interior: "Yellow and black cloth, seats four"
    },
    history: "This 2-door, 2WD 1993 Tracker convertible spent recent years in San Francisco and Santa Cruz as a local runabout before moving to the Sierra foothills. The 1.6L 8-valve is considered more robust than the later 16-valve 4-cylinder.",
    rustInspection: "",
    restorationNote: "The soft top's front section quickly flips back for an open-roof experience, or the top can be fully removed for full open-air driving.",
    restorationWork: noWork,
    modifications: [
      "Period-correct American Racing Equipment directional saw blade wheels",
      "Plus-size Toyo Open Country all-terrain tires"
    ]
  },
  {
    id: 4,
    slug: "2017-camaro-1le",
    title: "2017 Camaro 1LE",
    category: "Sold",
    price: "$24,500",
    mileage: "34,900 miles",
    specs: "2017 Chevrolet Camaro V6 1LT with 1LE package, 6MT",
    imageUrl: camaro1,
    images: [camaro1, camaro2, camaro3, camaro4, camaro5, camaro6, camaro7, camaro8, camaro9, camaro10, camaro11, camaro12, camaro13, camaro14, camaro15, camaro16, camaro17, camaro18, camaro19, camaro20, camaro21, camaro22, camaro23, camaro24, camaro25, camaro26],
    originalSpecs: {
      engine: "3.6L V6 @ 335 Horsepower",
      transmission: "6-Speed Manual Transmission",
      ac: "Dual-Zone Automatic Climate Control",
      color: "Silver Ice Metallic",
      interior: "Jet Black Interior"
    },
    history: "This 2017 Camaro 1LT comes equipped with the desirable 1LE Track Performance Package, transforming the already capable Camaro into a track-ready machine. The 1LE package adds performance suspension, Brembo brakes, and aggressive styling cues including the satin black hood wrap and rear spoiler.",
    rustInspection: "",
    restorationNote: "A very clean example of the sixth-generation Camaro with the 1LE package. Well-maintained with regular service history.",
    restorationWork: {
      bodyExterior: [
        "Exterior in excellent condition",
        "1LE satin black hood wrap and graphics",
        "1LE rear spoiler",
        "20-inch forged aluminum wheels"
      ],
      interior: [
        "Jet Black interior in excellent condition",
        "Chevrolet MyLink infotainment system",
        "Rear vision camera",
        "All electronics functioning properly"
      ],
      engineBay: [
        "Engine bay clean and well-maintained",
        "All fluids at proper levels"
      ],
      engineFuel: [
        "3.6L V6 LGX engine",
        "335 horsepower, 284 lb-ft torque",
        "Direct injection fuel system"
      ],
      chassis: [
        "1LE performance suspension with FE3 dampers",
        "Brembo four-piston front brakes",
        "Heavy-duty cooling system",
        "Performance exhaust with dual-mode"
      ],
      maintenance: [
        "Regular oil changes performed",
        "All scheduled maintenance up to date",
        "Fresh brake fluid",
        "New tires with good tread remaining"
      ]
    },
    modifications: []
  },
  {
    id: 1,
    slug: "1977-datsun-280z",
    title: "1977 Datsun 280z",
    category: "Sold",
    price: "$33,000",
    mileage: "40,600 miles (TMU)",
    specs: "Late-1977 280z 5-speed",
    ...photos('1977-datsun-280z', 'IMG_7532.jpg', 'IMG_9088.jpg'),
    originalSpecs: {
      engine: "2.8L inline 6-cylinder @ 170 Horsepower",
      transmission: "5-Speed Manual Transmission",
      ac: "No Factory Air Conditioning",
      color: "Light Metallic Blue (305)",
      interior: "Black Vinyl Interior"
    },
    history: "Ready to drive and enjoy, this late 1977 numbers-matching 280z was originally purchased in 1976 in the Bay Area (Mill Valley, CA) and was garaged in California for the past 10 years. The current owner purchased this Z in 2014, performing restoration work over the following eight years. In 2021, the owner took the vehicle to Michigan for final restoration and storage. The odometer displays 40,600 miles — true mileage is unknown.",
    rustInspection: "Common rust spots on Z cars include the frame rails at the firewall and beneath the battery tray. These areas were inspected, with surface rust being found beneath the battery tray — the area was then sealed and repainted to protect against this issue going forward. The frame rails were free of rust. The fuel door opening was treated for surface rust at the leading corner during the full body paint job. Small spots of mild rust can be found at the corners of the rear hatch opening above the tail light panel. Otherwise, the body of this Z was damage free and rust free.",
    restorationNote: "When purchased in 2014, this Z was missing the factory exhaust system, bumpers, and air intake box. As much as possible, this car has been restored to the original OEM condition and specifications. Almost all of the car is original, with the exception of the bumpers, radiator, air intake, solid billet fuel rail, brake master cylinder, side mirror, carpet, and new vinyl seat upholstery.",
    restorationWork: {
      bodyExterior: [
        "Repainted in 2016 with original Light Metallic Blue (305) color",
        "Front and rear glass removed for paint",
        "Multiple layers of primer, color, and clear were applied",
        "Filled body trim and badge holes (removed belt-line trim and rear hatch badges)",
        "Replaced weather seals and rubber trim as needed",
        "240z-style bumpers (stainless steel) installed w/ Skillard adjustable brackets",
        "Rear bumper filler panel shaved",
        "Various hardware refinished (e.g. hood latch, rear hatch hardware, door catches, etc.)",
        "Clear headlight covers installed"
      ],
      interior: [
        "Vinyl seat upholstery, brand new installation",
        "Door sill trim plates, refinished",
        "New interior carpet w/ heavy foam underlayment in passenger compartment and cargo deck",
        "Heater core replaced (Interior heat; heating system and blower cleaned & reinstalled)",
        "Stereo head unit: New bluetooth digital media receiver is provided (not currently wired)"
      ],
      engineBay: [
        "Frame rails at bulkhead / firewall, surfaces inspected for rust & repainted (no rust found)",
        "Battery tray inspected for rust; Superficial surface rust found; Area treated and repainted in body color; Battery tray with drain tube installed",
        "Motor mounts, new"
      ],
      engineFuel: [
        "Refurbished AFM (Airflow Meter) installed",
        "Fuel tank cleaned and sealed with POR15 process",
        "Fuel tank painted satin black (some mild overspray from the body paint job is shown on the fuel tank)",
        "New aluminum high-flow radiator installed (Champion); Original radiator is available",
        "Engine block, cleaned & repainted",
        "Intake manifold, cleaned & painted",
        "Exhaust manifold, cleaned & painted",
        "Catalytic converter (California code compliant) installed – This car has passed California smog test",
        "New OEM-style exhaust and muffler (rear of catalytic converter)"
      ],
      chassis: [
        "Shock dampers replaced with Tokico HP 'Blue' shocks/struts"
      ],
      maintenance: [
        "Brake master cylinder replaced & system flushed",
        "Oil changed",
        "Tires are still in good condition, though with 2011 date codes"
      ]
    },
    modifications: [
      "Solid billet aluminum fuel injection rail with built-in fuel pressure gauge replaced the OEM fuel rail (simplified system compared to OEM)",
      "Open-air conical air intake filter & tube"
    ]
  },
  {
    id: 2,
    slug: "1968-firebird-restomod",
    title: "1968 Firebird Restomod",
    category: "In Collection",
    price: "N/A",
    mileage: "N/A",
    specs: "1968 Firebird with modern performance upgrades",
    ...photos('1968-firebird', 'firebird-01.jpg'),
    originalSpecs: {
      engine: "6.2L hot-cammed LS3, rated at 500 horsepower",
      transmission: "4L60E automatic transmission",
      ac: "Vintage Air A/C",
      color: "Intergalactic Blue",
      interior: "Saddle Brown powered and heated seats (from BMW 3 Series)"
    },
    history: "Full frame-off restoration of this 1968 Firebird, transformed into a modern restomod with serious performance capabilities. This build combines classic Firebird styling with cutting-edge performance upgrades and modern amenities.",
    rustInspection: "",
    restorationNote: "This comprehensive restomod project features a complete powertrain swap with LS3 power, modern suspension components, and luxury interior upgrades while maintaining the classic Firebird aesthetic.",
    restorationWork: {
      bodyExterior: [
        "Full frame-off restoration",
        "Repainted in Intergalactic Blue",
        "Dapper headlamp assemblies with integrated turn signals installed",
        "1992 Trans Am wheels fitted",
        "Hankook Ventus performance tires"
      ],
      interior: [
        "Powered and heated seats in saddle brown (sourced from BMW 3 Series)",
        "Dakota Digital dash installed",
        "Vintage Air A/C system integrated"
      ],
      engineBay: [
        "Front sub-frame braces installed"
      ],
      engineFuel: [
        "6.2L LS3 engine with hot cam installed",
        "Rated at 500 horsepower",
        "4L60E automatic transmission"
      ],
      chassis: [
        "4-link rear end setup",
        "Viking adjustable coilover springs at each corner",
        "QA-1 front control arms",
        "Detroit Tru-Trac limited slip differential"
      ],
      maintenance: []
    },
    modifications: [
      "Complete LS3 powertrain swap",
      "Modern suspension system with adjustable coilovers",
      "BMW 3 Series powered and heated seats",
      "Dakota Digital instrumentation",
      "Modern headlamp assemblies"
    ]
  },
  {
    id: 3,
    slug: "2005-saab-9-2x-aero",
    title: "2005 Saab 9-2x Aero Wagon",
    category: "In Collection",
    price: "N/A",
    mileage: "N/A",
    specs: "Turbocharged AWD Sport Wagon",
    imageUrl: saab1,
    images: [saab1, saab2, saab3, saab4, saab5, saab6, saab7, saab8, saab9, saab10, saab11, saab12, saab13, saab14, saab15, saab16, saab17, saab18, saab19, saab20, saab21, saab22, saab23, saab24, saab25, saab26, saab27],
    originalSpecs: {
      engine: "2.0L Turbocharged Flat-4 @ 227 Horsepower",
      transmission: "5-Speed Manual Transmission",
      ac: "Automatic Climate Control",
      color: "Arctic Silver",
      interior: "Black Leather Interior"
    },
    history: "The Saab 9-2x Aero, affectionately known as the 'Saabaru', represents one of the most interesting collaborations in automotive history. Built on the Subaru Impreza WRX platform at Subaru's facility in Japan, this wagon combines Saab's Scandinavian design philosophy with Subaru's legendary symmetrical all-wheel-drive system and turbocharged boxer engine. Only produced for the 2005-2006 model years, these vehicles have become sought-after collector cars.",
    rustInspection: "",
    restorationNote: "This 9-2x Aero has been maintained to preserve its unique heritage as a rare crossover between two distinct automotive philosophies. The turbocharged flat-four engine and manual transmission make it a driver's car, while the wagon body style adds practicality.",
    restorationWork: {
      bodyExterior: [
        "Full exterior detail and paint correction",
        "Headlight restoration",
        "All exterior trim inspected and maintained"
      ],
      interior: [
        "Leather conditioning and preservation",
        "All interior electronics tested and functional",
        "Climate control system serviced"
      ],
      engineBay: [
        "Engine bay detailed and cleaned",
        "All hoses and belts inspected"
      ],
      engineFuel: [
        "Timing belt service completed",
        "Turbocharger inspected and functioning properly",
        "Fuel system cleaned and maintained"
      ],
      chassis: [
        "Suspension components inspected",
        "All-wheel-drive system serviced",
        "Brake system inspected and maintained"
      ],
      maintenance: [
        "Regular oil changes with synthetic oil",
        "Transmission fluid changed",
        "All fluids topped off and fresh"
      ]
    },
    modifications: []
  }
]

export function getProjectBySlug(slug) {
  return projects.find(p => p.slug === slug)
}

export function getProjectById(id) {
  return projects.find(p => p.id === id)
}
