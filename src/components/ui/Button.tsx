import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "ghost" | "outline" | "shimmer";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: ButtonVariant;
  asAnchor?: boolean;
  href?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-espresso border border-gold hover:bg-gold-light uppercase tracking-[0.12em] text-xs font-semibold min-h-[44px]",
  ghost:
    "border border-cream/40 text-cream hover:border-cream hover:bg-cream/10 uppercase tracking-[0.12em] text-xs font-medium min-h-[44px]",
  outline:
    "border border-gold text-gold hover:bg-gold hover:text-espresso uppercase tracking-[0.12em] text-xs font-medium min-h-[44px]",
  shimmer:
    "border border-gold text-gold shimmer-hover uppercase tracking-[0.12em] text-xs font-medium min-h-[44px] hover:bg-gold hover:text-espresso",
};

export function Button({
  children,
  className,
  variant = "primary",
  asAnchor,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center px-8 py-3 transition-all duration-300 btn-press focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
    variants[variant],
    className,
  );

  if (asAnchor && href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" className={classes} whileTap={{ scale: 0.97 }} {...props}>
      {children}
    </motion.button>
  );
}
