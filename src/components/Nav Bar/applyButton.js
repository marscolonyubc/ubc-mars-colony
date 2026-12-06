export default function ApplyButton({ text, target_link }) {
  return (
    <a className="site-button site-button-outline" href={target_link} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}
