import { motion } from "framer-motion";
import { BookOpen, Bookmark, GraduationCap, Library, LogOut, Orbit, Telescope } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import SiteNav from "../components/SiteNav";
import { useAuth } from "../context/AuthContext";
import { getDashboardSummary } from "../lib/userData";

type Summary = Awaited<ReturnType<typeof getDashboardSummary>>;

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    getDashboardSummary(user.id).then(setSummary).catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load mission data."));
  }, [user]);

  const logout = async () => {
    await signOut();
    navigate("/");
  };

  const stats = [
    ["Modules complete", summary?.completedModules ?? "—", GraduationCap],
    ["Quiz average", summary ? `${summary.averageScore}%` : "—", Orbit],
    ["Book bookmarks", summary?.bookmarks ?? "—", Bookmark],
    ["Saved research", summary?.research ?? "—", Telescope],
  ] as const;

  return (
    <main className="dashboard-page">
      <SiteNav />
      <section className="dashboard-hero">
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
          <span className="eyebrow"><span />PERSONAL MISSION CONTROL</span>
          <h1>Welcome back,<br /><em>explorer.</em></h1>
          <p>{user?.email}</p>
        </motion.div>
        <button className="secondary-btn" onClick={logout}><LogOut /> Sign out</button>
      </section>
      <section className="dashboard-content">
        {error && <p className="dashboard-error">{error} Run the supplied Supabase migration if this project is newly connected.</p>}
        <div className="dashboard-stats">
          {stats.map(([label, value, Icon], index) => <motion.article key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}><Icon /><strong>{value}</strong><span>{label}</span></motion.article>)}
        </div>
        <div className="dashboard-cards">
          <Link to="/space-book"><BookOpen /><div><small>RESUME READING</small><h2>Digital Space Book</h2><p>Return to your latest chapter and saved pages.</p></div></Link>
          <Link to="/academy"><Library /><div><small>CONTINUE LEARNING</small><h2>Space Academy</h2><p>Study modules, quizzes, and astronomy terms.</p></div></Link>
        </div>
      </section>
    </main>
  );
}
