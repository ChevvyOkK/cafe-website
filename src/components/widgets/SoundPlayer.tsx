import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ambientPlayer } from "../../lib/ambientAudio";

export function SoundPlayer() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [, setTick] = useState(0);

  const togglePlay = () => {
    if (playing) {
      ambientPlayer.stop();
      setPlaying(false);
    } else {
      ambientPlayer.play();
      setPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-[80]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="mb-3 w-64 border border-border bg-charcoal p-4 shadow-xl"
          >
            <p className="text-xs text-muted">Now playing</p>
            <p className="font-display text-cream">{ambientPlayer.getTrackName()}</p>
            <div className="mt-3 flex items-center justify-center gap-3">
              <button type="button" className="text-gold" onClick={() => { ambientPlayer.prev(); setTick((t) => t + 1); }} aria-label="Previous">⏮</button>
              <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-espresso" onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
                {playing ? "⏸" : "▶"}
              </button>
              <button type="button" className="text-gold" onClick={() => { ambientPlayer.next(); setTick((t) => t + 1); }} aria-label="Next">⏭</button>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                setVolume(v);
                ambientPlayer.setVolume(v);
              }}
              className="mt-4 w-full accent-gold"
              aria-label="Volume"
            />
            <div className="mt-3 flex h-8 items-end justify-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className={`w-1 bg-gold ${playing ? "animate-pulse" : "opacity-30"}`}
                  style={{
                    height: playing ? `${12 + (i % 3) * 8}px` : "8px",
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="rounded-full border border-gold bg-espresso/90 px-4 py-2 text-sm text-cream backdrop-blur-md hover:bg-gold hover:text-espresso"
      >
        🎵 Cafe Sounds
      </button>
    </div>
  );
}
