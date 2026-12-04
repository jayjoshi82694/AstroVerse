import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Expand, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { PlanetData } from "../data/space";

export function PlanetStats({ planet }: { planet: PlanetData }) {
  const stats = [
    ["Mean diameter", planet.diameter],
    ["Mass", planet.mass],
    ["Mean distance from Sun", planet.distanceLabel],
    ["Sidereal rotation", planet.day],
    ["Orbital period", planet.year],
    ["Representative temperature", planet.temperature],
    ["Surface/cloud-top gravity", `${planet.gravity} (${planet.gravityEarths.toFixed(2)}× Earth)`],
    ["Known moons", `${planet.moons} — catalog snapshot, 2025`],
    ["Atmosphere", planet.atmosphere],
    ["Composition", planet.composition],
    ["Rotation direction", planet.rotation],
    ["Escape velocity", planet.escapeVelocity],
  ];
  return <div className="detail-stats">{stats.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>;
}

type NasaImage = { title: string; description?: string; nasaId: string; href: string; image: string };

export function PlanetGallery({ planet }: { planet: PlanetData }) {
  const [images, setImages] = useState<NasaImage[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [active, setActive] = useState<NasaImage | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(`${planet.name} planet mission`)}&media_type=image&page_size=8`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("NASA Images request failed");
        return response.json();
      })
      .then((payload) => {
        const parsed = (payload.collection?.items ?? []).flatMap((item: any) => {
          const data = item.data?.[0];
          const link = item.links?.find((candidate: any) => candidate.render === "image");
          if (!data?.nasa_id || !link?.href) return [];
          return [{ title: data.title, description: data.description, nasaId: data.nasa_id, image: link.href, href: `https://images.nasa.gov/details/${data.nasa_id}` }];
        }).slice(0, 6);
        if (!parsed.length) throw new Error("No matching NASA images");
        setImages(parsed);
        setStatus("ready");
      })
      .catch((error) => { if (error.name !== "AbortError") setStatus("error"); });
    return () => controller.abort();
  }, [planet]);

  if (status === "loading") return <div className="planet-gallery loading-gallery">{Array.from({ length: 4 }, (_, index) => <div key={index} />)}</div>;
  if (status === "error") return <div className="gallery-fallback"><img src={planet.image} alt={planet.name} /><div><strong>NASA Image Library is temporarily unavailable.</strong><p>The main agency image remains available. Try again when your connection returns.</p></div></div>;
  return (
    <>
      <div className="planet-gallery">{images.map((image, index) => <article className={index === 0 ? "wide" : ""} key={image.nasaId}>
        <img src={image.image} alt={image.title} loading="lazy" />
        <div><span>NASA IMAGE LIBRARY</span><strong>{image.title}</strong><a href={image.href} target="_blank" rel="noreferrer">Source <ExternalLink /></a></div>
        <button onClick={() => setActive(image)} aria-label={`Open ${image.title}`}><Expand /></button>
      </article>)}</div>
      <AnimatePresence>{active && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
        <img src={active.image} alt={active.title} /><div><h3>{active.title}</h3><p>NASA Image and Video Library · {active.nasaId}</p></div><button className="icon-btn"><X /></button>
      </motion.div>}</AnimatePresence>
    </>
  );
}

export function InternalStructure({ planet }: { planet: PlanetData }) {
  return (
    <div className="structure-card">
      <div className="cutaway" aria-label={`Conceptual cutaway of ${planet.name}`}>
        {planet.layers.map((layer, index) => <span key={layer.name} style={{ background: layer.color, inset: `${index * 12}%` }} />)}
      </div>
      <div className="layer-list">
        {planet.layers.map((layer) => <article key={layer.name}><i style={{ background: layer.color }} /><div><strong>{layer.name}</strong><p>{layer.detail}</p></div></article>)}
        <small>Conceptual illustration. Deep interior structures are inferred from gravity, magnetic, laboratory and formation models; boundaries are not shown to scale.</small>
      </div>
    </div>
  );
}

export function RevisionQuestions({ planet }: { planet: PlanetData }) {
  const questions = [
    `What type of planet is ${planet.name}?`,
    `How long is one ${planet.name} year?`,
    `What is distinctive about ${planet.name}’s atmosphere or surface?`,
    `How does its gravity compare with Earth?`,
    `Which mission or observation transformed our knowledge of ${planet.name}?`,
  ];
  return <ol className="revision-questions">{questions.map((question) => <li key={question}>{question}</li>)}</ol>;
}
