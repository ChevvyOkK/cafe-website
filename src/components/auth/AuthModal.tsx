import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { useAuth } from "../../context/AuthContext";
import { useUI } from "../../context/UIContext";
import { burstConfetti } from "../../lib/confetti";
import { shakeKeyframes } from "../../lib/motion";
import { FloatingInput } from "../ui/FloatingInput";
import { Button } from "../ui/Button";

type Tab = "signin" | "register";

function passwordStrength(pw: string): { label: string; color: string; pct: number } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: "Weak", color: "bg-red-500", pct: 25 },
    { label: "Fair", color: "bg-orange-500", pct: 50 },
    { label: "Strong", color: "bg-green-500", pct: 75 },
    { label: "Very Strong", color: "bg-gold", pct: 100 },
  ];
  return map[Math.max(0, score - 1)] ?? map[0];
}

export function AuthModal() {
  const { authModalOpen, closeAuth, showToast } = useUI();
  const { login, register } = useAuth();
  const [tab, setTab] = useState<Tab>("signin");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [forgotMsg, setForgotMsg] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [terms, setTerms] = useState(false);

  const strength = passwordStrength(password);

  const resetForm = () => {
    setError("");
    setForgotMsg(false);
  };

  const onSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const ok = await login(email, password);
    setLoading(false);
    if (ok) {
      closeAuth();
      showToast("Welcome back!", "success");
    } else {
      setError("Invalid email or password");
    }
  };

  const onRegister = async (e: FormEvent) => {
    e.preventDefault();
    if (!terms) {
      setError("Please accept the terms");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    setError("");
    const ok = await register(name, email, password);
    setLoading(false);
    if (ok) {
      burstConfetti();
      closeAuth();
      showToast("Account created! +50 loyalty points", "success");
    } else {
      setError("Email already registered");
    }
  };

  if (!authModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
        <motion.div
          className="absolute inset-0 bg-espresso/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuth}
          aria-hidden="true"
        />
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-title"
          className="relative z-10 w-full max-w-md border border-border glass p-0 shadow-2xl"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <div className="flex border-b border-border">
            {(["signin", "register"] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTab(t);
                  resetForm();
                }}
                className={`flex-1 min-h-[48px] text-xs font-semibold uppercase tracking-wider transition-colors ${
                  tab === t
                    ? "bg-gold-dim text-gold"
                    : "text-muted hover:text-cream"
                }`}
              >
                {t === "signin" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <div className="overflow-hidden p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, x: tab === "signin" ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: tab === "signin" ? 20 : -20 }}
              >
                <h2 id="auth-title" className="sr-only">
                  {tab === "signin" ? "Sign in" : "Register"}
                </h2>

                {tab === "signin" ? (
                  <form onSubmit={onSignIn} className="space-y-4">
                    <FloatingInput
                      label="Email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                    />
                    <div className="relative">
                      <FloatingInput
                        label="Password"
                        type={showPw ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-4 text-xs text-muted"
                        onClick={() => setShowPw(!showPw)}
                      >
                        {showPw ? "Hide" : "Show"}
                      </button>
                    </div>
                    <label className="flex items-center gap-2 text-sm text-muted">
                      <input type="checkbox" className="accent-gold" />
                      Remember me
                    </label>
                    <button
                      type="button"
                      className="text-xs text-gold hover:underline"
                      onClick={() => setForgotMsg(true)}
                    >
                      Forgot password?
                    </button>
                    {forgotMsg && (
                      <p className="text-sm text-muted" role="status">
                        Reset link sent (simulated). Check your inbox.
                      </p>
                    )}
                    {error && (
                      <motion.p
                        animate={shakeKeyframes}
                        className="text-sm text-red-400"
                        role="alert"
                      >
                        {error}
                      </motion.p>
                    )}
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={loading}
                    >
                      {loading ? "Signing in…" : "Sign In"}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={onRegister} className="space-y-4">
                    <FloatingInput
                      label="Full name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                    />
                    <FloatingInput
                      label="Email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                    />
                    <div className="relative">
                      <FloatingInput
                        label="Password"
                        type={showPw ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-4 text-xs text-muted"
                        onClick={() => setShowPw(!showPw)}
                      >
                        {showPw ? "Hide" : "Show"}
                      </button>
                    </div>
                    {password && (
                      <div>
                        <div className="h-1 overflow-hidden rounded bg-charcoal">
                          <div
                            className={`h-full transition-all ${strength.color}`}
                            style={{ width: `${strength.pct}%` }}
                          />
                        </div>
                        <p className="mt-1 text-xs text-muted">{strength.label}</p>
                      </div>
                    )}
                    <FloatingInput
                      label="Confirm password"
                      type="password"
                      required
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                    />
                    <label className="flex items-start gap-2 text-xs text-muted">
                      <input
                        type="checkbox"
                        checked={terms}
                        onChange={(e) => setTerms(e.target.checked)}
                        className="mt-1 accent-gold"
                        required
                      />
                      I agree to Terms & Privacy Policy
                    </label>
                    {error && (
                      <motion.p animate={shakeKeyframes} className="text-sm text-red-400" role="alert">
                        {error}
                      </motion.p>
                    )}
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading ? "Creating…" : "Create Account"}
                    </Button>
                  </form>
                )}

                <div className="my-6 flex items-center gap-3">
                  <span className="h-px flex-1 bg-border" />
                  <span className="text-xs text-muted">Or continue with</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="min-h-[44px] border border-border text-xs text-muted hover:border-gold"
                    onClick={() => showToast("Google sign-in — Coming soon", "info")}
                  >
                    Google
                  </button>
                  <button
                    type="button"
                    className="min-h-[44px] border border-border text-xs text-muted hover:border-gold"
                    onClick={() => showToast("Apple sign-in — Coming soon", "info")}
                  >
                    Apple
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <button
            type="button"
            onClick={closeAuth}
            className="absolute right-4 top-4 text-muted hover:text-gold"
            aria-label="Close"
          >
            ×
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
