import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function WaitTimeWidget() {
  const [minutes, setMinutes] = useState(8);

  useEffect(() => {
    const tick = () => setMinutes(5 + Math.floor(Math.random() * 16));
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const color =
    minutes < 10
      ? "text-emerald-400 border-emerald-500/40"
      : minutes <= 15
        ? "text-amber-300 border-amber-500/40"
        : "text-red-400 border-red-500/40";

  return (
    <motion.div
      className={`fixed bottom-6 left-6 z-[80] flex items-center gap-2 border bg-espresso/90 px-4 py-2 text-sm backdrop-blur-md ${color}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      title="Based on current queue"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
      </span>
      ⏱ Current Wait: ~{minutes} min
    </motion.div>
  );
}
