export type PlanetData = {
  slug: string;
  name: string;
  classification: string;
  color: string;
  accent: string;
  size: number;
  distance: number;
  speed: number;
  diameterKm: number;
  massEarths: number;
  gravityEarths: number;
  orbitalDays: number;
  semiMajorAu: number;
  inclination: number;
  ascendingNode: number;
  longitudeJ2000: number;
  diameter: string;
  distanceLabel: string;
  year: string;
  temperature: string;
  gravity: string;
  moons: number;
  day: string;
  mass: string;
  fact: string;
  introduction: string;
  interest: string;
  atmosphere: string;
  composition: string;
  rotation: string;
  escapeVelocity: string;
  axialTilt: string;
  image: string;
  imageCredit: string;
  facts: string[];
  layers: { name: string; detail: string; color: string }[];
};

export const planets: PlanetData[] = [
  {
    slug: "mercury", name: "Mercury", classification: "Terrestrial planet", color: "#8f8982", accent: "#d7cfc6", size: 0.32, distance: 3.2, speed: 0.6,
    diameterKm: 4879, massEarths: 0.0553, gravityEarths: 0.378, orbitalDays: 87.969, semiMajorAu: 0.387, inclination: 7.005, ascendingNode: 48.331, longitudeJ2000: 252.251,
    diameter: "4,879 km", distanceLabel: "57.9 million km", year: "87.97 Earth days", temperature: "167°C mean", gravity: "3.70 m/s²", moons: 0, day: "58.65 Earth days", mass: "3.301 × 10²³ kg", fact: "Its cratered surface records more than four billion years of Solar System history.",
    introduction: "Mercury is the smallest planet and the closest world to the Sun.", interest: "Its oversized iron core, water ice in permanently shadowed craters, and unusual 3:2 spin-orbit resonance test ideas about how rocky planets form.",
    atmosphere: "Extremely thin exosphere: oxygen, sodium, hydrogen, helium and potassium.", composition: "Large iron-rich core beneath a silicate mantle and crust.", rotation: "Prograde; three rotations for every two orbits.", escapeVelocity: "4.25 km/s", axialTilt: "0.034°",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Mercury_in_true_color.jpg?width=1400", imageCredit: "NASA/JHUAPL/Carnegie Institution of Washington — MESSENGER",
    facts: ["Mercury completes a year in only 88 Earth days.", "One solar day lasts about 176 Earth days.", "Daytime temperatures can exceed 430°C.", "Night temperatures can fall below −180°C.", "Its core occupies most of the planet’s radius.", "MESSENGER found water ice near the poles.", "Mercury has no moons or rings.", "The Caloris impact basin is about 1,550 km wide."],
    layers: [{ name: "Iron core", detail: "Unusually large, partly molten metallic core inferred from gravity and magnetic data.", color: "#d88b50" }, { name: "Silicate mantle", detail: "A comparatively thin rocky mantle.", color: "#806757" }, { name: "Crust", detail: "A cratered silicate shell roughly tens of kilometres thick.", color: "#b1a79d" }],
  },
  {
    slug: "venus", name: "Venus", classification: "Terrestrial planet", color: "#c6853d", accent: "#ffe09a", size: 0.48, distance: 4.4, speed: 0.45,
    diameterKm: 12104, massEarths: 0.815, gravityEarths: 0.907, orbitalDays: 224.701, semiMajorAu: 0.723, inclination: 3.395, ascendingNode: 76.68, longitudeJ2000: 181.98,
    diameter: "12,104 km", distanceLabel: "108.2 million km", year: "224.70 Earth days", temperature: "464°C mean surface", gravity: "8.87 m/s²", moons: 0, day: "243 Earth days", mass: "4.867 × 10²⁴ kg", fact: "A dense carbon dioxide atmosphere makes Venus the hottest planet.",
    introduction: "Venus is an Earth-sized world hidden beneath a permanent global cloud deck.", interest: "Its runaway greenhouse climate is a natural laboratory for atmospheric physics and planetary habitability.",
    atmosphere: "About 96.5% carbon dioxide and 3.5% nitrogen, with sulfuric-acid clouds.", composition: "Iron core, rocky mantle and basaltic crust; exact interior details remain inferred.", rotation: "Retrograde; the Sun would rise in the west.", escapeVelocity: "10.36 km/s", axialTilt: "177.4°",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Venus-real_color.jpg?width=1400", imageCredit: "NASA/JPL — Mariner 10 processed view",
    facts: ["Venus is hotter on average than Mercury.", "Surface pressure is about 92 times Earth’s.", "A Venus day is longer than its year.", "It rotates opposite most planets.", "Sulfuric-acid clouds circle the planet rapidly.", "Thousands of volcanoes cover its surface.", "Magellan mapped the planet using radar.", "No spacecraft has survived there for more than a few hours."],
    layers: [{ name: "Iron core", detail: "Likely similar in size to Earth’s core, but poorly constrained.", color: "#d57a42" }, { name: "Rocky mantle", detail: "Hot silicate rock that may drive volcanic resurfacing.", color: "#a94d2d" }, { name: "Basaltic crust", detail: "A dry volcanic crust beneath the dense atmosphere.", color: "#d7a25b" }, { name: "Atmosphere", detail: "A massive CO₂ envelope with sulfuric-acid cloud layers.", color: "#f6d37d" }],
  },
  {
    slug: "earth", name: "Earth", classification: "Terrestrial ocean planet", color: "#2879b9", accent: "#73d9ff", size: 0.52, distance: 5.8, speed: 0.36,
    diameterKm: 12742, massEarths: 1, gravityEarths: 1, orbitalDays: 365.256, semiMajorAu: 1, inclination: 0, ascendingNode: 0, longitudeJ2000: 100.464,
    diameter: "12,742 km", distanceLabel: "149.6 million km", year: "365.256 days", temperature: "15°C global mean surface", gravity: "9.81 m/s²", moons: 1, day: "23 h 56 min", mass: "5.972 × 10²⁴ kg", fact: "The only known world with surface oceans and life.",
    introduction: "Earth is a dynamic ocean world with a protective atmosphere and active geology.", interest: "Its coupled oceans, atmosphere, magnetic field and biosphere make it the reference point for understanding habitability.",
    atmosphere: "78% nitrogen, 21% oxygen, with argon, water vapour and trace gases.", composition: "Iron-nickel core, silicate mantle, oceanic and continental crust.", rotation: "Prograde.", escapeVelocity: "11.19 km/s", axialTilt: "23.44°",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/The_Blue_Marble,_AS17-148-22727.png?width=1400", imageCredit: "NASA — Apollo 17",
    facts: ["Liquid water covers about 71% of the surface.", "Earth is the only world known to host life.", "The magnetic field helps deflect the solar wind.", "Plate tectonics continuously reshapes the crust.", "The Moon stabilizes Earth’s axial tilt.", "Oxygen is maintained largely by photosynthetic life.", "Earth is about 4.54 billion years old.", "Its atmosphere moderates temperature and blocks harmful radiation."],
    layers: [{ name: "Inner core", detail: "Solid iron-nickel sphere under immense pressure.", color: "#fff0b3" }, { name: "Outer core", detail: "Liquid iron alloy whose motion generates the magnetic field.", color: "#f29b45" }, { name: "Mantle", detail: "Slowly convecting silicate rock.", color: "#b8462f" }, { name: "Crust", detail: "Thin oceanic and continental rock plates.", color: "#5e9b66" }],
  },
  {
    slug: "mars", name: "Mars", classification: "Terrestrial planet", color: "#a84625", accent: "#ff9269", size: 0.4, distance: 7.2, speed: 0.29,
    diameterKm: 6779, massEarths: 0.107, gravityEarths: 0.379, orbitalDays: 686.98, semiMajorAu: 1.524, inclination: 1.85, ascendingNode: 49.558, longitudeJ2000: 355.453,
    diameter: "6,779 km", distanceLabel: "227.9 million km", year: "686.98 Earth days", temperature: "−63°C global mean", gravity: "3.71 m/s²", moons: 2, day: "24 h 37 min", mass: "6.417 × 10²³ kg", fact: "Iron minerals oxidize in its soil, giving Mars its signature red color.",
    introduction: "Mars is a cold desert world whose rocks preserve evidence of a wetter ancient climate.", interest: "It is the most intensively explored planet beyond Earth and a prime target in the search for past microbial life.",
    atmosphere: "About 95% carbon dioxide, 2.7% nitrogen and 1.6% argon.", composition: "Iron-rich core, silicate mantle and basaltic crust.", rotation: "Prograde.", escapeVelocity: "5.03 km/s", axialTilt: "25.19°",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/OSIRIS_Mars_true_color.jpg?width=1400", imageCredit: "ESA/Rosetta/OSIRIS",
    facts: ["Iron oxides make the surface appear red.", "Olympus Mons is the largest known volcano in the Solar System.", "Valles Marineris stretches about 4,000 km.", "Ancient valleys show that liquid water once flowed.", "Mars has two small moons, Phobos and Deimos.", "Polar caps contain water ice and frozen carbon dioxide.", "Dust storms can cover the entire planet.", "Perseverance is caching samples for possible future return."],
    layers: [{ name: "Metallic core", detail: "A liquid iron alloy core containing substantial sulfur and lighter elements.", color: "#d97b42" }, { name: "Silicate mantle", detail: "A rocky mantle that fed ancient volcanism.", color: "#8d3f2d" }, { name: "Basaltic crust", detail: "A thick, iron-rich crust covered by oxidized dust.", color: "#c8663d" }],
  },
  {
    slug: "jupiter", name: "Jupiter", classification: "Gas giant", color: "#b88a66", accent: "#f3d1ae", size: 1.15, distance: 10, speed: 0.16,
    diameterKm: 139820, massEarths: 317.8, gravityEarths: 2.528, orbitalDays: 4332.59, semiMajorAu: 5.203, inclination: 1.303, ascendingNode: 100.464, longitudeJ2000: 34.404,
    diameter: "139,820 km", distanceLabel: "778.5 million km", year: "11.86 Earth years", temperature: "−110°C at 1-bar level", gravity: "24.79 m/s²", moons: 95, day: "9 h 56 min", mass: "1.898 × 10²⁷ kg", fact: "Its Great Red Spot is a storm larger than Earth that has persisted for centuries.",
    introduction: "Jupiter is the Solar System’s largest planet, a rapidly rotating world of hydrogen and helium.", interest: "Its immense gravity shaped the Solar System, while its storms, magnetic field and ocean-bearing moons form a miniature planetary system.",
    atmosphere: "Mostly molecular hydrogen and helium, with methane, ammonia and water traces.", composition: "Hydrogen-helium envelope, metallic hydrogen layer and a diffuse heavy-element core.", rotation: "Prograde; differential rotation varies by latitude.", escapeVelocity: "59.5 km/s", axialTilt: "3.13°",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Jupiter_and_its_shrunken_Great_Red_Spot.jpg?width=1400", imageCredit: "NASA/ESA — Hubble Space Telescope",
    facts: ["Jupiter is more massive than all other planets combined.", "It has the shortest day of any planet.", "The Great Red Spot is a long-lived anticyclonic storm.", "Its magnetic field is the strongest of any planet.", "Europa likely hides a global subsurface ocean.", "Io is the most volcanically active known world.", "Jupiter emits more heat than it receives from the Sun.", "Faint dusty rings surround the planet."],
    layers: [{ name: "Diffuse core", detail: "A diluted region of heavy elements; its exact boundary is uncertain.", color: "#d98565" }, { name: "Metallic hydrogen", detail: "Hydrogen compressed into an electrically conducting fluid.", color: "#c9b1b4" }, { name: "Molecular hydrogen", detail: "Deep fluid hydrogen transitioning into the visible atmosphere.", color: "#dec09a" }, { name: "Cloud decks", detail: "Ammonia, ammonium hydrosulfide and water clouds.", color: "#f0dfc1" }],
  },
  {
    slug: "saturn", name: "Saturn", classification: "Gas giant", color: "#d2b779", accent: "#fff0bf", size: 0.96, distance: 13.2, speed: 0.12,
    diameterKm: 116460, massEarths: 95.16, gravityEarths: 1.065, orbitalDays: 10759.22, semiMajorAu: 9.537, inclination: 2.489, ascendingNode: 113.665, longitudeJ2000: 49.944,
    diameter: "116,460 km", distanceLabel: "1.434 billion km", year: "29.45 Earth years", temperature: "−140°C at 1-bar level", gravity: "10.44 m/s²", moons: 274, day: "about 10 h 42 min", mass: "5.683 × 10²⁶ kg", fact: "Its spectacular rings are made of countless pieces of ice and rock.",
    introduction: "Saturn is a low-density gas giant encircled by the most extensive ring system in the Solar System.", interest: "Its rings reveal disk physics in exquisite detail, while moons such as Titan and Enceladus are major astrobiology targets.",
    atmosphere: "Mostly hydrogen and helium with methane and ammonia traces.", composition: "Hydrogen-helium envelope, metallic hydrogen region and rocky-icy core.", rotation: "Prograde; the exact deep rotation period is difficult to measure.", escapeVelocity: "35.5 km/s", axialTilt: "26.73°",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Saturn_during_Equinox.jpg?width=1400", imageCredit: "NASA/JPL/Space Science Institute — Cassini",
    facts: ["The rings are mostly water ice.", "Many ring particles are no larger than dust or houses.", "Saturn is less dense than liquid water.", "Titan has a thick nitrogen atmosphere.", "Enceladus sprays ocean material into space.", "A persistent hexagonal jet surrounds the north pole.", "Cassini orbited Saturn for 13 years.", "The rings may be relatively young on geological timescales."],
    layers: [{ name: "Rock-ice core", detail: "A diffuse central concentration of rock and ice; size remains model-dependent.", color: "#b7865b" }, { name: "Metallic hydrogen", detail: "A conducting layer that contributes to the magnetic field.", color: "#d7c4ad" }, { name: "Molecular hydrogen", detail: "The planet’s broad hydrogen-helium envelope.", color: "#ebd8ac" }, { name: "Cloud atmosphere", detail: "Ammonia clouds above deeper water clouds.", color: "#f5e9c4" }],
  },
  {
    slug: "uranus", name: "Uranus", classification: "Ice giant", color: "#8ad7db", accent: "#cfffff", size: 0.72, distance: 16, speed: 0.085,
    diameterKm: 50724, massEarths: 14.54, gravityEarths: 0.886, orbitalDays: 30688.5, semiMajorAu: 19.191, inclination: 0.773, ascendingNode: 74.006, longitudeJ2000: 313.232,
    diameter: "50,724 km", distanceLabel: "2.871 billion km", year: "84.02 Earth years", temperature: "−195°C at 1-bar level", gravity: "8.69 m/s²", moons: 28, day: "17 h 14 min", mass: "8.681 × 10²⁵ kg", fact: "Uranus rotates on its side, likely due to a colossal ancient collision.",
    introduction: "Uranus is a pale cyan ice giant rotating almost on its side.", interest: "Its extreme tilt, faint rings, unusual magnetic field and unexpectedly low internal heat challenge planetary models.",
    atmosphere: "Hydrogen, helium and methane; methane absorbs red light.", composition: "Rocky core beneath an ice-rich fluid mantle and hydrogen-helium atmosphere.", rotation: "Retrograde, with an extreme axial tilt.", escapeVelocity: "21.3 km/s", axialTilt: "97.77°",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Uranus2.jpg?width=1400", imageCredit: "NASA/JPL — Voyager 2",
    facts: ["Uranus rotates nearly on its side.", "Each season lasts about 21 Earth years.", "Methane gives the planet its cyan appearance.", "It has a system of narrow dark rings.", "Voyager 2 is the only spacecraft to visit.", "Its magnetic field is tilted and off-centre.", "Uranus emits little more heat than it receives.", "Many moons are named for Shakespearean characters."],
    layers: [{ name: "Rocky core", detail: "A small dense core, inferred rather than directly measured.", color: "#9f7d68" }, { name: "Ionic ice mantle", detail: "Hot dense water, ammonia and methane-rich fluid—not ordinary ice.", color: "#4e8fa4" }, { name: "Atmosphere", detail: "Hydrogen-helium gas with methane and layered clouds.", color: "#a9e2e5" }],
  },
  {
    slug: "neptune", name: "Neptune", classification: "Ice giant", color: "#315bc5", accent: "#77a8ff", size: 0.7, distance: 18.7, speed: 0.065,
    diameterKm: 49244, massEarths: 17.15, gravityEarths: 1.137, orbitalDays: 60182, semiMajorAu: 30.069, inclination: 1.77, ascendingNode: 131.784, longitudeJ2000: 304.88,
    diameter: "49,244 km", distanceLabel: "4.495 billion km", year: "164.8 Earth years", temperature: "−200°C at 1-bar level", gravity: "11.15 m/s²", moons: 16, day: "16 h 6 min", mass: "1.024 × 10²⁶ kg", fact: "The fastest winds in the Solar System reach over 2,000 km/h here.",
    introduction: "Neptune is the distant blue ice giant and the Solar System’s outermost major planet.", interest: "Its powerful internal heat, supersonic winds, transient storms and captured moon Triton reveal an active world far from the Sun.",
    atmosphere: "Hydrogen, helium and methane with trace hydrocarbons.", composition: "Rocky core, hot ice-rich mantle and hydrogen-helium atmosphere.", rotation: "Prograde; atmospheric bands rotate at different rates.", escapeVelocity: "23.5 km/s", axialTilt: "28.32°",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Neptune_Full.jpg?width=1400", imageCredit: "NASA/JPL — Voyager 2",
    facts: ["Neptune was predicted mathematically before it was observed.", "Its winds are the fastest measured in the Solar System.", "The planet radiates over twice the energy it receives.", "Dark storms appear and disappear over time.", "Triton orbits backward and is likely a captured Kuiper Belt object.", "Voyager 2 remains the only spacecraft to visit.", "One Neptune year lasts nearly 165 Earth years.", "Its rings contain bright clumps called arcs."],
    layers: [{ name: "Rocky core", detail: "A compact silicate and metal-rich interior inferred from models.", color: "#907765" }, { name: "Ice-rich mantle", detail: "Hot dense water, ammonia and methane-rich material.", color: "#315d9d" }, { name: "Atmosphere", detail: "Hydrogen-helium gas with methane clouds and powerful weather.", color: "#4877d5" }],
  },
];

