import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Track } from "../content/types";

/**
 * One shared <audio> element for the whole story, so the audio keeps playing
 * as chapters change. It only starts in response to a user gesture.
 *
 *  loading  - checking that the file exists
 *  ready    - file found, not playing
 *  playing  - audible
 *  missing  - file not found / not decodable (the UI says so honestly)
 *  blocked  - the browser refused to start playback
 */
export type SoundStatus = "loading" | "ready" | "playing" | "missing" | "blocked";

interface SoundtrackApi {
  status: SoundStatus;
  playing: boolean;
  /** True once the visitor has pressed play at least once. */
  started: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  play: () => void;
  toggle: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  setVolume: (value: number) => void;
}

const Ctx = createContext<SoundtrackApi | null>(null);

export function SoundtrackProvider({
  track,
  children,
}: {
  track: Track;
  children: ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<SoundStatus>("loading");
  const [started, setStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.volume = 0.8;
    audioRef.current = audio;

    const onMeta = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      setStatus((s) => (s === "loading" || s === "missing" ? "ready" : s));
    };
    const onError = () => setStatus("missing");
    const onTime = () => setCurrentTime(audio.currentTime);
    const onPlay = () => {
      setStatus("playing");
      setStarted(true);
    };
    const onPause = () => setStatus((s) => (s === "playing" ? "ready" : s));
    const onEnded = () => {
      audio.currentTime = 0;
      setCurrentTime(0);
      setStatus("ready");
    };

    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("error", onError);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.src = track.src;

    return () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audioRef.current = null;
    };
  }, [track.src]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio.play().catch(() => {
      // A missing file already reports through the error event; anything else
      // (autoplay policy, interrupted load) is reported as "blocked".
      setStatus((s) => (s === "missing" ? s : "blocked"));
    });
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else audio.pause();
  }, [play]);

  const pause = useCallback(() => audioRef.current?.pause(), []);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    audio.currentTime = Math.max(0, seconds);
    setCurrentTime(audio.currentTime);
  }, []);

  const setVolume = useCallback((value: number) => {
    const v = Math.min(1, Math.max(0, value));
    if (audioRef.current) audioRef.current.volume = v;
    setVolumeState(v);
  }, []);

  const api = useMemo<SoundtrackApi>(
    () => ({
      status,
      playing: status === "playing",
      started,
      currentTime,
      duration,
      volume,
      play,
      toggle,
      pause,
      seek,
      setVolume,
    }),
    [status, started, currentTime, duration, volume, play, toggle, pause, seek, setVolume],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useSoundtrack(): SoundtrackApi {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSoundtrack must be used inside <SoundtrackProvider>");
  return ctx;
}
