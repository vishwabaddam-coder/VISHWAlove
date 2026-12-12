import { useEffect, useRef, useState } from "react";
import type { Letter as LetterContent } from "../../content/types";
import { cleanText, isPlaceholder } from "../../utils";
import "./Letter.css";

type Stage = "sealed" | "opening" | "reading";

interface Props {
  letter: LetterContent;
  initial: string;
  reducedMotion: boolean;
}

/**
 * sealed  -> a closed envelope with a wax seal (a real button)
 * opening -> flap turns back, the paper rises out (about 1.7 s)
 * reading -> the paper takes the whole scene; text is plain, scrollable DOM
 *
 * The paragraphs fade in one after another, but they are all in the DOM from
 * the first frame, and the delay is capped, so nothing is ever held back.
 */
export function Letter({ letter, initial, reducedMotion }: Props) {
  const [stage, setStage] = useState<Stage>("sealed");
  const timer = useRef<number | undefined>(undefined);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (stage === "reading") sheetRef.current?.focus({ preventScroll: true });
  }, [stage]);

  const open = () => {
    if (stage !== "sealed") return;
    if (reducedMotion) {
      setStage("reading");
      return;
    }
    setStage("opening");
    timer.current = window.setTimeout(() => setStage("reading"), 1800);
  };

  const paragraphs = letter.paragraphs.filter((p) => p.trim() !== "");
  const anyPlaceholder = paragraphs.some(isPlaceholder) || isPlaceholder(letter.signature);

  if (stage === "reading") {
    return (
      <div className="sheet" ref={sheetRef} tabIndex={-1} aria-label="Your letter">
        <article className="sheet__paper">
          {anyPlaceholder && (
            <p className="sheet__flag">
              Placeholder letter. Write yours in <code>src/content/personalContent.ts</code>.
            </p>
          )}
          <p className="sheet__salutation">{letter.salutation}</p>
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className="sheet__p"
              style={{ animationDelay: `${300 + Math.min(i * 650, 4500)}ms` }}
            >
              {cleanText(p)}
            </p>
          ))}
          <p
            className="sheet__signoff"
            style={{ animationDelay: `${300 + Math.min(paragraphs.length * 650, 4500)}ms` }}
          >
            {cleanText(letter.signoff)}
          </p>
          <p
            className="sheet__signature"
            style={{ animationDelay: `${700 + Math.min(paragraphs.length * 650, 4500)}ms` }}
          >
            {cleanText(letter.signature)}
          </p>
        </article>
      </div>
    );
  }

  return (
    <div className="env-stage">
      <button
        type="button"
        className={`env ${stage === "opening" ? "is-open" : ""}`}
        onClick={open}
        disabled={stage === "opening"}
        aria-label="Open the letter"
      >
        <span className="env__back" />
        <span className="env__paper" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="env__pocket" />
        <span className="env__flap" />
        <span className="env__seal" aria-hidden="true">
          {initial}
        </span>
      </button>
    </div>
  );
}
