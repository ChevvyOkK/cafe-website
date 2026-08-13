import { motion } from "framer-motion";

export function CheckmarkSvg() {
  return (
    <svg
      className="mx-auto h-20 w-20"
      viewBox="0 0 52 52"
      aria-hidden="true"
    >
      <motion.circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke="#c9a84c"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4 }}
      />
      <motion.path
        fill="none"
        stroke="#c9a84c"
        strokeWidth="3"
        strokeLinecap="round"
        d="M14 27l8 8 16-18"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      />
    </svg>
  );
}
