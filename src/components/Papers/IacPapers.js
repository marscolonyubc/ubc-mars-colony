import PageBanner from "../Extras/PageBanner";
import Contacts from "../Extras/Contacts";
import airlock2018Pdf from "../../PDFs/Development of an Expandable Airlock for a Martian Settlement FINAL Rev 2.pdf";
import sabatier2022Pdf from "../../PDFs/IAC-22,E2,3-GTS.4,5,x69783.pdf";
import masc2026Pdf from "../../PDFs/IAC-26,E2,IPB,9,x114521 (1).pdf";
import ruthenium2026Pdf from "../../PDFs/IAC 2026 RUTHENIUM Paper Draft 3.pdf";
import mascFigure from "../../images/papers/masc-chamber.webp";
import rutheniumFigure from "../../images/papers/ruthenium-sem.webp";
import sabatierFigure from "../../images/papers/sabatier-reactor.webp";
import airlockFigure from "../../images/papers/airlock-render.webp";
import "./IacPapers.css";

const conferences = [
  {
    title: "IAC 2026: Antalya, Türkiye",
    papers: [
      {
        title: "Design and Validation of a Lab-scale Martian Atmospheric Simulation Chamber",
        abstract: [
          `Planetary environmental simulation facilities play a key role in the development and validation of technologies intended for extraterrestrial exploration. Systems designed for Mars must remain performant and reliable under low-pressure, majority carbon dioxide, and high temperature-flux environments. However, low-cost and student accessible chambers are not easily found for prototyping purposes. This paper presents the design and development of a low-cost laboratory-scale Martian atmospheric simulation chamber (MASC) targeting operation at temperatures down to -65°C and pressures as low as 1kPa. At these conditions, the MASC also maintains a targeted gas composition. The system integrates a vacuum pumping assembly, gas regulation components, and temperature control mechanisms to maintain these conditions.`,
          `In terms of design, to alleviate operational burdens, alternative cooling options avoiding liquid nitrogen were developed and tested. This decision simplifies the logistical and infrastructural requirements of a cryogenic cooling system. Furthermore, the chamber is designed to dynamically vary temperature, pressure, and gas composition. This enables the chamber to reproduce time-varying Martian conditions such as a day night cycle. Design considerations for structural integrity, sealing, thermal management, and operational safety are discussed along with methods used to calibrate and validate the chamber’s environmental parameters. Initial validation experiments were conducted to evaluate pressure stability, atmospheric composition accuracy, and temperature accuracy through a range of conditions common on Mars. From these initial tests, the chamber has been validated to meet all the criteria stated above. Developed and operated by the Mars Colony undergraduate design team, this chamber will assist in future research into Martian exploration and habitation at the University of British Columbia.`,
        ],
        file: masc2026Pdf,
        figure: { src: mascFigure, caption: "The assembled Martian atmospheric simulation chamber in the lab." },
        downloadName: "IAC-2026-Martian-Atmospheric-Simulation-Chamber.pdf",
      },
      {
        title: "Lifetime Analysis of Sabatier Reactor Catalysts for Martian Methalox Production",
        abstract: [
          `In-situ resource utilization (ISRU) has been identified as a key intermediate between space exploration and colonization, providing critical resources like rocket fuel without costly transport. Unlike traditional plant operations on Earth, ISRU facilitates on Mars will face unstable operating conditions due to inconsistent supply of power and feedstock. This paper aims to investigate this strategic gap in ISRU research on how sporadic operation and underlying thermal cycling conditions will affect the long-time operational performance of the plant. This study performs an accelerated life test on Ruthenium catalyst in a lab-scale Sabatier reactor. This test aims to emulate a Sabatier reactor operating on Mars between two Earth-Mars launch windows to produce methalox to fuel a return rocket. Samples of ruthenium catalyst were collected from the reactor at different points over a range of 0 to 800 thermal-cycles. Scanning electron microscopy (SEM) are used to analyse thermal-cycle effects on the catalyst’s surface and reaction sites. Brunauer-Emmett-Teller analysis is used to compare the specific surface areas of uncycled control pellets and thermal-cycled pellets. For final validation, the reactor’s methane production using catalyst and different stages of degradation was compared. UBC Mars Colony is an undergraduate engineering design team at the University of British Columbia focused on developing technologies used to sustain Martian exploration and habitation efforts.`,
        ],
        file: ruthenium2026Pdf,
        figure: { src: rutheniumFigure, caption: "SEM image of the ruthenium catalyst surface after thermal cycling." },
        downloadName: "IAC-2026-Ruthenium-Catalyst-Lifetime-Analysis.pdf",
      },
    ],
  },
  {
    title: "IAC 2022: Paris, France",
    papers: [
      {
        title: "Design and Validation of a Lab-scale Methalox Fuel Plant for In-situ Propellant Production on Mars",
        abstract: [
          `In-situ resource utilization (ISRU) has been identified as a key feature of many proposed Mars missions involving human exploration. For example, SpaceX has unveiled plans for a reusable launch vehicle, Starship, and the accompanying Mars mission architecture, which relies on in-situ propellant production to supply fuel for the trip back to Earth. The unique atmospheric and geological features of Mars allow for in-situ production of methalox (liquid methane-liquid oxygen) propellant (G. Etiope, E. Ifandi, M. Nazzari et al., 2018). Methalox is easier to handle and store compared to conventional liquid hydrogen propellant. Feasibility studies have found promising results (S. S. Alam, C. Depcik, S. P. Burugupally et al., 2022) but further tests must be conducted. Phase one of this project consisted of the design, construction, and subsequent validation of the Sabatier Fuel Reactor, which is governed by the Sabatier reaction. The test apparatus fits within two cubic metres and requires a maximum of 1.8 kilowatts to operate. With custom Printed Circuit Boards (PCBs) to route the signal and control lines of all components, the reactor regulates the reaction within a standard profile and requires one person to operate. In-house experimental results were compared with simulation results to provide guidelines toward future improvements. By the end of phase one, a functional reactor including all core components was ready for long-term operation and served as a baseline towards the next phase. For the second phase of the project, UBC Mars Colony plans to investigate optimal reactor parameters by running and improving the demonstration reactor from phase one, aiming to collect experimental data using various catalysts to inform optimal reactor designs that maximize yield, minimize cost, and improve ease of maintenance. UBC Mars Colony is an undergraduate engineering design team at the University of British Columbia (Vancouver campus). Over 40 undergraduate students have contributed to this project since its conception in April 2019. The team meets on average once a week and has operated within a limited budget of $15,000 for the entirety of the Sabatier Fuel Plant project.`,
        ],
        file: sabatier2022Pdf,
        figure: { src: sabatierFigure, caption: "Rendering of the lab-scale Sabatier fuel reactor." },
        downloadName: "IAC-2022-Methalox-Fuel-Plant.pdf",
      },
    ],
  },
  {
    title: "IAC 2018: Bremen, Germany",
    papers: [
      {
        title: "Development of an Expandable Airlock for a Martian Settlement",
        abstract: [
          `With the recent expansion of space exploration industry, there is an opportunity to develop technologies and structures to sustain human life on other planets. Our team has researched and designed a functional, expandable airlock with assembly and testing currently underway for a full-scale prototype. The airlock is designed to survive in the Martian atmosphere: satisfying the pressure difference of 1 atm as well as temperatures below 173 K. A multilayered metallocene polyethylene (mPE) membrane was selected since it meets all design requirements for flexibility, sealability, and impermeability at these conditions. Physical and analytical prototyping supports the use of this commercially available product. Furthermore, an innovative system of ultra-high-molecular-weight polyethylene (UHMWPE) ropes create a lightweight flexible structure that can safely withstand 1 atm of gauge pressure. A door has been designed to distribute roughly 200 kN of force to the frames of the structure while implementing a dynamic seal. Redundancy is integrated through all major systems, including structural layers, airtight seals, and electrical sensors. Electronic airlock systems are controlled by interconnected, off-the-shelf microprocessors and sensors. In total, the expandable airlock weighs 336 kg. Improvements to the design and further areas of development are explored: Optimization of the aluminum frames, door, and base could enable significant reduction of mass in non-critical areas. The dynamic seal should be followed up with reliability testing in expected environmental conditions. Lastly, improved floorboards would ideally fold into a smaller area, and passive actuators would be designed to work at worst-case temperatures without constant heating. Overall, our team’s work demonstrates a practical approach to create expandable airlock modules, which could find use on initial human expeditions to Mars. Through research and development of pioneering space technologies, future generations will be increasingly prepared for Mars missions and establishing other permanent space habitats.`,
        ],
        file: airlock2018Pdf,
        figure: { src: airlockFigure, caption: "Rendering of the expandable airlock design." },
        downloadName: "IAC-2018-Expandable-Airlock-for-a-Martian-Settlement.pdf",
      },
    ],
  },
];

