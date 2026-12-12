import { useState, type CSSProperties } from "react";
import type { Track } from "../../content/types";
import { useSoundtrack } from "../../hooks/useSoundtrack";
import { cleanText, formatTime, isPlaceholder } from "../../utils";
import { Pause, Play, Volume, VolumeOff } from "../Icons";
import "./MusicPlayer.css";

/**
 * A real player. It drives the one shared <audio> element: nothing here
 * pretends. If the file is missing, it says so instead of showing a dead
 * play button.
 */
export function MusicPlayer({ track, recipient }: { track: Track; recipient: string }) {
  const sound = useSoundtrack();
  const [artFailed, setArtFailed] = useState(false);

  const showArt = Boolean(track.artwork) && !artFailed;
  const missing = sound.status === "missing";
  const blocked = sound.status === "blocked";
  const loading = sound.status === "loading";
  const usable = !missing;

  const title = cleanText(track.title);
  const artist = cleanText(track.artist);
  const placeholder = isPlaceholder(track.title) || isPlaceholder(track.artist);

  return (
    <div className="player">
      <div className={`vinyl ${sound.playing ? "is-spinning" : ""}`} aria-hidden="true">
        <div className="vinyl__label">
          {showArt ? (
            <img
              src={track.artwork}
              alt=""
              decoding="async"
              onError={() => setArtFailed(true)}
            />
          ) : (
            <span className="vinyl__initial">{recipient.charAt(0).toUpperCase()}</span>
          )}
        </div>
        <span className="vinyl__spindle" />
      </div>

      <div className="player__info">
        <p className="player__title">
          {title}
          {placeholder && <span className="tag">placeholder</span>}
        </p>
        <p className="player__artist">{artist}</p>
        {track.note && <p className="player__note">{cleanText(track.note)}</p>}
      </div>

      <div className="player__controls">
        <div className="player__seek">
          <span className="player__time">{formatTime(sound.currentTime)}</span>
          <input
            type="range"
            className="range"
            aria-label="Audio progress"
            min={0}
            max={Math.max(1, Math.floor(sound.duration))}
            step={1}
            value={Math.min(Math.floor(sound.currentTime), Math.max(1, Math.floor(sound.duration)))}
            disabled={!usable || sound.duration === 0}
            onChange={(e) => sound.seek(Number(e.target.value))}
            style={
              {
                "--fill": `${sound.duration ? (sound.currentTime / sound.duration) * 100 : 0}%`,
              } as CSSProperties
            }
          />
          <span className="player__time">{formatTime(sound.duration)}</span>
        </div>

        <div className="player__row">
          <button
            type="button"
            className="player__play"
            onClick={sound.toggle}
            disabled={!usable}
            aria-label={sound.playing ? "Pause" : "Play"}
          >
            {sound.playing ? <Pause /> : <Play />}
          </button>

          <div className="player__volume">
            <button
              type="button"
              className="player__mute"
              aria-label={sound.volume === 0 ? "Unmute" : "Mute"}
              onClick={() => sound.setVolume(sound.volume === 0 ? 0.8 : 0)}
            >
              {sound.volume === 0 ? <VolumeOff /> : <Volume />}
            </button>
            <input
              type="range"
              className="range"
              aria-label="Volume"
              min={0}
              max={100}
              step={1}
              value={Math.round(sound.volume * 100)}
              onChange={(e) => sound.setVolume(Number(e.target.value) / 100)}
              style={{ "--fill": `${sound.volume * 100}%` } as CSSProperties}
            />
          </div>
        </div>

        <p className="player__status" role="status">
          {missing && (
            <>
              The audio file could not be loaded. Add it as <code>public/{track.src}</code>.
            </>
          )}
          {blocked && "Your browser blocked playback. Tap play once more."}
          {loading && "Tuning the record…"}
        </p>
      </div>
    </div>
  );
}
