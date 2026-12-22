import "./Statistics.css";

export default function Statistics({ statistics }) {
  return (
    <div className="home-statistics">
      <dl className="site-width statistics-grid">
        {statistics.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
