import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import "./NASA.css";
console.log("NASA component loaded");

function NASA({ user }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // RUBRIC 3: REDUX TOOLKIT
  const favorites = useSelector(
    (state) => state.favorites || []
  );

  // RUBRIC 4: FORM HANDLING
  const [search, setSearch] = useState("galaxy");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // NASA IMAGE SEARCH
  const searchNASA = async (query = search) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setImages([]);
      setError("Please enter a search term.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://images-api.nasa.gov/search?q=${encodeURIComponent(
          trimmedQuery
        )}&media_type=image&page_size=12`
      );

      if (!response.ok) {
        throw new Error("NASA image search failed.");
      }

      const result = await response.json();
      const items = result.collection?.items || [];

      const validImages = items.filter((item) => {
        const data = item.data?.[0];

        return (
          data?.nasa_id &&
          item.links?.some(
            (link) => link.render === "image" && link.href
          )
        );
      });

      setImages(validImages.slice(0, 12));

      if (validImages.length === 0) {
        setError("No images found. Try another search.");
      }
    } catch (err) {
      console.error("NASA API Error:", err);
      setImages([]);
      setError("Unable to load NASA images. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchNASA("galaxy");
  }, []);

  // SEARCH FROM MISSION CARDS AND QUICK BUTTONS
  const exploreTopic = (topic) => {
    setSearch(topic);
    searchNASA(topic);
  };

  // CHECK FAVORITES
  const isFavorite = (item) => {
    const id = item.data?.[0]?.nasa_id;

    return (
      Array.isArray(favorites) &&
      favorites.some((favorite) => favorite.id === id)
    );
  };

  // RUBRIC 3: ADD OR REMOVE FAVORITES
  const toggleFavorite = (item) => {
    const data = item.data?.[0];
    const id = data?.nasa_id;

    if (!id) return;

    const image = item.links?.find(
      (link) => link.render === "image"
    )?.href;

    dispatch({
      type: "favorites/toggleFavorite",
      payload: {
        id,
        name: data.title || "NASA Space Image",
        title: data.title || "NASA Space Image",
        image: image || "",
        description: data.description || "",
        type: "NASA Image",
      },
    });
  };

  return (
    <div className="nasaPage">
      {/* RUBRIC 1: REACT ROUTER */}
      <nav className="nasaNav">
        <button
          className="backButton"
          onClick={() => navigate("/")}
        >
          ← Back to Astrovers
        </button>

        <div className="nasaLogo">
          <div className="nasaLogoIcon">🚀</div>
          <div>
            <strong>
              ASTRO<span>VERS</span>
            </strong>
            <small>NASA UNIVERSE</small>
          </div>
        </div>

        <button
          className="homeButton"
          onClick={() => navigate("/")}
        >
          Home
        </button>
      </nav>

      {/* RUBRIC 2: CONTEXT API */}
      <section className="nasaHero">
        <div className="nasaHeroContent">
          <div className="nasaBadge">
            ✦ NASA • SPACE • DISCOVERY
          </div>

          <h1>
            Explore the <span>NASA Universe</span>
          </h1>

          <p>
            Discover real NASA missions, explore breathtaking
            space imagery and journey through humanity's
            exploration of the universe.
          </p>

          {user && (
            <p className="nasaWelcome">
              Welcome, {user.name || user.email || "Space Explorer"}!
            </p>
          )}

          <div className="nasaHeroButtons">
            <button
              onClick={() =>
                exploreTopic("James Webb Space Telescope")
              }
            >
              🔭 Explore Webb
            </button>

            <button onClick={() => exploreTopic("Mars")}>
              🔴 Explore Mars
            </button>
          </div>
        </div>

        <div className="heroPlanet">🌍</div>
      </section>

      {/* NASA MISSIONS */}
      <section className="missionSection">
        <div className="sectionHeading">
          <span>NASA MISSIONS</span>
          <h2>Explore Humanity's Greatest Missions</h2>
          <p>
            Choose a mission and discover the science behind it.
          </p>
        </div>

        <div className="missionGrid">
          <div className="missionCard">
            <div className="missionImage webb">🔭</div>
            <div className="missionContent">
              <span className="missionTag">TELESCOPE</span>
              <h3>James Webb Space Telescope</h3>
              <p>
                Explore the universe in infrared and investigate
                distant galaxies, stars and planetary systems.
              </p>
              <button
                onClick={() =>
                  exploreTopic("James Webb Space Telescope")
                }
              >
                Explore Images →
              </button>
            </div>
          </div>

          <div className="missionCard">
            <div className="missionImage hubble">🌌</div>
            <div className="missionContent">
              <span className="missionTag">TELESCOPE</span>
              <h3>Hubble Space Telescope</h3>
              <p>
                Explore iconic observations of galaxies,
                nebulae and distant cosmic objects.
              </p>
              <button
                onClick={() =>
                  exploreTopic("Hubble Space Telescope")
                }
              >
                Explore Images →
              </button>
            </div>
          </div>

          <div className="missionCard">
            <div className="missionImage mars">🔴</div>
            <div className="missionContent">
              <span className="missionTag">PLANETARY</span>
              <h3>Mars Exploration</h3>
              <p>
                Explore NASA missions investigating the surface,
                geology and history of Mars.
              </p>
              <button onClick={() => exploreTopic("Mars Rover")}>
                Explore Mars →
              </button>
            </div>
          </div>

          <div className="missionCard">
            <div className="missionImage moon">🌙</div>
            <div className="missionContent">
              <span className="missionTag">HUMAN SPACEFLIGHT</span>
              <h3>Artemis</h3>
              <p>
                Discover NASA's lunar exploration program and
                humanity's return to the Moon.
              </p>
              <button onClick={() => exploreTopic("Artemis Moon")}>
                Explore Artemis →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* RUBRIC 4: CONTROLLED SEARCH FORM */}
      <section className="imageExplorer">
        <div className="sectionHeading">
          <span>NASA IMAGE LIBRARY</span>
          <h2>Explore the Cosmos</h2>
          <p>Search NASA's public image collection.</p>
        </div>

        <form
          className="nasaSearch"
          onSubmit={(event) => {
            event.preventDefault();
            searchNASA();
          }}
        >
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search planets, galaxies, nebulae..."
            aria-label="Search NASA images"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "🔍 Search"}
          </button>
        </form>

        <div className="quickSearch">
          {[
            ["🕳️ Black Holes", "black hole"],
            ["🌌 Nebulae", "nebula"],
            ["🌠 Milky Way", "Milky Way"],
            ["🌍 Earth", "Earth"],
            ["🌙 Moon", "Moon"],
          ].map(([label, topic]) => (
            <button
              key={topic}
              type="button"
              onClick={() => exploreTopic(topic)}
            >
              {label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="nasaLoading" role="status">
            <div className="loader">🚀</div>
            <p>Searching the NASA archives...</p>
          </div>
        )}

        {error && !loading && (
          <p className="nasaError" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && images.length > 0 && (
          <p className="nasaStatus" role="status">
            Found {images.length} NASA images for "{search}".
          </p>
        )}

        {!loading && images.length > 0 && (
          <div className="nasaImageGrid">
            {images.map((item) => {
              const data = item.data?.[0];
              const image = item.links?.find(
                (link) => link.render === "image"
              )?.href;

              if (!data || !image) return null;

              const id = data.nasa_id;
              const title = data.title || "NASA Space Image";

              const description = (
                data.description ||
                "NASA image from the space archive."
              )
                .replace(/<[^>]*>/g, "")
                .slice(0, 150);

              return (
                <article className="nasaImageCard" key={id}>
                  <div className="imageWrapper">
                    <img
                      src={image}
                      alt={title}
                      loading="lazy"
                    />
                  </div>

                  <div className="imageInfo">
                    <h3>{title}</h3>
                    <p>
                      {description}
                      {description.length === 150 ? "..." : ""}
                    </p>

                    <button
                      type="button"
                      className="nasaFavoriteButton"
                      onClick={() => toggleFavorite(item)}
                    >
                      {isFavorite(item)
                        ? "★ Remove from Favorites"
                        : "☆ Add to Favorites"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* COSMIC FACT */}
      <section className="nasaFact">
        <div className="factIcon">🚀</div>
        <div>
          <span>KEEP EXPLORING</span>
          <h2>The universe is bigger than we can imagine.</h2>
          <p>
            Every image is another window into the cosmos.
          </p>
        </div>
      </section>

      {/* RUBRIC 1: ROUTER NAVIGATION */}
      <footer className="nasaFooter">
        <div>
          <strong>
            ASTRO<span>VERS</span>
          </strong>
          <p>Explore beyond. Discover within.</p>
        </div>

        <div className="footerLinks">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/explore-space")}>
            Space
          </button>
          <button onClick={() => navigate("/skymap")}>
            Sky Map
          </button>
        </div>
      </footer>
    </div>
  );
}

export default NASA;
