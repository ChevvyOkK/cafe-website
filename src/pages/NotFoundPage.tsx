import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-espresso px-6 text-center text-cream">
      <motion.p
        className="font-display text-8xl text-gold"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        404
      </motion.p>
      <h1 className="mt-4 font-display text-3xl">This cup ran empty</h1>
      <p className="mt-3 max-w-sm text-muted">
        The page you&apos;re looking for doesn&apos;t exist — maybe it got swept up with
        the coffee grounds.
      </p>
      <Link to="/" className="mt-8">
        <Button>Back to Brew &amp; Co</Button>
      </Link>
    </div>
  );
}
