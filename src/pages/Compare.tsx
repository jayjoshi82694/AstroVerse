import PlanetComparison from "../components/PlanetComparison";
import SiteNav from "../components/SiteNav";

export default function Compare() {
  const primary = new URLSearchParams(window.location.search).get("primary") || "earth";
  return (
    <main className="utility-page">
      <SiteNav />
      <section className="utility-hero">
        <span className="eyebrow"><span />PLANET LABORATORY</span>
        <h1>Compare worlds,<br /><em>not assumptions.</em></h1>
        <p>Select any two planets. Ratios and size indicators are calculated from the shared scientific dataset.</p>
      </section>
      <section className="utility-content"><PlanetComparison initialPrimary={primary} /></section>
    </main>
  );
}