export default function IacPapers() {
  return (
    <>
      <main className="interior-page light-theme iac-papers-page">
        <PageBanner title="Papers" toLight />
        <section className="site-width iac-archive section-space" aria-label="Conference papers">
          <p className="iac-archive-intro">
            Explore research UBC Mars Colony has presented at international conferences, including the
            International Astronautical Congress (IAC). Open a conference to read the paper abstracts and
            download the full papers.
          </p>
          <div className="iac-conference-list">
            {conferences.map((conference) => (
              <details className="iac-conference" key={conference.title}>
                <summary>
                  <h2>{conference.title}</h2>
                </summary>
                <div className="iac-paper-list">
                  {conference.papers.map((paper) => (
                    <article className="iac-paper" key={paper.title}>
                      <h3>{paper.title}</h3>
                      <div className="iac-paper-body">
                        <div className="iac-paper-text">
                          <h4>Abstract</h4>
                          {paper.abstract.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                          <a className="site-button iac-download" href={paper.file} download={paper.downloadName}>
                            Download full paper (PDF)
                          </a>
                        </div>
                        {paper.figure && (
                          <figure className="iac-paper-figure">
                            <img src={paper.figure.src} alt={paper.figure.caption} loading="lazy" decoding="async" />
                            <figcaption>{paper.figure.caption}</figcaption>
                          </figure>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Contacts />
    </>
  );
}
