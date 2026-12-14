import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import PlanetCard from "./Planetcard.jsx";
import "./Dashboard.css";

function Dashboard({ user: propUser, logout, addFavorite, removeFavorite }) {
  const navigate = useNavigate();
  const favorites = useSelector((state) => state.favorites);

  const [activeMenu, setActiveMenu] = useState("Overview");
  const [search, setSearch] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

  const storedUser = localStorage.getItem("astroverseUser");

  let user = propUser;

  if (!user && storedUser) {
    try {
      user = JSON.parse(storedUser);
    } catch {
      localStorage.removeItem("astroverseUser");
    }
  }

  useEffect(() => {
    if (!user) navigate("/login", { replace: true });
  }, [user, navigate]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!user) return null;

  const menuItems = [
    { name: "Overview", icon: "⌂" },
    { name: "Space", icon: "🚀" },
    { name: "Planets", icon: "🪐" },
    { name: "Stars", icon: "⭐" },
    { name: "Galaxies", icon: "🌌" },
    { name: "Constellations", icon: "✨" },
    { name: "Astrology", icon: "♈" },
    { name: "Horoscope", icon: "🔮" },
    { name: "Space Events", icon: "☄️" },
    { name: "Satellites", icon: "🛰️" },
  ];

  const planets = [
    { name: "Earth", icon: "🌍", distance: "149.6M km", type: "Terrestrial" },
    { name: "Mars", icon: "🔴", distance: "225M km", type: "Terrestrial" },
    { name: "Jupiter", icon: "🟠", distance: "778M km", type: "Gas Giant" },
    { name: "Saturn", icon: "🪐", distance: "1.43B km", type: "Gas Giant" },
  ];

  const handleLogout = () => {
    if (logout) {
      logout();
    } else {
      localStorage.removeItem("astroverseUser");
      navigate("/login");
    }
  };

  const handleMenuClick = (menuName) => {
    setActiveMenu(menuName);

    const routes = {
      Space: "/explore-space",
      Stars: "/explore-space",
      Galaxies: "/explore-space",
      Constellations: "/skymap",
      Astrology: "/astrology",
      Horoscope: "/astrology/horoscope",
      Satellites: "/nasa",
    };

    if (routes[menuName]) {
      navigate(routes[menuName]);
      return;
    }

    const sectionMap = {
      Overview: "overview",
      Planets: "planets",
      "Space Events": "events",
    };

    const section = document.getElementById(sectionMap[menuName]);

    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearch = (event) => {
    if (event.key !== "Enter") return;

    const query = search.trim().toLowerCase();
    if (!query) return;

    if (query.includes("planet")) navigate("/explore-space");
    else if (query.includes("star")) navigate("/explore-space");
    else if (query.includes("galaxy")) navigate("/explore-space");
    else if (query.includes("constellation")) navigate("/skymap");
    else if (query.includes("satellite")) navigate("/nasa");
    else if (query.includes("event")) {
      handleMenuClick("Space Events");
    } else if (query.includes("horoscope")) {
      navigate("/astrology/horoscope");
    } else if (query.includes("zodiac")) {
      navigate("/astrology/zodiac");
    } else if (query.includes("astrology")) {
      navigate("/astrology");
    } else {
      navigate("/explore-space");
    }
  };

  const visiblePlanets = planets.filter((planet) =>
    planet.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <div className="dashboardStars" />
      <div className="dashboardStars starsLayer2" />
      <div className="dashboardStars starsLayer3" />

      <aside className="sidebar">
        <div className="dashboardLogo">
          <div className="dashboardLogoIcon">🚀</div>
          <div>
            <h2>ASTRO<span>VERSE</span></h2>
            <small>CONTROL CENTER</small>
          </div>
        </div>

        <div className="sidebarTitle">EXPLORE</div>

        <div className="sidebarMenu">
          {menuItems.map((item) => (
            <button
              type="button"
              key={item.name}
              className={
                activeMenu === item.name
                  ? "sidebarItem active"
                  : "sidebarItem"
              }
              onClick={() => handleMenuClick(item.name)}
            >
              <span className="sidebarIcon">{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <div className="sidebarBottom">
          <button
            type="button"
            className="sidebarItem"
            onClick={() => alert("Settings are coming soon!")}
          >
            <span className="sidebarIcon">⚙️</span>
            <span>Settings</span>
          </button>

          <button
            type="button"
            className="sidebarItem"
            onClick={() =>
              alert("Use the sidebar to explore AstroVerse. Contact support if you need help.")
            }
          >
            <span className="sidebarIcon">❓</span>
            <span>Help Center</span>
          </button>

          <button
            type="button"
            className="sidebarItem logoutSidebar"
            onClick={handleLogout}
          >
            <span className="sidebarIcon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="dashboardMain">
        <header className="dashboardNavbar">
          <div className="dashboardSearch">
            <span>🔍</span>
            <input
              type="search"
              placeholder="Search planets, stars, horoscope..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={handleSearch}
              aria-label="Search AstroVerse"
            />
            <span className="searchShortcut">Enter ↵</span>
          </div>

          <div className="dashboardActions">
            <button
              type="button"
              className="notificationButton"
              onClick={() => alert("🔔 No new notifications.")}
              aria-label="Notifications"
            >
              🔔
            </button>

            <div className="userProfile">
              <div className="userAvatar">
                {(user.name || "U").charAt(0).toUpperCase()}
              </div>
              <div className="userInfo">
                <strong>{user.name || "Explorer"}</strong>
                <small>Explorer</small>
              </div>
            </div>

            <button
              type="button"
              className="logoutButton"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>

        <section className="dashboardContent" id="overview">
          <div className="welcomeSection">
            <div>
              <span className="dashboardBadge">
                ✦ ASTROVERSE CONTROL CENTER
              </span>

              <h1>
                Welcome back, <span>{user.name || "Explorer"}.</span>
              </h1>

              <p>
                Explore the universe, discover distant worlds and uncover
                the mysteries of astrology.
              </p>
            </div>

            <div className="currentTime">
              <span>LOCAL TIME</span>
              <strong>
                {currentTime.toLocaleTimeString()}
              </strong>
              <small>
                {currentTime.toLocaleDateString(undefined, {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </small>
            </div>
          </div>

          <div className="userWelcomeCard">
            <div className="largeUserAvatar">
              {(user.name || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <span>LOGGED IN AS</span>
              <h3>{user.name || "Explorer"}</h3>
              <p>{user.email || "No email available"}</p>
            </div>
          </div>

          <div className="spaceHeroCard" id="space">
            <div className="heroPlanet">🌍</div>
            <div className="heroOrbit orbitA" />
            <div className="heroOrbit orbitB" />

            <div className="spaceHeroContent">
              <span>🌌 LIVE SPACE EXPLORATION</span>
              <h2>The Universe<br />is waiting for you.</h2>
              <p>
                Discover planets, galaxies, stars, satellites and cosmic
                events happening across the universe.
              </p>

              <div className="heroButtons">
                <button
                  type="button"
                  className="exploreButton"
                  onClick={() => navigate("/explore-space")}
                >
                  Explore Space <span>→</span>
                </button>

                <button
                  type="button"
                  className="watchButton"
                  onClick={() => handleMenuClick("Space Events")}
                >
                  🌠 Space Events
                </button>
              </div>
            </div>
          </div>

          <div className="statsGrid">
            <div className="statCard">
              <div className="statIcon blue">🪐</div>
              <div>
                <small>PLANETS DISCOVERED</small>
                <strong>5,782</strong>
                <span className="positive">+24 this month</span>
              </div>
            </div>

            <div className="statCard">
              <div className="statIcon purple">⭐</div>
              <div>
                <small>STARS CATALOGUED</small>
                <strong>2.1B+</strong>
                <span>Visible universe</span>
              </div>
            </div>

            <div className="statCard">
              <div className="statIcon pink">🌌</div>
              <div>
                <small>GALAXIES</small>
                <strong>100B+</strong>
                <span>Observable universe</span>
              </div>
            </div>

            <div className="statCard">
              <div className="statIcon orange">🛰️</div>
              <div>
                <small>ACTIVE SATELLITES</small>
                <strong>10,000+</strong>
                <span>Around Earth</span>
              </div>
            </div>
          </div>

          <div className="dashboardGrid">
            <section className="dashboardPanel" id="planets">
              <div className="panelHeader">
                <div>
                  <span>SOLAR SYSTEM</span>
                  <h2>Explore Planets</h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/explore-space")}
                >
                  View All →
                </button>
              </div>

              <div className="planetGrid">
                {visiblePlanets.map((planet) => (
                  <PlanetCard
                    key={planet.name}
                    name={planet.name}
                    icon={planet.icon}
                    distance={planet.distance}
                    type={planet.type}
                    isFavorite={favorites.includes(planet.name)}
                    onToggleFavorite={() => {
                      if (favorites.includes(planet.name)) {
                        removeFavorite(planet.name);
                      } else {
                        addFavorite(planet.name);
                      }
                    }}
                  />
                ))}
                {visiblePlanets.length === 0 && (
                  <p>No planets match your search.</p>
                )}
              </div>
            </section>

            <section className="dashboardPanel astrologyPanel" id="astrology">
              <div className="panelHeader">
                <div>
                  <span>ASTROLOGY</span>
                  <h2>Your Horoscope</h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/astrology/horoscope")}
                >
                  Details →
                </button>
              </div>

              <div className="zodiacCircle">
                <div className="zodiacCenter">♌</div>
                <span className="zodiac z1">♈</span>
                <span className="zodiac z2">♉</span>
                <span className="zodiac z3">♊</span>
                <span className="zodiac z4">♋</span>
                <span className="zodiac z5">♌</span>
                <span className="zodiac z6">♍</span>
                <span className="zodiac z7">♎</span>
                <span className="zodiac z8">♏</span>
              </div>

              <div className="horoscopeText">
                <span>♌ LEO • TODAY</span>
                <p>
                  The universe is encouraging you to take the lead today.
                  Trust your instincts and embrace new opportunities.
                </p>

                <div className="horoscopeStats">
                  <div><small>LOVE</small><strong>92%</strong></div>
                  <div><small>CAREER</small><strong>87%</strong></div>
                  <div><small>ENERGY</small><strong>95%</strong></div>
                </div>
              </div>
            </section>
          </div>

          <section className="eventsPanel" id="events">
            <div className="panelHeader">
              <div>
                <span>COSMIC CALENDAR</span>
                <h2>Upcoming Space Events</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate("/explore-space")}
              >
                Explore Space →
              </button>
            </div>

            <div className="eventList">
              <div className="eventItem">
                <div className="eventDate">
                  <strong>28</strong><span>AUG</span>
                </div>
                <div className="eventIcon">🌕</div>
                <div className="eventInfo">
                  <strong>Blue Moon</strong>
                  <p>A full moon event visible across multiple regions.</p>
                </div>
                <span className="eventTag">MOON</span>
              </div>

              <div className="eventItem">
                <div className="eventDate">
                  <strong>02</strong><span>SEP</span>
                </div>
                <div className="eventIcon">☄️</div>
                <div className="eventInfo">
                  <strong>Meteor Shower</strong>
                  <p>Watch the night sky light up with cosmic activity.</p>
                </div>
                <span className="eventTag">METEOR</span>
              </div>

              <div className="eventItem">
                <div className="eventDate">
                  <strong>08</strong><span>SEP</span>
                </div>
                <div className="eventIcon">🪐</div>
                <div className="eventInfo">
                  <strong>Saturn Opposition</strong>
                  <p>Explore Saturn and learn about its orbit.</p>
                </div>
                <span className="eventTag">PLANET</span>
              </div>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;