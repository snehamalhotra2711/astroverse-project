
import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./ExploreSpace.css";

const ExploreContext = createContext(null);

function ExploreProvider({ children }) {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [search, setSearch] = useState("");

  return (
    <ExploreContext.Provider
      value={{ selectedPlanet, setSelectedPlanet, search, setSearch }}
    >
      {children}
    </ExploreContext.Provider>
  );
}

const planets = [
  {
    name: "Mercury",
    emoji: "🌑",
    color: "#a8a29e",
    type: "TERRESTRIAL PLANET",
    distance: "57.9 million km",
    diameter: "4,879 km",
    temperature: "167°C average",
    moons: "0",
    year: "88 Earth days",
    description: "Mercury is the smallest planet and closest to the Sun.",
    fact: "A year on Mercury lasts just 88 Earth days."
  },
  {
    name: "Venus",
    emoji: "🟠",
    color: "#f59e0b",
    type: "TERRESTRIAL PLANET",
    distance: "108.2 million km",
    diameter: "12,104 km",
    temperature: "465°C average",
    moons: "0",
    year: "225 Earth days",
    description: "Venus has a thick atmosphere and an extremely hot surface.",
    fact: "Venus rotates in the opposite direction to most planets."
  },
  {
    name: "Earth",
    emoji: "🌍",
    color: "#38bdf8",
    type: "TERRESTRIAL PLANET",
    distance: "149.6 million km",
    diameter: "12,742 km",
    temperature: "15°C average",
    moons: "1",
    year: "365 days",
    description: "Earth is our home planet and the only world known to support life.",
    fact: "About 71% of Earth's surface is covered by water."
  },
  {
    name: "Mars",
    emoji: "🔴",
    color: "#ef4444",
    type: "TERRESTRIAL PLANET",
    distance: "227.9 million km",
    diameter: "6,779 km",
    temperature: "-65°C average",
    moons: "2",
    year: "687 Earth days",
    description: "Mars is a cold, rocky world known as the Red Planet.",
    fact: "Mars has the largest volcano known in the Solar System."
  },
  {
    name: "Jupiter",
    emoji: "🪐",
    color: "#d97706",
    type: "GAS GIANT",
    distance: "778.6 million km",
    diameter: "139,820 km",
    temperature: "-110°C cloud tops",
    moons: "Many",
    year: "11.86 Earth years",
    description: "Jupiter is the largest planet in our Solar System.",
    fact: "Jupiter has a giant storm called the Great Red Spot."
  },
  {
    name: "Saturn",
    emoji: "🪐",
    color: "#facc15",
    type: "GAS GIANT",
    distance: "1.43 billion km",
    diameter: "116,460 km",
    temperature: "-140°C cloud tops",
    moons: "Many",
    year: "29.4 Earth years",
    description: "Saturn is famous for its spectacular rings.",
    fact: "Saturn's rings are made mostly of ice and rocky debris."
  },
  {
    name: "Uranus",
    emoji: "🔵",
    color: "#67e8f9",
    type: "ICE GIANT",
    distance: "2.87 billion km",
    diameter: "50,724 km",
    temperature: "-195°C average",
    moons: "Many",
    year: "84 Earth years",
    description: "Uranus is an ice giant with a blue-green appearance.",
    fact: "Uranus rotates on its side relative to its orbit."
  },
  {
    name: "Neptune",
    emoji: "🔵",
    color: "#6366f1",
    type: "ICE GIANT",
    distance: "4.50 billion km",
    diameter: "49,244 km",
    temperature: "-200°C average",
    moons: "Many",
    year: "165 Earth years",
    description: "Neptune is a distant blue planet with powerful winds.",
    fact: "Neptune takes about 165 Earth years to orbit the Sun."
  }
];

const objects = [
  {
    title: "Black Holes",
    icon: "🕳️",
    description: "Regions of space with gravity so strong that light cannot escape from within the event horizon."
  },
  {
    title: "Galaxies",
    icon: "🌌",
    description: "Vast systems of stars, gas, dust and dark matter held together by gravity."
  },
  {
    title: "Nebulae",
    icon: "☁️",
    description: "Clouds of gas and dust where stars can form and evolve."
  },
  {
    title: "Comets",
    icon: "☄️",
    description: "Icy objects that can develop glowing tails when they approach the Sun."
  },
  {
    title: "Neutron Stars",
    icon: "✨",
    description: "Extremely dense remnants left behind by certain massive stars."
  },
  {
    title: "Exoplanets",
    icon: "🪐",
    description: "Planets that orbit stars beyond our Solar System."
  }
];

