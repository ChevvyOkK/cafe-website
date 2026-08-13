import { motion } from "framer-motion";
import { useOpenStatus } from "../../hooks/useOpenStatus";
import { VIEWPORT_REVEAL } from "../../lib/motion";
import { cn } from "../../lib/utils";

export function OpenStatusBadge() {
  const { isOpen, message } = useOpenStatus();

  return (
    <motion.div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm",
        isOpen
          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.15)]"
          : "border-amber-500/40 bg-amber-500/10 text-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.1)]",
      )}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT_REVEAL}
      role="status"
      aria-live="polite"
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          isOpen
            ? "animate-pulse bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
            : "bg-amber-400",
        )}
        aria-hidden="true"
      />
      {message}
    </motion.div>
  );
}