export const planetBySlug = Object.fromEntries(planets.map((planet) => [planet.slug, planet])) as Record<string, PlanetData>;

export const exoplanets = [
  { name: "Proxima b", star: "Proxima Centauri", distance: 4.24, year: 2016, type: "Rocky", note: "Orbits inside its star’s habitable zone." },
  { name: "TRAPPIST-1 e", star: "TRAPPIST-1", distance: 40.7, year: 2017, type: "Rocky", note: "One of seven Earth-sized worlds in a compact system." },
  { name: "Kepler-186 f", star: "Kepler-186", distance: 582, year: 2014, type: "Earth-size", note: "The first Earth-sized planet found in a habitable zone." },
  { name: "51 Pegasi b", star: "51 Pegasi", distance: 50.9, year: 1995, type: "Hot Jupiter", note: "First exoplanet found around a Sun-like star." },
  { name: "K2-18 b", star: "K2-18", distance: 124, year: 2015, type: "Sub-Neptune", note: "Webb has detected carbon-bearing molecules in its atmosphere." },
  { name: "HD 189733 b", star: "HD 189733", distance: 64.5, year: 2005, type: "Hot Jupiter", note: "A cobalt-blue world with extreme silicate weather." },
];

export const missions = [
  { year: "1957", name: "Sputnik 1", agency: "USSR", text: "Humanity’s first artificial satellite opened the Space Age." },
  { year: "1969", name: "Apollo 11", agency: "NASA", text: "Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon." },
  { year: "1977", name: "Voyager 1", agency: "NASA", text: "Now the most distant human-made object, exploring interstellar space." },
  { year: "1990", name: "Hubble", agency: "NASA / ESA", text: "Revealed the deep universe with transformative clarity." },
  { year: "1998", name: "International Space Station", agency: "International", text: "A continuously inhabited laboratory in low Earth orbit." },
  { year: "2021", name: "James Webb Space Telescope", agency: "NASA / ESA / CSA", text: "Observing the first galaxies and probing distant atmospheres in infrared." },
  { year: "2023", name: "Chandrayaan-3", agency: "ISRO", text: "Achieved the first soft landing near the Moon’s south polar region." },
];
