import { useCallback, useEffect, useRef, useState } from "react";
import { ProgressIndicator } from "./components/ProgressIndicator/ProgressIndicator";
import { SceneHost } from "./components/SceneTransition/SceneHost";
import { StarField } from "./components/StarField/StarField";
import { Pause, Play } from "./components/Icons";
import { content } from "./content/personalContent";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { SoundtrackProvider, useSoundtrack } from "./hooks/useSoundtrack";
import { Beginning } from "./scenes/Beginning/Beginning";
import { Eternally } from "./scenes/Eternally/Eternally";
import { Garden } from "./scenes/Garden/Garden";
import { LetterScene } from "./scenes/Letter/LetterScene";
import { Memories } from "./scenes/Memories/Memories";
import { Soundtrack } from "./scenes/Soundtrack/Soundtrack";
import { Universe } from "./scenes/Universe/Universe";
import type { SceneProps } from "./scenes/types";

const TITLES = [
  "The Beginning",
  content.chapters.universe.title,
  content.chapters.garden.title,
  content.chapters.soundtrack.title,
  content.chapters.letter.title,
  content.chapters.memories.title,
  content.chapters.finale.title,
];

const LEAVE_MS = 650;

/** Small control that appears once the song has been started, so she can always pause it. */
function SoundToggle() {
  const sound = useSoundtrack();
  if (!sound.started || sound.status === "missing") return null;
  return (
    <button
      type="button"
      className="sound-toggle"
      onClick={sound.toggle}
      aria-label={sound.playing ? "Pause music" : "Play music"}
    >
      {sound.playing ? <Pause /> : <Play />}
    </button>
  );
}

function EarphonesWelcome({ onStart }: { onStart: () => void }) {
  const sound = useSoundtrack();

  const start = () => {
    sound.play();
    onStart();
  };

  return (
    <section className="earphones-welcome" aria-labelledby="welcome-title">
      <p className="eyebrow">A little note before we begin</p>
      <h1 id="welcome-title" className="earphones-welcome__title">
        Put on your earphones, ma.
      </h1>
      <p className="earphones-welcome__copy">
        There is a little message waiting for you. Get comfortable, then start whenever you are ready.
      </p>
      <button type="button" className="btn" onClick={start}>
        I&apos;m ready
      </button>
    </section>
  );
}

export default function App() {
  const reduced = useReducedMotion();
  const [welcomeComplete, setWelcomeComplete] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [everMoved, setEverMoved] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = useCallback(
    (to: number) => {
      if (leaving || to === chapter || to < 0 || to >= TITLES.length) return;
      const swap = () => {
        setChapter(to);
        setFurthest((f) => Math.max(f, to));
        setEverMoved(true);
        setLeaving(false);
      };
      if (reduced) {
        swap();
        return;
      }
      setLeaving(true);
      timer.current = window.setTimeout(swap, LEAVE_MS);
    },
    [leaving, chapter, reduced],
  );

  const next = useCallback(() => go(chapter + 1), [go, chapter]);
  const replay = useCallback(() => go(0), [go]);

  const sceneProps: SceneProps = { onNext: next, reducedMotion: reduced };

  const scene = (() => {
    switch (chapter) {
      case 0:
        return <Beginning {...sceneProps} />;
      case 1:
        return <Universe {...sceneProps} />;
      case 2:
        return <Garden {...sceneProps} />;
      case 3:
        return <Soundtrack {...sceneProps} />;
      case 4:
        return <LetterScene {...sceneProps} />;
      case 5:
        return <Memories {...sceneProps} />;
      default:
        return <Eternally {...sceneProps} onReplay={replay} />;
    }
  })();

  // The garden's rose-wine light returns in the finale; warmth in letter and memories.
  const gardenLight = chapter === 2 || chapter === 6;
  const warmLight = chapter === 4 || chapter === 5 || chapter === 3;

  return (
    <SoundtrackProvider track={content.track}>
      <main className="app">
        <StarField reducedMotion={reduced} />
        {!welcomeComplete ? (
          <EarphonesWelcome onStart={() => setWelcomeComplete(true)} />
        ) : (
          <>
            <div className={`mood mood--garden ${gardenLight ? "is-on" : ""}`} aria-hidden="true" />
            <div className={`mood mood--warm ${warmLight ? "is-on" : ""}`} aria-hidden="true" />

            {chapter > 0 && (
              <div className="chrome">
                <ProgressIndicator
                  titles={TITLES}
                  current={chapter}
                  furthest={furthest}
                  onGo={go}
                />
                <SoundToggle />
              </div>
            )}

            <SceneHost key={chapter} leaving={leaving} moveFocus={everMoved}>
              {scene}
            </SceneHost>
          </>
        )}
      </main>
    </SoundtrackProvider>
  );
}
