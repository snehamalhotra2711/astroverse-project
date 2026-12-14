
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import "./skymap.css";

function SkyMap({ user }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get favorites from Redux
  const favorites = useSelector(
    (state) => state.favorites || []
  );

  // Local states
  const [selectedStar, setSelectedStar] = useState(null);
  const [search, setSearch] = useState("");

  // Star information
  const stars = [
    {
      id: 1,
      name: "Sirius",
      constellation: "Canis Major",
      type: "Star",
      description:
        "Sirius is the brightest star in the night sky as seen from Earth.",
      x: 22,
      y: 62,
    },
    {
      id: 2,
      name: "Betelgeuse",
      constellation: "Orion",
      type: "Red Supergiant",
      description:
        "Betelgeuse is a famous red supergiant star located in Orion.",
      x: 48,
      y: 30,
    },
    {
      id: 3,
      name: "Polaris",
      constellation: "Ursa Minor",
      type: "North Star",
      description:
        "Polaris lies close to the north celestial pole.",
      x: 75,
      y: 20,
    },
    {
      id: 4,
      name: "Vega",
      constellation: "Lyra",
      type: "Star",
      description:
        "Vega is one of the brightest stars in the northern sky.",
      x: 68,
      y: 48,
    },
    {
      id: 5,
      name: "Rigel",
      constellation: "Orion",
      type: "Blue Supergiant",
      description:
        "Rigel is a bright blue supergiant star in Orion.",
      x: 56,
      y: 70,
    },
    {
      id: 6,
      name: "Aldebaran",
      constellation: "Taurus",
      type: "Giant Star",
      description:
        "Aldebaran is a giant star that forms the eye of Taurus.",
      x: 36,
      y: 43,
    },
    {
      id: 7,
      name: "Arcturus",
      constellation: "Boötes",
      type: "Red Giant",
      description:
        "Arcturus is one of the brightest stars visible from Earth.",
      x: 84,
      y: 63,
    },
    {
      id: 8,
      name: "Procyon",
      constellation: "Canis Minor",
      type: "Star",
      description:
        "Procyon is one of the brightest stars in Earth's night sky.",
      x: 27,
      y: 35,
    },
  ];

  // Search functionality
  const filteredStars = stars.filter(
    (star) =>
      star.name.toLowerCase().includes(search.toLowerCase()) ||
      star.constellation.toLowerCase().includes(search.toLowerCase())
  );

  // Check whether a star is already favorite
  const isFavorite = (star) => {
    return (
      Array.isArray(favorites) &&
      favorites.some((item) => item.id === star.id)
    );
  };

  // Add or remove favorite using Redux
  const toggleStarFavorite = (star) => {
    if (isFavorite(star)) {
      dispatch({
        type: "favorites/removeFavorite",
        payload: star,
      });
    } else {
      dispatch({
        type: "favorites/addFavorite",
        payload: star,
      });
    }
  };

  return (
    <div className="skyPage">
      <div className="skyStars"></div>

      {/* NAVBAR */}
      <nav className="skyNavbar">
        <div
          className="skyLogo"
          onClick={() => navigate("/")}
        >
          🌌 ASTRO<span>VERS</span>
        </div>

        <div className="skyNavLinks">
          <button onClick={() => navigate("/")}>
            Home
          </button>

          <button className="activeSky">
            🔭 Sky Map
          </button>

          <button onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>

          <button onClick={() => navigate("/favorites")}>
            ⭐ Favorites
          </button>
        </div>

        <button
          className="backButton"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </nav>

      {/* HEADER */}
      <section className="skyHeader">
        <div className="skyBadge">
          ✦ INTERACTIVE UNIVERSE
        </div>

        <h1>
          Explore the <span>Night Sky</span>
        </h1>

        <p>
          Discover stars, constellations and celestial
          objects across the universe.
        </p>

        {user && (
          <p className="skyWelcome">
            Welcome, {user.name || user.email || "Space Explorer"}!
          </p>
        )}
      </section>

      {/* SEARCH */}
      <form
        className="skySearch"
        onSubmit={(event) => event.preventDefault()}
      >
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search star or constellation..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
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

      {/* SKY MAP */}
      <section className="skyMapContainer">
        <div className="mapTopBar">
          <strong>🌌 LIVE SKY MAP</strong>

          <div className="mapInfo">
            <span>✦ 88 Constellations</span>
            <span>⭐ {filteredStars.length} Matching Stars</span>
          </div>
        </div>

        <div className="skyMap">
          <div className="constellationLine line1"></div>
          <div className="constellationLine line2"></div>
          <div className="constellationLine line3"></div>
          <div className="constellationLine line4"></div>

          {filteredStars.map((star) => (
            <button
              key={star.id}
              className="mapStar"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
              }}
              onClick={() => setSelectedStar(star)}
              title={star.name}
              type="button"
            >
              <span></span>
              <small>{star.name}</small>
            </button>
          ))}

          {Array.from({ length: 12 }, (_, index) => (
            <div
              key={index}
              className={`backgroundStar s${index + 1}`}
            ></div>
          ))}

          {filteredStars.length === 0 && (
            <div className="noStars">
              No stars found. Try another search.
            </div>
          )}
        </div>
      </section>

      {/* STAR DETAILS MODAL */}
      {selectedStar && (
        <div
          className="starModalOverlay"
          onClick={() => setSelectedStar(null)}
        >
          <div
            className="starModal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="closeStar"
              onClick={() => setSelectedStar(null)}
              type="button"
              aria-label="Close star details"
            >
              ✕
            </button>

            <div className="bigStar">⭐</div>

            <div className="starType">
              {selectedStar.type}
            </div>

            <h2>{selectedStar.name}</h2>

            <h3>✦ {selectedStar.constellation}</h3>

            <p>{selectedStar.description}</p>

            <div className="starDetails">
              <div>
                <span>Object</span>
                <strong>{selectedStar.type}</strong>
              </div>

              <div>
                <span>Constellation</span>
                <strong>{selectedStar.constellation}</strong>
              </div>
            </div>

            {/* FAVORITE BUTTON */}
            <button
              className="backButton favoriteStarButton"
              onClick={() => toggleStarFavorite(selectedStar)}
              type="button"
            >
              {isFavorite(selectedStar)
                ? "★ Remove from Favorites"
                : "☆ Add to Favorites"}
            </button>

          </div>
        </div>
      )}

      {/* CONSTELLATIONS */}
      <section className="constellationSection">
        <div className="sectionHeading">
          <span>CELESTIAL PATTERNS</span>

          <h2>Explore Constellations</h2>

          <p>
            Constellations are patterns of stars recognized
            by civilizations for thousands of years.
          </p>
        </div>

        <div className="constellationGrid">
          <div className="constellationCard">
            <div>♈</div>
            <h3>Orion</h3>
            <p>The Hunter</p>
            <button onClick={() => setSelectedStar(stars[1])}>
              Explore →
            </button>
          </div>

          <div className="constellationCard">
            <div>🐻</div>
            <h3>Ursa Minor</h3>
            <p>The Little Bear</p>
            <button onClick={() => setSelectedStar(stars[2])}>
              Explore →
            </button>
          </div>

          <div className="constellationCard">
            <div>🐂</div>
            <h3>Taurus</h3>
            <p>The Bull</p>
            <button onClick={() => setSelectedStar(stars[5])}>
              Explore →
            </button>
          </div>

          <div className="constellationCard">
            <div>🦁</div>
            <h3>Boötes</h3>
            <p>The Herdsman</p>
            <button onClick={() => setSelectedStar(stars[6])}>
              Explore →
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="skyFooter">
        <div>
          🌌 <strong>ASTROVERS</strong>
        </div>

        <p>Explore beyond. Discover within.</p>

        <button onClick={() => navigate("/")}>
          ← Return to Astrovers
        </button>
      </footer>
    </div>
  );
}

export default SkyMap;
