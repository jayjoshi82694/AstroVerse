import { ArrowLeftRight } from "lucide-react";
import { useMemo, useState } from "react";
import { planets } from "../data/space";
import { PlanetStage } from "./Space3D";

export default function PlanetComparison({ initialPrimary = "earth" }: { initialPrimary?: string }) {
  const initialIndex = Math.max(0, planets.findIndex((planet) => planet.slug === initialPrimary));
  const [leftIndex, setLeftIndex] = useState(initialIndex);
  const [rightIndex, setRightIndex] = useState(initialIndex === 2 ? 4 : 2);
  const left = planets[leftIndex];
  const right = planets[rightIndex];
  const diameterRatio = useMemo(() => left.diameterKm / right.diameterKm, [left, right]);
  const rows = [
    ["Mean diameter", left.diameter, right.diameter],
    ["Mass", left.mass, right.mass],
    ["Gravity", `${left.gravity} · ${left.gravityEarths.toFixed(2)}× Earth`, `${right.gravity} · ${right.gravityEarths.toFixed(2)}× Earth`],
    ["Temperature", left.temperature, right.temperature],
    ["Day length", left.day, right.day],
    ["Year length", left.year, right.year],
    ["Distance from Sun", left.distanceLabel, right.distanceLabel],
    ["Known moons", String(left.moons), String(right.moons)],
    ["Atmosphere", left.atmosphere, right.atmosphere],
    ["Composition", left.composition, right.composition],
  ];
  return (
    <div className="comparison-tool">
      <div className="comparison-selectors">
        <select value={leftIndex} onChange={(event) => setLeftIndex(Number(event.target.value))}>{planets.map((planet, index) => <option value={index} key={planet.name}>{planet.name}</option>)}</select>
        <button onClick={() => { setLeftIndex(rightIndex); setRightIndex(leftIndex); }} aria-label="Switch planets"><ArrowLeftRight /></button>
        <select value={rightIndex} onChange={(event) => setRightIndex(Number(event.target.value))}>{planets.map((planet, index) => <option value={index} key={planet.name}>{planet.name}</option>)}</select>
      </div>
      <div className="comparison-worlds">
        <div><div className="mini-planet"><PlanetStage planet={left} /></div><h2>{left.name}</h2></div>
        <div className="scale-visual" aria-label="Relative diameter comparison">
          <span style={{ width: `${Math.max(28, left.diameterKm / Math.max(left.diameterKm, right.diameterKm) * 130)}px`, height: `${Math.max(28, left.diameterKm / Math.max(left.diameterKm, right.diameterKm) * 130)}px`, background: left.color }} />
          <span style={{ width: `${Math.max(28, right.diameterKm / Math.max(left.diameterKm, right.diameterKm) * 130)}px`, height: `${Math.max(28, right.diameterKm / Math.max(left.diameterKm, right.diameterKm) * 130)}px`, background: right.color }} />
        </div>
        <div><div className="mini-planet"><PlanetStage planet={right} /></div><h2>{right.name}</h2></div>
      </div>
      <p className="ratio-callout">{left.name} has approximately <strong>{diameterRatio.toFixed(2)}×</strong> the mean diameter of {right.name}.</p>
      <div className="comparison-table">{rows.map(([label, first, second]) => <div key={label}><span>{label}</span><strong>{first}</strong><strong>{second}</strong></div>)}</div>
      <p className="viz-note">The circular size indicator uses relative mean diameters. The interactive 3D models use visibility-optimized display scales and are not shown at true relative scale.</p>
    </div>
  );
}
