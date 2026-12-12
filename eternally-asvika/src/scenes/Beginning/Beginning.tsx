import { content } from "../../content/personalContent";
import { useSoundtrack } from "../../hooks/useSoundtrack";
import type { SceneProps } from "../types";
import "./Beginning.css";

/** Chapter 01 — a nearly black sky, one planet, one name, one button. */
export function Beginning({ onNext }: SceneProps) {
  const name = content.recipient.toUpperCase();
  const sound = useSoundtrack();

  const enter = () => {
    sound.play();
    onNext();
  };

  return (
    <section className="scene beginning" aria-labelledby="b-title">
      <div className="beginning__stage">
        <svg className="planet" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <radialGradient id="planetBody" cx="34%" cy="30%" r="78%">
              <stop offset="0" stopColor="#f5eaf0" />
              <stop offset="0.28" stopColor="#e8c6a7" />
              <stop offset="0.62" stopColor="#8c456d" />
              <stop offset="1" stopColor="#171026" />
            </radialGradient>
          </defs>
          <g transform="rotate(-18 100 100)">
            <path
              className="planet__ring"
              d="M6 100 A94 21 0 0 1 194 100"
              fill="none"
            />
            <circle cx="100" cy="100" r="52" fill="url(#planetBody)" />
            <path
              className="planet__ring planet__ring--front"
              d="M6 100 A94 21 0 0 0 194 100"
              fill="none"
            />
          </g>
        </svg>

        <p className="eyebrow beginning__eyebrow">Eternally</p>
        <h1 id="b-title" className="beginning__name" aria-label={content.recipient}>
          {name.split("").map((ch, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{ animationDelay: `${1900 + i * 190}ms` }}
            >
              {ch}
            </span>
          ))}
        </h1>
        <p className="beginning__line">{content.opening.line}</p>
      </div>

      <div className="beginning__cta">
        <p className="beginning__hint">{content.opening.hint}</p>
        <button type="button" className="btn" onClick={enter}>
          {content.opening.enterLabel}
        </button>
      </div>
    </section>
  );
}
