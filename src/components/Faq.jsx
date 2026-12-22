import { Paragraphs } from "./Text";
import "./Faq.css";

export default function Faq({ questions }) {
  return (
    <div className="faq-list">
      {questions.map(({ question, answer }) => (
        <details name="team-faq" key={question}>
          <summary>{question}</summary>
          <Paragraphs>{answer}</Paragraphs>
        </details>
      ))}
    </div>
  );
}
