// Shows text from the content files: a blank line starts a new paragraph,
// and small numbers such as the ₃ in He₃ become proper subscripts.
const subscriptDigits = "₀₁₂₃₄₅₆₇₈₉";

export function Text({ children }) {
  return String(children)
    .split(/([₀-₉]+)/)
    .map((part, index) =>
      index % 2 === 0 ? (
        part
      ) : (
        // biome-ignore lint/suspicious/noArrayIndexKey: the pieces of a sentence never reorder
        <sub key={index}>{[...part].map((digit) => subscriptDigits.indexOf(digit)).join("")}</sub>
      ),
    );
}

export function Paragraphs({ children }) {
  return String(children ?? "")
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => (
      <p key={paragraph}>
        <Text>{paragraph}</Text>
      </p>
    ));
}
