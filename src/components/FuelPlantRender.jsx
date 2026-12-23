import { useId, useState } from "react";
import page from "../../content/text/projects-page.yaml";
import { Text } from "./Text";
import "./FuelPlantRender.css";

// An isometric drawing of the fuel plant. Positions are in "ground units" on a 640 x 640 site;
// iso() turns a point on the site (x, y) at height z into a point on the picture.
const VIEW = { x: 20, y: 105, width: 1140, height: 735 };
const iso = (x, y, z = 0) => [(x - y) * 0.866 + 590, (x + y) * 0.5 - z + 170];
const points = (...list) => list.map(([x, y, z]) => iso(x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");
const percent = ([sx, sy]) => ({
  left: `${((sx - VIEW.x) / VIEW.width) * 100}%`,
  top: `${((sy - VIEW.y) / VIEW.height) * 100}%`,
});

export const FLOW_COLOURS = {
  power: "#f2c94c",
  water: "#4fc3d9",
  hydrogen: "#2f80ed",
  oxygen: "#b9e3ff",
  co2: "#e5483b",
  methane: "#f2994a",
};

function Box({ x, y, z = 0, w, d, h, top, left, right }) {
  return (
    <g>
      <polygon points={points([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={left} />
      <polygon points={points([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={right} />
      <polygon points={points([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={top} />
    </g>
  );
}

function Cylinder({ x, y, z = 0, r, h, body, top, cone = 0 }) {
  const [cx, bottom] = iso(x, y, z);
  const upper = bottom - h;
  const rx = r * 0.866 * Math.SQRT2;
  const ry = r * Math.SQRT1_2;
  return (
    <g>
      <path d={`M${cx - rx},${upper} L${cx - rx},${bottom} A${rx},${ry} 0 0 0 ${cx + rx},${bottom} L${cx + rx},${upper} Z`} fill={body} />
      {cone > 0 ? (
        <path d={`M${cx - rx},${upper} L${cx},${upper - cone} L${cx + rx},${upper} A${rx},${ry} 0 0 1 ${cx - rx},${upper} Z`} fill={body} />
      ) : (
        <ellipse cx={cx} cy={upper} rx={rx} ry={ry} fill={top} />
      )}
    </g>
  );
}

function SolarPanel({ x, y, w, d }) {
  const high = 34;
  const low = 12;
  const corners = [
    [x, y, high],
    [x + w, y, high],
    [x + w, y + d, low],
    [x, y + d, low],
  ];
  const across = [0.33, 0.66].map((t) => [
    [x + w * t, y, high],
    [x + w * t, y + d, low],
  ]);
  return (
    <g>
      {[
        [x + 8, y + d - 6],
        [x + w - 8, y + d - 6],
      ].map(([lx, ly]) => {
        const [x1, y1] = iso(lx, ly, 0);
        const [x2, y2] = iso(lx, ly, low + 4);
        return <line key={lx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3a3f4a" strokeWidth="3" />;
      })}
      <polygon points={points(...corners)} fill="#1d3b8f" stroke="#7d93d6" strokeWidth="1.5" />
      {across.map(([a, b]) => {
        const [x1, y1] = iso(...a);
        const [x2, y2] = iso(...b);
        return <line key={x1} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5c75c4" strokeWidth="1" />;
      })}
      <line {...lineProps([x, y + d / 2, (high + low) / 2], [x + w, y + d / 2, (high + low) / 2])} stroke="#5c75c4" strokeWidth="1" />
    </g>
  );
}

function lineProps(a, b) {
  const [x1, y1] = iso(...a);
  const [x2, y2] = iso(...b);
  return { x1, y1, x2, y2 };
}

function Pipe({ path, flow, z = 4 }) {
  const d = `M${path.map(([x, y]) => iso(x, y, z).join(",")).join(" L")}`;
  return (
    <g className={`plant-pipe flow-${flow}`}>
      <path d={d} className="plant-pipe-shadow" />
      <path d={d} className="plant-pipe-line" stroke={FLOW_COLOURS[flow]} />
      <path d={d} className="plant-pipe-flow" />
    </g>
  );
}

/**
 * One project's part of the drawing: hovering it (or its label) lights both up, and clicking it opens the page.
 * Keyboard and screen reader users get the same link through the part's label.
 */
function Part({ slug, active, current, onHover, children }) {
  const state = [current === slug && "is-current", active === slug && "is-active"].filter(Boolean).join(" ");
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: a mouse shortcut; the label next to it is the real link
    <g
      className={`plant-part ${state}`}
      onClick={() => window.location.assign(`/${slug}`)}
      onMouseEnter={() => onHover(slug)}
      onMouseLeave={() => onHover(null)}
    >
      {children}
    </g>
  );
}

/**
 * The fuel plant, drawn in 3D. "projects" are the projects with a system_step;
 * "current" is the slug of the page being viewed, if any.
 */
export default function FuelPlantRender({ projects, current }) {
  const id = useId().replaceAll(":", "");
  const [active, setActive] = useState(null);
  const bySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));
  const part = (slug, children) =>
    bySlug[slug] && (
      <Part slug={slug} active={active} current={current} onHover={setActive}>
        {children}
      </Part>
    );
  const metal = `url(#${id}-metal)`;

  // Labels sit in the empty space around the site, with a line to their part.
  const labels = [
    { slug: "resm", at: [175, 345], target: iso(135, 470, 34), place: "above" },
    { slug: "mwe", at: [800, 225], target: iso(300, 230, 70), place: "above" },
    { slug: "sabatier", at: [330, 735], target: iso(400, 400, 84), place: "below" },
  ].filter(({ slug }) => bySlug[slug]);

  const notes = [
    { key: "ice", at: iso(107, 107, 140) },
    { key: "co2", at: iso(505, 580, 55) },
    { key: "storage", at: iso(540, 250, 160) },
    { key: "rocket", at: iso(600, 90, 300) },
  ];

  return (
    <figure className="fuel-plant">
      <div className="fuel-plant-stage">
        <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`} role="img" aria-label={page.system_heading}>
          <defs>
            <linearGradient id={`${id}-metal`} x1="0" x2="1">
              <stop offset="0" stopColor="#6f7681" />
              <stop offset="0.45" stopColor="#e3e6ea" />
              <stop offset="1" stopColor="#555b64" />
            </linearGradient>
            <linearGradient id={`${id}-oxygen`} x1="0" x2="1">
              <stop offset="0" stopColor="#4d7fa6" />
              <stop offset="0.45" stopColor="#cfeaff" />
              <stop offset="1" stopColor="#3f6a8c" />
            </linearGradient>
            <linearGradient id={`${id}-methane`} x1="0" x2="1">
              <stop offset="0" stopColor="#a8661c" />
              <stop offset="0.45" stopColor="#ffd28a" />
              <stop offset="1" stopColor="#8f5414" />
            </linearGradient>
            <linearGradient id={`${id}-rocket`} x1="0" x2="1">
              <stop offset="0" stopColor="#8b9099" />
              <stop offset="0.4" stopColor="#f4f5f7" />
              <stop offset="1" stopColor="#7a7f88" />
            </linearGradient>
          </defs>

          {/* Ground */}
          <Box x={0} y={0} z={-18} w={640} d={640} h={18} top="#9a4a2c" left="#6b2e19" right="#562413" />
          {[
            [470, 120, 26],
            [140, 330, 18],
            [600, 520, 22],
            [250, 610, 14],
          ].map(([x, y, r]) => {
            const [cx, cy] = iso(x, y);
            return <ellipse key={x} cx={cx} cy={cy} rx={r * 1.22} ry={r * 0.71} fill="#7d3922" stroke="#b25e3c" strokeWidth="1" />;
          })}

          {/* Pipes and cables run along the ground, under everything else */}
          <Pipe flow="water" path={[[110, 110], [110, 230], [200, 230]]} />
          <Pipe flow="power" path={[[270, 495], [345, 495], [345, 455]]} />
          <Pipe flow="power" path={[[255, 470], [255, 300], [290, 300], [290, 280]]} />
          <Pipe flow="hydrogen" path={[[275, 280], [275, 345], [328, 345]]} />
          <Pipe flow="water" path={[[400, 328], [400, 245], [340, 245]]} />
          <Pipe flow="oxygen" path={[[340, 205], [475, 205]]} />
          <Pipe flow="co2" path={[[470, 565], [405, 565], [405, 455]]} />
          <Pipe flow="methane" path={[[455, 400], [565, 400], [565, 330]]} />
          <Pipe flow="oxygen" path={[[500, 175], [500, 100], [572, 100]]} />
          <Pipe flow="methane" path={[[600, 272], [600, 118]]} />

          {/* Ice deposit and drill */}
          {(() => {
            const [cx, cy] = iso(110, 110);
            return <ellipse cx={cx} cy={cy} rx={58 * 1.22} ry={58 * 0.71} fill="#cfeef6" opacity="0.85" />;
          })()}
          <Box x={96} y={96} w={10} d={10} h={120} top="#c9ccd1" left="#8d9199" right="#6b6f77" />
          <Box x={96} y={96} z={110} w={40} d={10} h={10} top="#c9ccd1" left="#8d9199" right="#6b6f77" />

          {part(
            "mwe",
            <g>
              <Box x={200} y={200} w={50} d={60} h={45} top="#b8c7d6" left="#7f93a8" right="#61768b" />
              <Box x={260} y={180} w={80} d={100} h={70} top="#e6e9ee" left="#aab1bb" right="#868e99" />
              <Cylinder x={285} y={205} z={70} r={10} h={18} body={metal} top="#eef0f3" />
              <Cylinder x={315} y={205} z={70} r={10} h={18} body={metal} top="#eef0f3" />
            </g>,
          )}

          {part(
            "resm",
            <g>
              {[400, 470, 540].flatMap((y) =>
                [40, 140].map((x) => <SolarPanel key={`${x}-${y}`} x={x} y={y} w={90} d={45} />),
              )}
              <Box x={240} y={470} w={30} d={30} h={26} top="#f7e15a" left="#c9a514" right="#a3850c" />
            </g>,
          )}

          {/* Launch pad and rocket */}
          <Box x={560} y={50} w={80} d={80} h={8} top="#8d9199" left="#5f636b" right="#4c5057" />
          <Cylinder x={600} y={90} z={8} r={24} h={190} body={`url(#${id}-rocket)`} cone={62} />
          <Cylinder x={500} y={205} r={30} h={115} body={`url(#${id}-oxygen)`} top="#dff2ff" />

          {part(
            "sabatier",
            <g>
              <Box x={325} y={325} w={130} d={130} h={6} top="#9ea3ab" left="#6d727a" right="#5a5f67" />
              {[
                [360, 360],
                [420, 360],
                [360, 420],
                [420, 420],
              ].map(([x, y]) => (
                <Cylinder key={`${x}-${y}`} x={x} y={y} z={6} r={22} h={78} body={metal} top="#f1f3f5" />
              ))}
              <Box x={470} y={540} w={60} d={50} h={34} top="#d7dade" left="#9aa0a8" right="#7b8189" />
              {(() => {
                const [cx, cy] = iso(500, 565, 34);
                return <ellipse cx={cx} cy={cy} rx={18 * 1.22} ry={18 * 0.71} fill="#454a52" stroke="#c9ccd1" strokeWidth="2" />;
              })()}
            </g>,
          )}

          <Cylinder x={575} y={300} r={30} h={105} body={`url(#${id}-methane)`} top="#ffe2b0" />

          {labels.map(({ slug, at, target }) => (
            <g key={slug} className={`plant-leader${active === slug || current === slug ? " is-active" : ""}`}>
              <line x1={at[0]} y1={at[1]} x2={target[0]} y2={target[1]} />
              <circle cx={target[0]} cy={target[1]} r="5" />
            </g>
          ))}
        </svg>

        {labels.map(({ slug, at, place }) => {
          const project = bySlug[slug];
          const state = [current === slug && "is-current", active === slug && "is-active"].filter(Boolean).join(" ");
          return (
            <a
              key={slug}
              href={`/${slug}`}
              className={`plant-label is-${place} ${state}`}
              style={percent(at)}
              onMouseEnter={() => setActive(slug)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(slug)}
              onBlur={() => setActive(null)}
              aria-current={current === slug ? "page" : undefined}
            >
              <span className="plant-label-step">{project.system_step}</span>
              <span>
                <strong>{project.short_name}</strong>
                <small>
                  <Text>{project.system_label}</Text>
                </small>
              </span>
            </a>
          );
        })}

        {notes.map(({ key, at }) => (
          <span key={key} className="plant-note" style={percent(at)}>
            <Text>{page.plant_labels[key]}</Text>
          </span>
        ))}
      </div>

      <figcaption>
        <ul className="plant-legend">
          {Object.entries(page.legend).map(([flow, label]) => (
            <li key={flow}>
              <span style={{ background: FLOW_COLOURS[flow] }} />
              <Text>{label}</Text>
            </li>
          ))}
        </ul>
        {!current && <p className="plant-hint">{page.system_hint}</p>}
      </figcaption>
    </figure>
  );
}
