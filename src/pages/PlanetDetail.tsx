import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, GraduationCap, Printer, Scale, Sparkles } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";
import { InternalStructure, PlanetGallery, PlanetStats, RevisionQuestions } from "../components/PlanetEducation";
import { PlanetStage } from "../components/Space3D";
import SiteNav from "../components/SiteNav";
import { planetBySlug, planets } from "../data/space";

export default function PlanetDetail() {
  const { slug = "" } = useParams();
  const planet = planetBySlug[slug];
  if (!planet) return <Navigate to="/" replace />;
  const index = planets.indexOf(planet);
  const related = [planets[(index + 7) % planets.length], planets[(index + 1) % planets.length]];
  return (
    <main className="detail-page">
      <SiteNav backLabel="Solar System" />
      <section className="detail-hero">
        <div className="detail-planet"><PlanetStage planet={planet} /></div>
        <div className="detail-hero-copy">
          <span className="eyebrow"><span />PLANET {String(index + 1).padStart(2, "0")} · {planet.classification.toUpperCase()}</span>
          <h1>{planet.name}</h1>
          <p>{planet.introduction}</p>
          <div className="detail-actions">
            <Link className="primary-btn" to={`/compare?primary=${planet.slug}`}><Scale /> Compare with Earth</Link>
            <button className="secondary-btn" onClick={() => window.print()}><Printer /> Print study notes</button>
          </div>
        </div>
        <img className="planet-photo" src={planet.image} alt={`${planet.name}, ${planet.imageCredit}`} />
        <small className="photo-credit">{planet.imageCredit}</small>
      </section>

      <section className="detail-section overview-section">
        <div><span className="eyebrow"><span />WHY IT MATTERS</span><h2>A world worth understanding.</h2><p>{planet.interest}</p></div>
        <div className="remember-box"><Sparkles /><div><strong>What you should remember</strong><p>{planet.fact} {planet.name} is a {planet.classification.toLowerCase()} with a {planet.day} rotation period and {planet.moons} known moon{planet.moons === 1 ? "" : "s"}.</p></div></div>
      </section>

      <section className="detail-section">
        <div className="detail-heading"><span>01</span><div><small>SCIENTIFIC PROFILE</small><h2>Measured and inferred properties</h2><p>Representative reference values from NASA planetary fact sheets and established astronomical catalogs. Atmospheric temperatures for giant planets refer to a pressure level because they have no solid surface.</p></div></div>
        <PlanetStats planet={planet} />
      </section>

      <section className="detail-section">
        <div className="detail-heading"><span>02</span><div><small>INTERNAL STRUCTURE</small><h2>Inside {planet.name}</h2></div></div>
        <InternalStructure planet={planet} />
      </section>

      <section className="detail-section fact-section">
        <div className="detail-heading"><span>03</span><div><small>DISCOVERIES</small><h2>Eight facts to take into orbit</h2></div></div>
        <div className="fact-grid">{planet.facts.map((fact, factIndex) => <article key={fact}><span>{String(factIndex + 1).padStart(2, "0")}</span><p>{fact}</p></article>)}</div>
      </section>

      <section className="detail-section">
        <div className="detail-heading"><span>04</span><div><small>REAL MISSION IMAGERY</small><h2>Seen by spacecraft and observatories</h2><p>Results are requested from NASA’s public Image and Video Library for this planet. Captions and source pages are preserved.</p></div></div>
        <PlanetGallery planet={planet} />
      </section>

      <section className="detail-section study-notes">
        <div className="detail-heading"><span>05</span><div><small>STUDENT REVISION</small><h2>Test your understanding</h2></div></div>
        <div className="study-grid">
          <div><h3>Important exam facts</h3><ul><li>Classification: {planet.classification}.</li><li>Mean diameter: {planet.diameter}.</li><li>Orbital period: {planet.year}.</li><li>Rotation: {planet.rotation}</li><li>Known moons: {planet.moons} in this 2025 dataset snapshot.</li></ul></div>
          <div><h3>Five quick questions</h3><RevisionQuestions planet={planet} /></div>
        </div>
        <div className="study-actions"><Link className="primary-btn" to="/academy"><GraduationCap /> Back to Space Academy</Link><Link className="secondary-btn" to="/#quiz"><BookOpen /> Test your knowledge</Link></div>
      </section>

      <section className="detail-section related-section">
        <div className="detail-heading"><span>06</span><div><small>CONTINUE EXPLORING</small><h2>Related worlds</h2></div></div>
        <div>{related.map((item) => <Link to={`/planet/${item.slug}`} key={item.slug}><i style={{ background: item.color }} /><span><small>{item.classification}</small><strong>{item.name}</strong></span><ArrowRight /></Link>)}</div>
        <a className="source-note" href="https://science.nasa.gov/solar-system/planets/" target="_blank" rel="noreferrer">Reference hub: NASA Solar System Exploration <ExternalLink /></a>
      </section>
    </main>
  );
}