const missions = [
  {
    name: "Apollo 11",
    year: "1969",
    icon: "🌕",
    description: "The first crewed mission to land humans on the Moon."
  },
  {
    name: "Voyager 1",
    year: "1977",
    icon: "🛰️",
    description: "A robotic spacecraft exploring interstellar space."
  },
  {
    name: "Hubble Space Telescope",
    year: "1990",
    icon: "🔭",
    description: "A space telescope that transformed our view of the universe."
  },
  {
    name: "James Webb Space Telescope",
    year: "2021",
    icon: "🔬",
    description: "An infrared telescope studying galaxies, stars and planets."
  }
];

function ExploreSpacePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    selectedPlanet,
    setSelectedPlanet,
    search,
    setSearch
  } = useContext(ExploreContext);

  const [activeSection, setActiveSection] = useState("solar");

  // Supports a favorites array in the Redux store.
  const favorites = useSelector((state) =>
    Array.isArray(state.favorites)
      ? state.favorites
      : state.favorites?.items ?? []
  );

  const isFavorite = (name) =>
    favorites.some((item) => item.id === name);

  const handleFavorite = (planet) => {
    dispatch({
      type: "favorites/toggleFavorite",
      payload: {
        id: planet.name,
        name: planet.name,
        title: planet.name,
        type: "Planet",
        image: "",
        description: planet.description
      }
    });
  };

  const scrollToSection = (id, section) => {
    setActiveSection(section);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  const filteredPlanets = planets.filter((planet) =>
    planet.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const closePlanet = () => setSelectedPlanet(null);

  return (
    <main className="explore-page">
      <div className="stars stars-one" />
      <div className="stars stars-two" />
      <div className="stars stars-three" />

      <nav className="explore-navbar">
        <div
          className="explore-logo"
          role="button"
          tabIndex={0}
          onClick={() => navigate("/")}
          onKeyDown={(e) => e.key === "Enter" && navigate("/")}
        >
          <span>✦</span> ASTROVERS
        </div>

        <div className="explore-nav-links">
          <button onClick={() => navigate("/")}>Home</button>
          <button
            className={activeSection === "solar" ? "active" : ""}
            onClick={() => scrollToSection("solar-system", "solar")}
          >
            Explore
          </button>
          <button
            className={activeSection === "missions" ? "active" : ""}
            onClick={() => scrollToSection("missions", "missions")}
          >
            Missions
          </button>
          <button
            className={activeSection === "deep" ? "active" : ""}
            onClick={() => scrollToSection("deep-space", "deep")}
          >
            Deep Space
          </button>
        </div>

        <button
          className="back-dashboard"
          onClick={() => navigate("/")}
        >
          ← Home
        </button>
      </nav>

      <section className="explore-hero">
        <div className="hero-small">
          ASTROVERS • SPACE EXPLORATION CENTRE
        </div>

        <h1>
          Explore the <span>Universe</span>
        </h1>

        <p>
          Journey beyond Earth and discover planets, stars, galaxies,
          black holes and the mysteries hidden across the cosmos.
        </p>

        <button
          className="start-exploring"
          onClick={() => scrollToSection("solar-system", "solar")}
        >
          🚀 Start Exploring
        </button>
      </section>

      <section className="space-stats">
        <div className="stat-card">
          <strong>8</strong>
          <span>Planets</span>
        </div>
        <div className="stat-card">
          <strong>1</strong>
          <span>Star System</span>
        </div>
        <div className="stat-card">
          <strong>∞</strong>
          <span>Possibilities</span>
        </div>
        <div className="stat-card">
          <strong>13.8B+</strong>
          <span>Years of Universe</span>
        </div>
      </section>

      <section
        className="section-container"
        id="solar-system"
      >
        <div className="section-heading">
          <div>
            <span className="section-tag">OUR COSMIC HOME</span>
            <h2>Solar System</h2>
            <p>Select a planet to begin your journey.</p>
          </div>

          <form
            className="search-box"
            onSubmit={(e) => e.preventDefault()}
          >
            <span>🔍</span>
            <input
              type="search"
              placeholder="Search planet..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search planet"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
              >
                Clear
              </button>
            )}
          </form>
        </div>

        <div className="sun-system">
          <div className="sun-orb">☀️</div>
          <div className="sun-info">
            <span>OUR STAR</span>
            <h3>The Sun</h3>
            <p>
              The Sun is the center of our Solar System and provides
              energy necessary for life on Earth.
            </p>
          </div>
        </div>

        <div className="planet-grid">
          {filteredPlanets.map((planet) => (
            <article className="planet-card" key={planet.name}>
              <div
                className="planet-visual"
                style={{ "--planet-color": planet.color }}
              >
                <div className="planet-ball">{planet.emoji}</div>
              </div>

              <div className="planet-card-content">
                <span>{planet.type}</span>
                <h3>{planet.name}</h3>
                <p>{planet.distance} from Sun</p>

                <button
                  type="button"
                  onClick={() => setSelectedPlanet(planet)}
                >
                  Explore →
                </button>

                <button
                  type="button"
                  onClick={() => handleFavorite(planet)}
                >
                  {isFavorite(planet.name)
                    ? "★ Remove Favorite"
                    : "☆ Add Favorite"}
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredPlanets.length === 0 && (
          <p className="no-results">
            No planets found. Try another name.
          </p>
        )}
      </section>

      <section
        className="section-container deep-section"
        id="deep-space"
      >
        <div className="section-heading center">
          <span className="section-tag">BEYOND THE PLANETS</span>
          <h2>Deep Space</h2>
          <p>The universe is much larger than our Solar System.</p>
        </div>

        <div className="object-grid">
          {objects.map((object) => (
            <article className="space-object" key={object.title}>
              <div className="object-icon">{object.icon}</div>
              <h3>{object.title}</h3>
              <p>{object.description}</p>
              <button
                type="button"
                onClick={() =>
                  window.alert(`${object.title}\n\n${object.description}`)
                }
              >
                Discover →
              </button>
            </article>
          ))}
        </div>
      </section>

      <section
        className="section-container missions-section"
        id="missions"
      >
        <div className="section-heading center">
          <span className="section-tag">HUMANITY BEYOND EARTH</span>
          <h2>Legendary Missions</h2>
          <p>
            Discover missions that changed our understanding of space.
          </p>
        </div>

        <div className="mission-grid">
          {missions.map((mission) => (
            <article className="mission-card" key={mission.name}>
              <div className="mission-icon">{mission.icon}</div>
              <div>
                <span>{mission.year}</span>
                <h3>{mission.name}</h3>
                <p>{mission.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="explore-ending">
        <div className="ending-glow" />
        <span>THE UNIVERSE IS WAITING</span>
        <h2>Keep Looking Up.</h2>
        <p>There are billions of worlds waiting to be discovered.</p>
        <button
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          ↑ Back to Space
        </button>
      </section>

      {selectedPlanet && (
        <div
          className="planet-modal-overlay"
          onClick={closePlanet}
        >
          <section
            className="planet-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="planet-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              aria-label="Close planet details"
              onClick={closePlanet}
            >
              ×
            </button>

            <div
              className="modal-planet"
              style={{ "--planet-color": selectedPlanet.color }}
            >
              {selectedPlanet.emoji}
            </div>

            <span className="modal-type">{selectedPlanet.type}</span>
            <h2 id="planet-modal-title">{selectedPlanet.name}</h2>
            <p className="modal-description">
              {selectedPlanet.description}
            </p>

            <div className="planet-data">
              {[
                ["Distance from Sun", selectedPlanet.distance],
                ["Diameter", selectedPlanet.diameter],
                ["Temperature", selectedPlanet.temperature],
                ["Moons", selectedPlanet.moons],
                ["Year Length", selectedPlanet.year]
              ].map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div className="fun-fact">
              <span>✨ DID YOU KNOW?</span>
              <p>{selectedPlanet.fact}</p>
            </div>

            <button
              type="button"
              onClick={() => handleFavorite(selectedPlanet)}
            >
              {isFavorite(selectedPlanet.name)
                ? "★ Remove Favorite"
                : "☆ Add Favorite"}
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default function ExploreSpace() {
  return (
    <ExploreProvider>
      <ExploreSpacePage />
    </ExploreProvider>
  );
}
