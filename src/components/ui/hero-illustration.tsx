import { Coffee, Code2, Leaf } from "lucide-react";

const codeLines = [
  { color: "violet", width: "42%" },
  { color: "pink", width: "62%" },
  { color: "cyan", width: "74%" },
  { color: "green", width: "51%" },
  { color: "orange", width: "35%" },
];

export function HeroIllustration() {
  return (
    <div className="hero-illustration" aria-hidden="true">
      <div className="plant-decoration">
        <Leaf size={40} strokeWidth={1.5} />
        <Leaf size={28} strokeWidth={1.5} />
        <span className="plant-pot" />
      </div>
      <div className="code-window">
        <div className="window-header">
          <Code2 size={15} />
          <span />
          <span />
          <span />
        </div>
        <div className="code-lines">
          {codeLines.map((line, index) => (
            <div className="code-line" key={`${line.color}-${index}`}>
              <i />
              <b className={`code-bar ${line.color}`} style={{ width: line.width }} />
              {index % 2 === 0 ? <em /> : null}
            </div>
          ))}
        </div>
      </div>
      <div className="coffee-cup">
        <Coffee size={30} strokeWidth={1.6} />
      </div>
    </div>
  );
}
