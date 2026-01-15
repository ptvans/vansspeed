import './Restoration.css'

function Restoration() {
  const projects = [
    {
      id: 1,
      title: "1977 Datsun 280z",
      category: "Sold",
      price: "$33,000",
      mileage: "40,600 miles (TMU)",
      specs: "Late-1977 280z 5-speed",
      imageUrl: "https://via.placeholder.com/600x400?text=1977+Datsun+280z",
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
      title: "1968 Firebird Restomod",
      category: "In Collection",
      price: "N/A",
      mileage: "N/A",
      specs: "1968 Firebird with modern performance upgrades",
      imageUrl: "https://via.placeholder.com/600x400?text=1968+Firebird+Restomod",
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
    }
  ]

  return (
    <div className="restoration">
      <section className="page-header">
        <div className="container">
          <h1>Vintage Car Restoration</h1>
          <p className="page-subtitle">
            Expert restoration services bringing classic automobiles back to their former glory
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-text">
            <p>
              Welcome to our restoration portfolio. Each project represents hours of meticulous
              craftsmanship, attention to detail, and a passion for preserving automotive history.
              From complete frame-off restorations to specific mechanical work, we take pride in
              every vehicle that comes through our shop.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <div key={project.id} className="project-detail">
                <div className="project-header-section">
                  <div className="project-image-large">
                    <img src={project.imageUrl} alt={project.title} />
                  </div>
                  <div className="project-header-info">
                    <h2>{project.title}</h2>
                    <div className="project-meta">
                      <span className="meta-item"><strong>Category:</strong> {project.category}</span>
                      <span className="meta-item"><strong>Price:</strong> {project.price}</span>
                      <span className="meta-item"><strong>Mileage:</strong> {project.mileage}</span>
                      <span className="meta-item"><strong>Type:</strong> {project.specs}</span>
                    </div>
                  </div>
                </div>

                <div className="project-section">
                  <h3>Vehicle History & Description</h3>
                  <p>{project.history}</p>
                  <p>{project.rustInspection}</p>
                  <p>{project.restorationNote}</p>
                </div>

                <div className="project-section">
                  <h3>Original Specifications</h3>
                  <ul className="specs-list">
                    <li><strong>Engine:</strong> {project.originalSpecs.engine}</li>
                    <li><strong>Transmission:</strong> {project.originalSpecs.transmission}</li>
                    <li><strong>Air Conditioning:</strong> {project.originalSpecs.ac}</li>
                    <li><strong>Exterior Color:</strong> {project.originalSpecs.color}</li>
                    <li><strong>Interior:</strong> {project.originalSpecs.interior}</li>
                  </ul>
                </div>

                <div className="project-section">
                  <h3>Restoration Work</h3>

                  <div className="restoration-category">
                    <h4>Body & Exterior</h4>
                    <ul>
                      {project.restorationWork.bodyExterior.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="restoration-category">
                    <h4>Interior</h4>
                    <ul>
                      {project.restorationWork.interior.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="restoration-category">
                    <h4>Engine Bay</h4>
                    <ul>
                      {project.restorationWork.engineBay.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="restoration-category">
                    <h4>Engine & Fuel System</h4>
                    <ul>
                      {project.restorationWork.engineFuel.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="restoration-category">
                    <h4>Chassis</h4>
                    <ul>
                      {project.restorationWork.chassis.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="restoration-category">
                    <h4>Maintenance</h4>
                    <ul>
                      {project.restorationWork.maintenance.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="project-section">
                  <h3>Modifications Other Than OEM Spec</h3>
                  <ul>
                    {project.modifications.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="content-notice">
            <p>
              <strong>Note:</strong> Additional project images and more restoration projects will be added soon.
              This site currently displays one completed project from our portfolio.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Restoration
