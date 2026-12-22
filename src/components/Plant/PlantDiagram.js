import wideImg from "../../images/plant/plant-wide.webp";
import tallImg from "../../images/plant/plant-tall.webp";
import flows from "./plantFlows.json";
import { PLANT_PROJECTS } from "./plantProjects";
import "./plant.css";

// The images and plantFlows.json come from tools/plant-render.
// Label positions are [x, y, anchor] in image pixels; the anchor is the side of the label that sits on the point.
const SCENES = {
  wide: {
    img: wideImg,
    projects: { resm: [575, 160, "bottom"], mwe: [1090, 335, "bottom"], sabatier: [1720, 300, "bottom"] },
    fuel: [2170, 500, "bottom"],
    labels: {
      power: [1121, 835, "center"],
      hydrogen: [1287, 405, "bottom"],
      water: [1292, 648, "center"],
      co2: [1385, 352, "bottom"],
      oxygen: [1690, 885, "center"],
      methane: [2015, 640, "bottom"],
    },
  },
  tall: {
    img: tallImg,
    projects: { resm: [490, 440, "center"], mwe: [305, 685, "center"], sabatier: [600, 1035, "center"] },
    fuel: [555, 1715, "center"],
    labels: {
      power: [1000, 485, "center"],
      hydrogen: [480, 857, "center"],
      water: [160, 1100, "center"],
      co2: [305, 1000, "center"],
      oxygen: [895, 1430, "center"],
      methane: [395, 1330, "left"],
    },
  },
};

const FLOW_NAMES = { power: "Power", hydrogen: "Hydrogen", water: "Water", co2: "CO₂", oxygen: "Oxygen", methane: "Methane" };

const ALT =
  "3D model of the plant. RESM, a solar panel and battery, sends power to MWE and Sabatier. MWE sends hydrogen to Sabatier, and Sabatier sends water back to MWE. Oxygen from MWE and methane from Sabatier go into two fuel tanks.";

function Scene({ name, current }) {
  const { img, projects, fuel, labels } = SCENES[name];
  const { width, height, flows: pipes } = flows[name];
  const place = ([x, y, anchor]) => ({
    className: `anchor-${anchor}`,
    style: { left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%` },
  });

  return (
    <div className={`plant-scene plant-scene-${name}`}>
      <img src={img} alt={ALT} width={width} height={height} loading="lazy" decoding="async" />
      <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        {pipes.flatMap(({ id, lines }) =>
          lines.map((points) => <polyline key={`${id}-${points[0]}`} points={points.join(" ")} />),
        )}
      </svg>
      {Object.entries(labels).map(([id, pos]) => {
        const { className, style } = place(pos);
        return (
          <span key={id} className={`plant-label flow-${id} ${className}`} style={style} aria-hidden="true">
            {FLOW_NAMES[id]}
          </span>
        );
      })}
      {Object.entries(projects).map(([id, pos]) => {
        const { className, style } = place(pos);
        const { name: title, role, link } = PLANT_PROJECTS[id];
        return (
          <div key={id} className={`plant-name ${className}`} style={style}>
            {current === id ? (
              <strong className="is-current">{title}</strong>
            ) : (
              <a href={link}>{title} <span aria-hidden="true">→</span></a>
            )}
            <span className="plant-name-role">{role}</span>
          </div>
        );
      })}
      <p className={`plant-name ${place(fuel).className}`} style={place(fuel).style}>
        <strong>Rocket fuel</strong> <span className="plant-name-role">Methane + oxygen</span>
      </p>
    </div>
  );
}

/** The whole plant as one machine. `current` marks the project whose page this is. */
export default function PlantDiagram({ current }) {
  return (
    <>
      <Scene name="wide" current={current} />
      <Scene name="tall" current={current} />
      <ul className="plant-list">
        {Object.values(PLANT_PROJECTS).map(({ id, name, role, link, status, ongoing, summary }) => (
          <li key={id}>
            <h3>
              {name}
              <span className={ongoing ? undefined : "is-complete"}>{status}</span>
            </h3>
            <p className="plant-list-role">{role}</p>
            <p>{summary}</p>
            {current === id ? (
              <p className="plant-list-current">You’re on this page</p>
            ) : (
              <a className="site-button site-button-outline" href={link}>Explore {name}</a>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
