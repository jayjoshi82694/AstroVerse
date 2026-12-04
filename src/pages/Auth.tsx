import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, EyeOff, KeyRound, LoaderCircle, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

type Mode = "login" | "signup" | "forgot" | "reset";

function modeFromPath(pathname: string): Mode {
  if (pathname.includes("signup")) return "signup";
  if (pathname.includes("forgot")) return "forgot";
  if (pathname.includes("reset")) return "reset";
  return "login";
}

export default function Auth() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const mode = modeFromPath(location.pathname);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user && mode !== "reset") navigate((location.state as { from?: string } | null)?.from || "/dashboard", { replace: true });
  }, [user, mode, navigate, location.state]);

  const validate = () => {
    if (mode !== "reset" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
    if (mode === "forgot") return "";
    if (password.length < 8) return "Password must contain at least 8 characters.";
    if ((mode === "signup" || mode === "reset") && password !== confirm) return "Passwords do not match.";
    return "";
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");
    const invalid = validate();
    if (invalid) return setError(invalid);
    setLoading(true);
    try {
      if (mode === "login") {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
      } else if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/dashboard` },
        });
        if (authError) throw authError;
        setMessage(data.session ? "Account created. Preparing your dashboard…" : "Check your inbox to confirm your AstroVerse account.");
      } else if (mode === "forgot") {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (authError) throw authError;
        setMessage("Password recovery instructions have been sent.");
      } else {
        const { error: authError } = await supabase.auth.updateUser({ password });
        if (authError) throw authError;
        setMessage("Password updated securely. Redirecting to your dashboard…");
        setTimeout(() => navigate("/dashboard"), 900);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The request could not be completed.");
    } finally {
      setLoading(false);
    }
  };

  const copy = {
    login: ["WELCOME BACK, EXPLORER", "Return to your orbit.", "Continue your learning journey across the cosmos."],
    signup: ["BEGIN YOUR MISSION", "Create your AstroVerse.", "Save discoveries, master new worlds, and chart your progress."],
    forgot: ["RECOVERY SEQUENCE", "Find your way back.", "We’ll send a secure recovery link to your mission email."],
    reset: ["SECURE NEW ACCESS", "Set a new password.", "Choose a strong password to protect your AstroVerse mission."],
  }[mode];

  return (
    <main className="auth-page">
      <div className="auth-stars" aria-hidden="true" />
      <motion.div className="auth-galaxy" animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }} />
      <div className="auth-world" aria-hidden="true"><span /></div>
      <Link className="auth-back" to="/"><ArrowLeft /> Return to AstroVerse</Link>
      <section className="auth-intro">
        <motion.div initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <span className="eyebrow"><span />{copy[0]}</span>
          <h1>{copy[1]}</h1>
          <p>{copy[2]}</p>
          <div className="auth-coordinate"><i /> ENCRYPTED CONNECTION · SUPABASE AUTH</div>
        </motion.div>
      </section>
      <motion.section className="auth-panel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <div className="auth-panel-mark"><span className="brand-orbit"><i /></span></div>
        <small>{mode === "signup" ? "NEW EXPLORER" : mode === "login" ? "MISSION ACCESS" : "ACCOUNT RECOVERY"}</small>
        <h2>{mode === "signup" ? "Join the universe" : mode === "login" ? "Sign in" : mode === "forgot" ? "Recover access" : "New password"}</h2>
        <form onSubmit={submit} noValidate>
          {mode !== "reset" && (
            <label className="auth-field">
              <span>Email address</span>
              <div><Mail /><input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="explorer@example.com" /></div>
            </label>
          )}
          {mode !== "forgot" && (
            <label className="auth-field">
              <span>Password</span>
              <div><LockKeyhole /><input autoComplete={mode === "login" ? "current-password" : "new-password"} type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimum 8 characters" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff /> : <Eye />}</button></div>
            </label>
          )}
          {(mode === "signup" || mode === "reset") && (
            <label className="auth-field">
              <span>Confirm password</span>
              <div><KeyRound /><input autoComplete="new-password" type={showPassword ? "text" : "password"} value={confirm} onChange={(event) => setConfirm(event.target.value)} placeholder="Repeat your password" /></div>
            </label>
          )}
          <AnimatePresence mode="wait">
            {(error || message) && <motion.p className={error ? "auth-status error" : "auth-status success"} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{error || message}</motion.p>}
          </AnimatePresence>
          {mode === "login" && <Link className="forgot-link" to="/forgot-password">Forgot password?</Link>}
          <button className="auth-submit" disabled={loading}>{loading ? <LoaderCircle className="spin" /> : <Sparkles />} {loading ? "TRANSMITTING…" : mode === "login" ? "ENTER ASTROVERSE" : mode === "signup" ? "CREATE ACCOUNT" : mode === "forgot" ? "SEND RECOVERY LINK" : "UPDATE PASSWORD"} {!loading && <ArrowRight />}</button>
        </form>
        <p className="auth-switch">
          {mode === "login" ? <>New to AstroVerse? <Link to="/signup">Create an account</Link></> : mode === "signup" ? <>Already an explorer? <Link to="/login">Sign in</Link></> : <>Remembered your password? <Link to="/login">Return to sign in</Link></>}
        </p>
      </motion.section>
    </main>
  );
}
