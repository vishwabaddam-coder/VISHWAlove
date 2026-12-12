import { cleanText, isPlaceholder } from "../utils";

interface Props {
  idle: string;
  label?: string;
  message?: string;
  /** Changes when a new message is chosen, so the entrance animation replays. */
  messageKey?: string;
}

/**
 * The message strip used by the constellation and the garden.
 * The text is always real DOM text, so screen readers get it (aria-live).
 */
export function Note({ idle, label, message, messageKey }: Props) {
  const placeholder = message ? isPlaceholder(message) : false;
  return (
    <div className="note" aria-live="polite">
      {message ? (
        <div key={messageKey}>
          <p className="note__label">
            {label}
            {placeholder && <span className="tag">placeholder</span>}
          </p>
          <p className="note__text">{cleanText(message)}</p>
        </div>
      ) : (
        <p className="note__text note__text--idle">{idle}</p>
      )}
    </div>
  );
}
