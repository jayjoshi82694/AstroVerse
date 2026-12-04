import type { PlanetData } from "../data/space";

const J2000 = Date.UTC(2000, 0, 1, 12);
const DAY_MS = 86_400_000;

export type OrbitalPosition = { x: number; y: number; z: number; phase: number };

export function getOrbitalPosition(planet: PlanetData, date: Date, animationDays = 0): OrbitalPosition {
  const days = (date.getTime() - J2000) / DAY_MS + animationDays;
  const phase = ((planet.longitudeJ2000 + (days / planet.orbitalDays) * 360) % 360) * (Math.PI / 180);
  const inclination = planet.inclination * (Math.PI / 180);
  const node = planet.ascendingNode * (Math.PI / 180);
  const orbitalX = Math.cos(phase) * planet.distance;
  const orbitalZ = Math.sin(phase) * planet.distance;
  const x = orbitalX * Math.cos(node) - orbitalZ * Math.cos(inclination) * Math.sin(node);
  const z = orbitalX * Math.sin(node) + orbitalZ * Math.cos(inclination) * Math.cos(node);
  const y = orbitalZ * Math.sin(inclination);
  return { x, y, z, phase };
}

export function toDateInputValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

export const ephemerisNote = "Current-date heliocentric positions are calculated locally from simplified J2000 mean orbital elements. They are educational approximations, not live spacecraft telemetry or precision JPL Horizons output.";
