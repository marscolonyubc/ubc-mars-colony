import PlantDiagram from "./PlantDiagram";

export default function PlantSection({ current, title = "Three projects, one fuel plant" }) {
  return (
    <section className="plant-section section-space" aria-labelledby="plant-title">
      <div className="site-width">
        <div className="plant-intro">
          <h2 id="plant-title">{title}</h2>
          <p>Sunlight, water and Martian air go in. Rocket fuel for the trip home comes out.</p>
        </div>
        <PlantDiagram current={current} />
        <p className="plant-note">Concept model, not to scale.</p>
      </div>
    </section>
  );
}
