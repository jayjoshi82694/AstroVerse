import { BookOpen, Check, GraduationCap, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import SiteNav from "../components/SiteNav";
import StudyModule from "../components/StudyModule";
import { useAuth } from "../context/AuthContext";
import { glossary, studyTopics } from "../data/academy";
import { completeLearningModule, getLearningProgress } from "../lib/userData";

export default function Academy() {
  const { user } = useAuth();
  const [simple, setSimple] = useState(false);
  const [query, setQuery] = useState("");
  const [completed, setCompleted] = useState<string[]>(() => JSON.parse(localStorage.getItem("astro-academy-progress") || "[]"));
  const [syncMessage, setSyncMessage] = useState("");
  const filteredGlossary = useMemo(() => glossary.filter(([term, definition]) => `${term} ${definition}`.toLowerCase().includes(query.toLowerCase())), [query]);
  useEffect(() => {
    if (!user) return;
    getLearningProgress(user.id).then(setCompleted).catch(() => setSyncMessage("Cloud sync needs the supplied Supabase migration."));
  }, [user]);
  const complete = async (slug: string) => {
    const next = completed.includes(slug) ? completed : [...completed, slug];
    setCompleted(next);
    if (user) {
      try {
        await completeLearningModule(user.id, slug);
        setSyncMessage("Progress synced to your account.");
      } catch {
        setSyncMessage("Progress could not be synced.");
      }
    } else {
      localStorage.setItem("astro-academy-progress", JSON.stringify(next));
    }
  };
  const progress = Math.round((completed.length / studyTopics.length) * 100);
  return (
    <main className="academy-page">
      <SiteNav />
      <section className="academy-hero">
        <div>
          <span className="eyebrow"><span />ASTROVERSE LEARNING CENTRE</span>
          <h1>Space<br /><em>Academy.</em></h1>
          <p>Verified fundamentals, concise revision notes, formulas, examples and knowledge checks for school and early college astronomy.</p>
          <label className="simple-toggle"><input type="checkbox" checked={simple} onChange={(event) => setSimple(event.target.checked)} /><span /><div><strong>Simple-language mode</strong><small>Show beginner-friendly summaries first</small></div></label>
        </div>
        <div className="academy-visual"><GraduationCap /><span>{progress}%</span><small>COURSE PROGRESS</small></div>
      </section>
      <section className="academy-dashboard">
        <div><strong>{completed.length}</strong><span>TOPICS COMPLETE</span></div><div><strong>{studyTopics.length}</strong><span>CORE MODULES</span></div><div><strong>{studyTopics.length - completed.length}</strong><span>TO REVISE</span></div>
        <aside><div><span style={{ width: `${progress}%` }} /></div><small>{syncMessage || (user ? "Your progress is securely synced to your account." : "Your progress is stored on this device. Sign in to sync it.")}</small></aside>
      </section>
      <section className="module-list">
        <div className="detail-heading"><span>01</span><div><small>LEARN ASTRONOMY</small><h2>Build knowledge one orbit at a time.</h2></div></div>
        {studyTopics.map((topic) => <StudyModule key={topic.slug} topic={topic} simple={simple} complete={completed.includes(topic.slug)} onComplete={() => complete(topic.slug)} />)}
      </section>
      <section className="glossary-section">
        <div className="detail-heading"><span>02</span><div><small>SEARCHABLE GLOSSARY</small><h2>Decode the language of space.</h2></div></div>
        <label className="search-box"><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search terms and definitions..." /></label>
        <div className="glossary-grid">{filteredGlossary.map(([term, definition]) => <article key={term}><BookOpen /><div><strong>{term}</strong><p>{definition}</p></div></article>)}</div>
        {!filteredGlossary.length && <p className="empty-state">No glossary terms match that search.</p>}
      </section>
      <section className="academy-source"><Check /><p>Lessons align with standard introductory astronomy references from NASA, ESA and OpenStax Astronomy. This is educational revision material, not an official examination board resource.</p></section>
    </main>
  );
}
