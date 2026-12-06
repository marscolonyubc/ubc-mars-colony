import "./statistics.css";

const statistics = [
    ["100+", "Applicants"],
    ["23", "Members"],
    ["4", "Sub-teams"],
];

export default function Statistics() {
    return (
        <div className="home-statistics">
            <dl className="site-width statistics-grid">
                {statistics.map(([value, label]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
