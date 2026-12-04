import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Bookmark, BookOpen, Check, ChevronLeft, ChevronRight, List, LogIn, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import SiteNav from "../components/SiteNav";
import { useAuth } from "../context/AuthContext";
import { spaceBookChapters } from "../data/spaceBook";
import { getBookBookmarks, getBookProgress, saveBookProgress, toggleBookBookmark } from "../lib/userData";

export default function SpaceBook() {
  const { user } = useAuth();
  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<Set<number>>(new Set());
  const [notice, setNotice] = useState("");
  const chapter = spaceBookChapters[index];
  const progress = Math.round(((index + 1) / spaceBookChapters.length) * 100);

  useEffect(() => {
    if (!user) return;
    Promise.all([getBookProgress(user.id), getBookBookmarks(user.id)])
      .then(([saved, marks]) => {
        if (saved) {
          const savedIndex = spaceBookChapters.findIndex((item) => item.slug === saved.chapter_slug);
          if (savedIndex >= 0) setIndex(savedIndex);
        }
        setBookmarks(new Set(marks.map((mark) => mark.page_index)));
      })
      .catch(() => setNotice("Run the supplied Supabase migration to enable cloud progress."));
  }, [user]);

  useEffect(() => {
    if (!user || !opened) return;
    const timer = window.setTimeout(() => {
      saveBookProgress(user.id, {
        chapter_slug: chapter.slug,
        page_index: index,
        completion_percent: progress,
      }).catch(() => setNotice("Reading progress could not be synced."));
    }, 450);
    return () => window.clearTimeout(timer);
  }, [user, opened, chapter.slug, index, progress]);

  const go = (next: number) => {
    if (next < 0 || next >= spaceBookChapters.length) return;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };

  const bookmarked = bookmarks.has(index);
  const toggleBookmark = async () => {
    if (!user) return setNotice("Sign in to save bookmarks and reading progress.");
    const next = new Set(bookmarks);
    bookmarked ? next.delete(index) : next.add(index);
    setBookmarks(next);
    try {
      await toggleBookBookmark(user.id, chapter.slug, index, !bookmarked);
      setNotice(bookmarked ? "Bookmark removed." : "Chapter saved to your library.");
    } catch {
      setBookmarks(bookmarks);
      setNotice("Bookmark could not be synced.");
    }
  };

  const nearby = useMemo(() => spaceBookChapters.slice(Math.max(0, index - 1), index + 2), [index]);

  return (
    <main className="book-page">
      <SiteNav />
      <div className="book-stars" />
      {!opened ? (
        <section className="book-landing">
          <motion.div className="book-landing-copy" initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }}>
            <span className="eyebrow"><span />THE ASTROVERSE LIBRARY · VOLUME I</span>
            <h1>A field guide to the <em>cosmos.</em></h1>
            <p>Seventeen illustrated chapters. From our neighbouring worlds to the edge of the observable universe.</p>
            <button className="primary-btn" onClick={() => setOpened(true)}><BookOpen /> Open the Space Book <ArrowRight /></button>
            {user ? <small><Check /> Cloud progress enabled</small> : <Link to="/login"><LogIn /> Sign in to save your place</Link>}
          </motion.div>
          <motion.button className="space-book-cover" onClick={() => setOpened(true)} initial={{ rotateY: -18, y: 25, opacity: 0 }} animate={{ rotateY: -12, y: [0, -8, 0], opacity: 1 }} transition={{ opacity: { duration: 0.8 }, y: { duration: 5, repeat: Infinity } }}>
            <img src="/images/astroverse-book-cover.jpg" alt="A spiral galaxy above Earth" />
            <div><small>ASTROVERSE</small><h2>THE<br />SPACE<br />BOOK</h2><span>AN ILLUSTRATED GUIDE TO THE COSMOS</span></div>
            <i />
          </motion.button>
        </section>
      ) : (
        <section className="reader-shell">
          <header className="reader-toolbar">
            <button onClick={() => setOpened(false)}><ArrowLeft /> Library cover</button>
            <div><span>{progress}% READ</span><i><b style={{ width: `${progress}%` }} /></i></div>
            <div>
              <button onClick={() => setChaptersOpen(true)}><List /> Chapters</button>
              <button className={bookmarked ? "active" : ""} onClick={toggleBookmark}><Bookmark fill={bookmarked ? "currentColor" : "none"} /> {bookmarked ? "Saved" : "Bookmark"}</button>
            </div>
          </header>
          <div className="book-stage">
            <button className="reader-arrow" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous chapter"><ChevronLeft /></button>
            <div className="open-book">
              <div className="book-spine" />
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div className="book-spread" key={chapter.slug} custom={direction} initial={{ opacity: 0, rotateY: direction * 38, transformOrigin: direction > 0 ? "left center" : "right center" }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: direction * -38 }} transition={{ duration: 0.48, ease: [0.22, 0.61, 0.36, 1] }}>
                  <article className="book-sheet book-copy">
                    <div className="page-top"><span>{chapter.number}</span><small>ASTROVERSE FIELD GUIDE</small></div>
                    <span className="book-kicker">{chapter.subtitle}</span>
                    <h1>{chapter.title}</h1>
                    {chapter.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    <aside><strong>REMEMBER THIS</strong>{chapter.fact}</aside>
                    <footer>{index + 1}</footer>
                  </article>
                  <article className="book-sheet book-visual">
                    <div className={`chapter-illustration ${chapter.visual}`} style={{ "--chapter": chapter.color } as React.CSSProperties}>
                      <div className="visual-orbit" /><div className="visual-core" /><div className="visual-moon" />
                    </div>
                    <div className="visual-caption"><small>CHAPTER {chapter.number} · KEY SCALE</small><strong>{chapter.stat}</strong><p>Illustration is educational and not to scale.</p></div>
                    <footer>{index + 2}</footer>
                  </article>
                </motion.div>
              </AnimatePresence>
            </div>
            <button className="reader-arrow" onClick={() => go(index + 1)} disabled={index === spaceBookChapters.length - 1} aria-label="Next chapter"><ChevronRight /></button>
          </div>
          <nav className="reader-pagination">
            <button onClick={() => go(index - 1)} disabled={index === 0}><ChevronLeft /> Previous</button>
            <div>{nearby.map((item) => <button key={item.slug} className={item.slug === chapter.slug ? "active" : ""} onClick={() => go(spaceBookChapters.indexOf(item))}>{item.number}</button>)}</div>
            <button onClick={() => go(index + 1)} disabled={index === spaceBookChapters.length - 1}>Next <ChevronRight /></button>
          </nav>
        </section>
      )}
      <AnimatePresence>
        {chaptersOpen && <motion.aside className="chapter-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}><header><div><small>CONTENTS</small><h2>Seventeen chapters</h2></div><button onClick={() => setChaptersOpen(false)}><X /></button></header><div>{spaceBookChapters.map((item, itemIndex) => <button key={item.slug} className={itemIndex === index ? "active" : ""} onClick={() => { go(itemIndex); setChaptersOpen(false); }}><span>{item.number}</span><div><strong>{item.title}</strong><small>{item.subtitle}</small></div>{bookmarks.has(itemIndex) && <Bookmark fill="currentColor" />}</button>)}</div></motion.aside>}
      </AnimatePresence>
      <AnimatePresence>{notice && <motion.button className="book-notice" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} onClick={() => setNotice("")}>{notice}<X /></motion.button>}</AnimatePresence>
    </main>
  );
}
