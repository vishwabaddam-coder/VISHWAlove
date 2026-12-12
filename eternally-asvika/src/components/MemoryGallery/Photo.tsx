import { useState } from "react";
import type { Memory } from "../../content/types";

interface Props {
  memory: Memory;
  /** "strip" = lazy thumbnail in the gallery, "full" = the full-screen viewer. */
  mode: "strip" | "full";
}

/**
 * One photograph with honest states:
 *  - loading: a quiet dark frame (the box has a fixed aspect ratio, so nothing jumps)
 *  - loaded: fades in
 *  - missing: a labelled frame that tells the owner which file to add
 */
export function Photo({ memory, mode }: Props) {
  const [state, setState] = useState<"loading" | "loaded" | "missing">("loading");

  if (state === "missing") {
    return (
      <div className={`photo photo--missing photo--${mode}`} role="img" aria-label={memory.alt}>
        <span className="photo__missing-title">Photograph not added yet</span>
        <code>public/{memory.src}</code>
      </div>
    );
  }

  return (
    <img
      className={`photo photo--${mode} ${state === "loaded" ? "is-loaded" : ""}`}
      src={memory.src}
      alt={memory.alt}
      loading={mode === "strip" ? "lazy" : "eager"}
      decoding="async"
      draggable={false}
      onLoad={() => setState("loaded")}
      onError={() => setState("missing")}
    />
  );
}
