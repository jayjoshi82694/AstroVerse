import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Compass, Expand, Heart, Menu, Orbit, Pause, Play, RotateCcw, Search, Sparkles, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { exoplanets, missions, planets, type PlanetData } from "../data/space";
import { HeroScene, PlanetStage, SolarSystemScene } from "../components/Space3D";
import { ephemerisNote, toDateInputValue } from "../utils/ephemeris";

const gallery = [
  { title: "A galaxy adrift", credit: "Shot by Cerqueira / Unsplash", src: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=1200&q=82" },
  { title: "The Carina Nebula", credit: "Aron Visuals / Unsplash", src: "https://images.unsplash.com/photo-1677926405168-fa86268b7295?auto=format&fit=crop&w=1200&q=82" },
  { title: "A stellar beacon", credit: "Arnaud Girault / Unsplash", src: "https://images.unsplash.com/photo-1721062621903-d9ceeb5c3ba6?auto=format&fit=crop&w=1200&q=82" },
];

const quiz = [
  { q: "Which planet has the shortest day?", answers: ["Mars", "Jupiter", "Mercury", "Neptune"], correct: 1, why: "Jupiter completes one rotation in just under ten hours." },
  { q: "What powers the Sun?", answers: ["Combustion", "Nuclear fission", "Nuclear fusion", "Gravity alone"], correct: 2, why: "Hydrogen nuclei fuse into helium in the Sun’s core." },
  { q: "Which mission first landed humans on the Moon?", answers: ["Gemini 4", "Apollo 11", "Voyager 1", "Artemis I"], correct: 1, why: "Apollo 11 landed in the Sea of Tranquility in July 1969." },
];

function SectionTitle({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

function Navigation({ onSolar, onSearch }: { onSolar: () => void; onSearch: () => void }) {
  const [open, setOpen] = useState(false);
  const links = [["Home", "#home"], ["Solar System", "#solar"], ["Planets", "#planets"], ["Exoplanets", "#exoplanets"], ["Missions", "#missions"], ["Quiz", "#quiz"]];
  return (
    <header className="nav-shell">
      <a className="brand" href="#home"><span className="brand-orbit"><i /></span>ASTRO<span>VERSE</span></a>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <Link to="/academy" onClick={() => setOpen(false)}>Space Academy</Link>
        <Link to="/space-book" onClick={() => setOpen(false)}>Space Book</Link>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" onClick={onSearch} aria-label="Search planets"><Search size={17} /></button>
        <Link className="icon-btn" to="/login" aria-label="Explorer account"><UserRound size={17} /></Link>
        <button className="launch-btn" onClick={onSolar}><Orbit size={16} /> Launch explorer</button>
        <button className="icon-btn mobile-menu" onClick={() => setOpen(!open)} aria-label="Open menu">{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

function SolarOverlay({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<PlanetData | null>(null);
  const [journey, setJourney] = useState(false);
  const [date, setDate] = useState(() => new Date());
  return (
    <motion.div className="solar-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="solar-canvas"><SolarSystemScene paused={paused} selected={selected} onSelect={setSelected} date={date} /></div>
      <div className="solar-topbar">
        <div><span className="live-dot calculated" /> CURRENT-DATE CALCULATION <small>J2000 approximation · visibility-scaled</small></div>
        <button className="icon-btn" onClick={onClose} aria-label="Close solar system"><X /></button>
      </div>
      <div className="date-control">
        <label>CONFIGURATION DATE<input type="date" value={toDateInputValue(date)} min="1900-01-01" max="2100-12-31" onChange={(event) => setDate(new Date(`${event.target.value}T12:00:00Z`))} /></label>
        <button onClick={() => setDate(new Date())}>Today</button>
        <small>{ephemerisNote}</small>
      </div>
      <div className="planet-dock">
        {planets.map((planet) => <button key={planet.name} className={selected?.name === planet.name ? "active" : ""} onClick={() => setSelected(planet)}><i style={{ background: planet.color }} />{planet.name}</button>)}
      </div>
      <div className="solar-controls">
        <button onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />} {paused ? "Resume" : "Pause"}</button>
        <button onClick={() => setSelected(null)}><RotateCcw /> Reset view</button>
        <button className="journey-trigger" onClick={() => setJourney(true)}><Sparkles /> Cosmic Journey</button>
      </div>
      <AnimatePresence>
        {selected && (
          <motion.aside className="planet-panel" initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 80, opacity: 0 }} key={selected.name}>
            <button className="panel-close" onClick={() => setSelected(null)} aria-label="Return to overview"><X /></button>
            <img className="panel-photo" src={selected.image} alt={`${selected.name}, ${selected.imageCredit}`} />
            <span className="eyebrow"><span />SELECTED WORLD</span>
            <h3>{selected.name}</h3>
            <p>{selected.fact}</p>
            <div className="stat-grid">
              <div><small>DIAMETER</small><strong>{selected.diameter}</strong></div>
              <div><small>ORBIT</small><strong>{selected.year}</strong></div>
              <div><small>GRAVITY</small><strong>{selected.gravity}</strong></div>
              <div><small>MOONS</small><strong>{selected.moons}</strong></div>
            </div>
            <div className="panel-actions">
              <button onClick={() => { onClose(); navigate(`/planet/${selected.slug}`); }}>Explore Planet <ArrowRight /></button>
              <button onClick={() => { onClose(); navigate(`/compare?primary=${selected.slug}`); }}>Compare Planets</button>
              <button onClick={() => setSelected(null)}>Back to Solar System</button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {journey && (
          <motion.div className="journey-card" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="icon-btn close-card" onClick={() => setJourney(false)}><X /></button>
            <span>03 / COSMIC JOURNEY</span>
            <h3>Choose your destination</h3>
            <p>Camera guidance engaged. Select a world and the view will glide across the system.</p>
            <div>{planets.filter((p) => ["Earth", "Mars", "Jupiter", "Saturn"].includes(p.name)).map((p) => <button key={p.name} onClick={() => { setSelected(p); setJourney(false); }}>{p.name}<ArrowRight /></button>)}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function PlanetExplorer() {
  const [index, setIndex] = useState(2);
  const [compare, setCompare] = useState(4);
  const planet = planets[index];
  const other = planets[compare];
  return (
    <section className="planet-section" id="planets">
      <SectionTitle eyebrow="02 / PLANET EXPLORER" title="Eight worlds. Endless wonder." body="Drag to inspect each procedurally textured 3D world, then compare the science behind it." />
      <div className="planet-explorer">
        <button className="carousel-arrow left" onClick={() => setIndex((index + 7) % 8)}><ChevronLeft /></button>
        <div className="planet-stage"><PlanetStage planet={planet} /></div>
        <button className="carousel-arrow right" onClick={() => setIndex((index + 1) % 8)}><ChevronRight /></button>
        <motion.div className="planet-copy" key={planet.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span>{String(index + 1).padStart(2, "0")} — {planet.name.toUpperCase()}</span>
          <h3>{planet.name}</h3>
          <p>{planet.fact}</p>
          <div className="inline-stats"><div><small>DIAMETER</small>{planet.diameter}</div><div><small>DAY LENGTH</small>{planet.day}</div><div><small>MOONS</small>{planet.moons}</div></div>
          <Link className="primary-btn planet-explore-link" to={`/planet/${planet.slug}`}>Explore {planet.name} <ArrowRight /></Link>
        </motion.div>
      </div>
      <div className="planet-tabs">{planets.map((p, i) => <button className={i === index ? "active" : ""} onClick={() => setIndex(i)} key={p.name}><span style={{ background: p.color }} />{p.name}</button>)}</div>
      <div className="compare-card">
        <div><span className="eyebrow"><span />PLANET COMPARISON</span><h3>{planet.name} <i>vs</i> {other.name}</h3></div>
        <select value={compare} onChange={(e) => setCompare(Number(e.target.value))}>{planets.map((p, i) => <option value={i} key={p.name}>{p.name}</option>)}</select>
        {[["Diameter", planet.diameter, other.diameter], ["Mass", planet.mass, other.mass], ["Gravity", planet.gravity, other.gravity], ["Orbital period", planet.year, other.year]].map(([label, a, b]) => <div className="compare-row" key={label}><span>{label}</span><strong>{a}</strong><i /><strong>{b}</strong></div>)}
      </div>
    </section>
  );
}

function ExoplanetSection() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(exoplanets[0]);
  const filtered = exoplanets.filter((p) => `${p.name} ${p.star} ${p.type}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="exo-section" id="exoplanets">
      <SectionTitle eyebrow="03 / WORLDS BEYOND" title="The galaxy is full of planets." body="Explore a maintained local snapshot of landmark confirmed exoplanets. Distances are measured in light-years." />
      <div className="exo-layout">
        <div>
          <label className="search-box"><Search /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search worlds, stars, or types..." /></label>
          <div className="exo-list">{filtered.map((exo) => <button onClick={() => setSelected(exo)} className={selected.name === exo.name ? "active" : ""} key={exo.name}><span className="exo-orb" /><div><strong>{exo.name}</strong><small>{exo.star} · {exo.type}</small></div><b>{exo.distance} ly</b><ArrowRight /></button>)}</div>
        </div>
        <motion.div className="exo-detail" key={selected.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="system-viz"><span className="star-core" /><span className="orbit-path"><i /></span></div>
          <span className="data-label">CONFIRMED EXOPLANET</span><h3>{selected.name}</h3><p>{selected.note}</p>
          <div className="stat-grid"><div><small>HOST STAR</small><strong>{selected.star}</strong></div><div><small>DISTANCE</small><strong>{selected.distance} ly</strong></div><div><small>DISCOVERED</small><strong>{selected.year}</strong></div><div><small>CLASS</small><strong>{selected.type}</strong></div></div>
          <small className="viz-note">Orbital graphic is an artistic visualization, not to scale.</small>
        </motion.div>
      </div>
    </section>
  );
}

function MissionGallery() {
  const [lightbox, setLightbox] = useState<(typeof gallery)[0] | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => JSON.parse(localStorage.getItem("astro-favorites") || "[]"));
  const toggle = (title: string) => { const next = favorites.includes(title) ? favorites.filter((f) => f !== title) : [...favorites, title]; setFavorites(next); localStorage.setItem("astro-favorites", JSON.stringify(next)); };
  return (
    <>
      <section className="gallery-section" id="gallery">
        <SectionTitle eyebrow="04 / COSMIC WONDERS" title="A universe revealed in light." />
        <div className="gallery-grid">{gallery.map((image, i) => <motion.article className={i === 0 ? "gallery-card featured" : "gallery-card"} whileHover={{ y: -8 }} key={image.title}>
          <img src={image.src} alt={image.title} loading="lazy" />
          <div><span>DEEP SPACE</span><h3>{image.title}</h3><small>{image.credit}</small></div>
          <button className="image-open" onClick={() => setLightbox(image)} aria-label={`View ${image.title}`}><Expand /></button>
          <button className={favorites.includes(image.title) ? "favorite active" : "favorite"} onClick={() => toggle(image.title)}><Heart fill={favorites.includes(image.title) ? "currentColor" : "none"} /></button>
        </motion.article>)}</div>
      </section>
      <section className="mission-section" id="missions">
        <SectionTitle eyebrow="05 / HUMAN JOURNEY" title="We learned to leave the ground." body="A concise timeline of missions that changed our understanding of space." />
        <div className="timeline">{missions.map((mission, i) => <motion.article initial={{ opacity: 0, x: i % 2 ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} key={mission.name}><span>{mission.year}</span><i /><div><small>{mission.agency}</small><h3>{mission.name}</h3><p>{mission.text}</p></div></motion.article>)}</div>
      </section>
      <AnimatePresence>{lightbox && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}><img src={lightbox.src} alt={lightbox.title} /><div><h3>{lightbox.title}</h3><p>{lightbox.credit}</p></div><button className="icon-btn"><X /></button></motion.div>}</AnimatePresence>
    </>
  );
}

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const answer = (i: number) => { if (choice !== null) return; setChoice(i); if (i === quiz[current].correct) setScore(score + 1); };
  const next = () => { if (current === quiz.length - 1) setDone(true); else { setCurrent(current + 1); setChoice(null); } };
  const reset = () => { setCurrent(0); setChoice(null); setScore(0); setDone(false); };
  return (
    <section className="quiz-section" id="quiz">
      <SectionTitle eyebrow="06 / KNOWLEDGE CHALLENGE" title="How far does your knowledge travel?" />
      <div className="quiz-card">
        {!done ? <>
          <div className="quiz-top"><span>QUESTION {current + 1} / {quiz.length}</span><div>{quiz.map((_, i) => <i className={i <= current ? "active" : ""} key={i} />)}</div><strong>BEGINNER</strong></div>
          <h3>{quiz[current].q}</h3>
          <div className="answers">{quiz[current].answers.map((a, i) => <button className={choice === null ? "" : i === quiz[current].correct ? "correct" : choice === i ? "wrong" : ""} onClick={() => answer(i)} key={a}><span>{String.fromCharCode(65 + i)}</span>{a}</button>)}</div>
          {choice !== null && <motion.div className="explanation" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><Sparkles /><p>{quiz[current].why}</p><button onClick={next}>Continue <ArrowRight /></button></motion.div>}
        </> : <div className="results"><Sparkles /><span>MISSION COMPLETE</span><h3>{score} / {quiz.length}</h3><p>{score === quiz.length ? "Perfect orbit. Your astronomy knowledge is stellar." : "A strong launch. Every answer is a new discovery."}</p><button className="primary-btn" onClick={reset}><RotateCcw /> Replay challenge</button></div>}
      </div>
    </section>
  );
}

export default function Home() {
  const [solarOpen, setSolarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.18], [0, reduced ? 0 : 180]);
  useEffect(() => { document.body.style.overflow = solarOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [solarOpen]);
  return (
    <main>
      <Navigation onSolar={() => setSolarOpen(true)} onSearch={() => setSearchOpen(true)} />
      <section className="hero" id="home">
        <motion.div className="hero-bg" style={{ y: heroY }}><HeroScene /></motion.div>
        <div className="nebula" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <span className="eyebrow"><span />INITIATING DEEP SPACE SEQUENCE</span>
          <h1>ASTRO<span>VERSE</span></h1>
          <h2>Your gateway to the <em>infinite universe.</em></h2>
          <p>Somewhere beyond the stars, a universe of mysteries is waiting to be explored.</p>
          <div className="hero-actions"><a className="primary-btn" href="#solar"><Compass /> Explore the universe <ArrowRight /></a><button className="text-btn" onClick={() => setSolarOpen(true)}><span><Play /></span> Enter Solar System</button></div>
        </motion.div>
        <div className="hero-coordinates">SOL 01<br />RA 17h 45m 40.04s<br />DEC −29° 00′ 28.1″</div>
        <a className="scroll-cue" href="#solar"><span>SCROLL TO EXPLORE</span><i><ArrowDown /></i></a>
      </section>
      <section className="intro" id="solar">
        <div className="intro-number">13.8<span>B</span></div>
        <div><span className="eyebrow"><span />01 / THE COSMIC PERSPECTIVE</span><h2>We are a way for the cosmos to <em>know itself.</em></h2><p>Across unimaginable distances, matter became stars, worlds, oceans—and eventually, minds capable of looking back.</p><button className="primary-btn" onClick={() => setSolarOpen(true)}><Orbit /> Open 3D Solar System <ArrowRight /></button></div>
        <aside><div><strong>8</strong><span>PLANETS</span></div><div><strong>1.3M</strong><span>EARTHS FIT IN THE SUN</span></div><div><strong>5,900+</strong><span>CONFIRMED EXOPLANETS</span></div></aside>
      </section>
      <PlanetExplorer />
      <ExoplanetSection />
      <MissionGallery />
      <Quiz />
      <footer><a className="brand" href="#home"><span className="brand-orbit"><i /></span>ASTRO<span>VERSE</span></a><p>Built for curious minds. Data is educational; 3D scales and visuals are illustrative.</p><a href="#home">RETURN TO ORBIT <ArrowDown /></a></footer>
      <AnimatePresence>{solarOpen && <SolarOverlay onClose={() => setSolarOpen(false)} />}</AnimatePresence>
      <AnimatePresence>{searchOpen && <motion.div className="search-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><button className="icon-btn" onClick={() => setSearchOpen(false)}><X /></button><span>QUICK NAVIGATION</span><h3>Where do you want to go?</h3><div>{planets.map((p) => <button key={p.name} onClick={() => { setSearchOpen(false); setSolarOpen(true); }}><i style={{ background: p.color }} />{p.name}<small>{p.distanceLabel} from Sun</small><ArrowRight /></button>)}</div></motion.div>}</AnimatePresence>
    </main>
  );
}
