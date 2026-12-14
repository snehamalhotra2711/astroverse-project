import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from "react-router-dom";

import {
  configureStore,
  createSlice,
} from "@reduxjs/toolkit";

import {
  Provider,
  useDispatch,
  useSelector,
} from "react-redux";

import SpaceBackground from "./components/spacebackground.jsx";
import Dashboard from "./components/Dashboard.jsx";
import ExploreSpace from "./components/Explorespace.jsx";
import SkyMap from "./components/skymap.jsx";
import Nasa from "./components/Nasa.jsx";
import Astrology from "./components/Astrology.jsx";
import DailyHoroscope from "./components/Dailyhoroscope.jsx";
import ZodiacSigns from "./components/zodiacSigns.jsx";
import Birthchart from "./components/Birthchart.jsx";
import Compatibility from "./components/Compatibility.jsx";
import Login from "./components/Login.jsx";

import "./App.css";

// ========================================
// USER CONTEXT
// ========================================

const UserContext = createContext(null);

function useUser() {
  return useContext(UserContext);
}

// ========================================
// BIRTH CHART CONTEXT
// ========================================

const BirthChartContext = createContext(null);

export function useBirthChart() {
  const context = useContext(BirthChartContext);

  if (!context) {
    throw new Error(
      "useBirthChart must be used inside BirthChartContext.Provider"
    );
  }

  return context;
}

// ========================================
// REDUX TOOLKIT - FAVORITES
// ========================================

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: [],
  reducers: {
    addFavorite: (state, action) => {
      if (!state.includes(action.payload)) {
        state.push(action.payload);
      }
    },

    removeFavorite: (state, action) => {
      return state.filter(
        (item) => item !== action.payload
      );
    },
  },
});

const {
  addFavorite,
  removeFavorite,
} = favoritesSlice.actions;

const store = configureStore({
  reducer: {
    favorites: favoritesSlice.reducer,
  },
});
// ========================================
// DAILY PERSONALIZED MESSAGE
// ========================================

const zodiacMessages = {
  Aries: {
    message: "Take the lead and trust your courage today.",
    tip: "Start something you have been postponing.",
    affirmation: "I am brave, confident, and unstoppable.",
  },
  Taurus: {
    message: "Slow down and appreciate the good things.",
    tip: "Make time for yourself and your peace.",
    affirmation: "I deserve stability, peace, and happiness.",
  },
  Gemini: {
    message: "Your curiosity can open new doors today.",
    tip: "Learn something new or start a conversation.",
    affirmation: "My mind is creative and full of ideas.",
  },
  Cancer: {
    message: "Listen to your emotions and trust yourself.",
    tip: "Spend quality time with someone you love.",
    affirmation: "I am worthy of love and understanding.",
  },
  Leo: {
    message: "Let your confidence and creativity shine.",
    tip: "Share your ideas without doubting yourself.",
    affirmation: "I shine brightly and believe in myself.",
  },
  Virgo: {
    message: "Small, consistent steps can create big results.",
    tip: "Focus on one important task at a time.",
    affirmation: "I am capable, focused, and growing.",
  },
  Libra: {
    message: "Choose balance instead of unnecessary stress.",
    tip: "Give yourself time before making decisions.",
    affirmation: "I welcome harmony and positive energy.",
  },
  Scorpio: {
    message: "Trust your inner strength through change.",
    tip: "Release what you cannot control.",
    affirmation: "I am strong, resilient, and powerful.",
  },
  Sagittarius: {
    message: "Stay open to new ideas and opportunities.",
    tip: "Try something outside your usual routine.",
    affirmation: "I welcome growth and new experiences.",
  },
  Capricorn: {
    message: "Your dedication can move you closer to your goals.",
    tip: "Make a practical plan for your next step.",
    affirmation: "I build my future with patience and effort.",
  },
  Aquarius: {
    message: "Your unique perspective is worth sharing.",
    tip: "Think creatively and trust your originality.",
    affirmation: "My individuality is my strength.",
  },
  Pisces: {
    message: "Give your imagination room to grow.",
    tip: "Take a quiet moment to recharge.",
    affirmation: "I trust my creativity and intuition.",
  },
};

function DailyPersonalizedMessage() {
  const [zodiac, setZodiac] = useState("Aries");

  const [messageIndex, setMessageIndex] = useState(0);

  const signs = Object.keys(zodiacMessages);
  const selectedMessage = zodiacMessages[zodiac];

  function refreshMessage() {
    setMessageIndex((previous) => previous + 1);
  }

  return (
    <section className="daily-message-section">
      <div className="daily-message-card">
        <div className="daily-message-header">
          <div>
            <span className="daily-message-badge">
              ✨ YOUR DAILY COSMIC MOMENT
            </span>

            <h2>Today's Personal Message</h2>

            <p className="daily-message-subtitle">
              A little inspiration for your journey.
            </p>
          </div>

          <span className="daily-message-date">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

        <label
          className="daily-zodiac-label"
          htmlFor="daily-zodiac"
        >
          Choose your zodiac sign
        </label>

        <select
          id="daily-zodiac"
          className="daily-zodiac-select"
          value={zodiac}
          onChange={(event) => {
            setZodiac(event.target.value);
            setMessageIndex(0);
          }}
        >
          {signs.map((sign) => (
            <option key={sign} value={sign}>
              {sign}
            </option>
          ))}
        </select>

        <div
          className="daily-message-bubble"
          key={`${zodiac}-${messageIndex}`}
        >
          <span className="daily-message-star">✦</span>

          <h3>{zodiac}</h3>

          <p>{selectedMessage.message}</p>
        </div>

        <div className="daily-message-tip">
          <strong>🌠 Cosmic tip</strong>
          <p>{selectedMessage.tip}</p>
        </div>

        <div className="daily-affirmation">
          <strong>💜 Daily affirmation</strong>
          <p>{selectedMessage.affirmation}</p>
        </div>

        <button
          className="daily-message-refresh"
          onClick={refreshMessage}
        >
          ✨ Refresh inspiration
        </button>

        <p className="daily-message-disclaimer">
          For inspiration and entertainment. Horoscope
          messages are not scientific predictions.
        </p>
      </div>
    </section>
  );
}

// ========================================
// HOME PAGE
// ========================================

function Home() {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites
  );

  const [spaceOpen, setSpaceOpen] = useState(false);
  const [astrologyOpen, setAstrologyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  function handleSearch(event) {
    event.preventDefault();

    const query = search.trim().toLowerCase();

    if (!query) return;

    if (query.includes("horoscope")) {
      navigate("/astrology/horoscope");
    } else if (query.includes("zodiac")) {
      navigate("/astrology/zodiac");
    } else if (query.includes("nasa")) {
      navigate("/nasa");
    } else if (
      query.includes("sky") ||
      query.includes("map")
    ) {
      navigate("/skymap");
    } else if (
      query.includes("birth") ||
      query.includes("chart")
    ) {
      navigate("/astrology/birth-chart");
    } else if (query.includes("compatibility")) {
      navigate("/astrology/compatibility");
    } else if (query.includes("astrology")) {
      navigate("/astrology");
    } else {
      navigate("/explore-space");
    }

    setSearch("");
    setSearchOpen(false);
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="home-page">
      <SpaceBackground />

      <nav className="navbar">
        <Link to="/" className="logo">
          ✦ ASTROVERSE
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div
          className={`nav-links ${
            mobileOpen ? "active" : ""
          }`}
        >
          <Link to="/">Home</Link>

          <div className="nav-dropdown">
            <button
              onClick={() => {
                setSpaceOpen(!spaceOpen);
                setAstrologyOpen(false);
              }}
            >
              Space ▾
            </button>

            {spaceOpen && (
              <div className="dropdown-menu">
                <Link to="/explore-space">
                  Explore Space
                </Link>
                <Link to="/skymap">Sky Map</Link>
                <Link to="/nasa">NASA Explorer</Link>
              </div>
            )}
          </div>

          <div className="nav-dropdown">
            <button
              onClick={() => {
                setAstrologyOpen(!astrologyOpen);
                setSpaceOpen(false);
              }}
            >
              Astrology ▾
            </button>

            {astrologyOpen && (
              <div className="dropdown-menu">
                <Link to="/astrology">
                  Astrology Home
                </Link>
                <Link to="/astrology/horoscope">
                  Daily Horoscope
                </Link>
                <Link to="/astrology/zodiac">
                  Zodiac Signs
                </Link>
                <Link to="/astrology/birth-chart">
                  Birth Chart
                </Link>
                <Link to="/astrology/compatibility">
                  Compatibility
                </Link>
              </div>
            )}
          </div>

          <Link to="/favorites">
            Favorites ({favorites.length})
          </Link>

          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}

          <button
            className="search-toggle"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle search"
          >
            🔍
          </button>
        </div>
      </nav>

      {searchOpen && (
        <form
          className="search-bar"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search space, NASA, zodiac..."
          />
          <button type="submit">Search</button>
        </form>
      )}

      <section className="hero">
        <div className="hero-content">
          <span className="welcome-badge">
            ✦ WELCOME TO ASTROVERSE
          </span>

          <h1>
            Explore Beyond.
            <br />
            <span>Discover Within.</span>
          </h1>

          <p>
            Journey through the universe, explore distant
            galaxies, and discover the mysteries of your
            zodiac with AstroVerse.
          </p>

          <div className="hero-buttons">
            <Link
              to="/explore-space"
              className="primary-btn"
            >
              Explore Space 🚀
            </Link>

            <Link
              to="/astrology"
              className="secondary-btn"
            >
              Discover Astrology ✨
            </Link>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h2>∞</h2>
          <p>Worlds to Explore</p>
        </div>
        <div className="stat-card">
          <h2>88</h2>
          <p>Constellations</p>
        </div>
        <div className="stat-card">
          <h2>12</h2>
          <p>Zodiac Signs</p>
        </div>
        <div className="stat-card">
          <h2>9</h2>
          <p>Planets in Astrology</p>
        </div>
      </section>
      
      <DailyPersonalizedMessage />

      <section className="features">
        <div className="section-heading">
          <span>YOUR UNIVERSE AWAITS</span>
          <h2>Explore the Cosmos</h2>
          <p>
            Everything you need to explore space and
            understand the stars.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🪐</div>
            <h3>Explore Space</h3>
            <p>
              Discover planets, galaxies, nebulae, and
              fascinating cosmic objects.
            </p>
            <Link to="/explore-space">
              Explore More →
            </Link>
            <button
              onClick={() =>
                dispatch(addFavorite("Space Exploration"))
              }
            >
              ⭐ Save Favorite
            </button>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌌</div>
            <h3>Interactive Sky Map</h3>
            <p>
              Explore constellations and learn about
              objects in the night sky.
            </p>
            <Link to="/skymap">
              Open Sky Map →
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>NASA Explorer</h3>
            <p>
              Discover space missions, astronomy images,
              and NASA discoveries.
            </p>
            <Link to="/nasa">
              Discover NASA →
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">♈</div>
            <h3>Daily Horoscope</h3>
            <p>
              Explore zodiac signs and read your daily
              horoscope.
            </p>
            <Link to="/astrology/horoscope">
              Read Horoscope →
            </Link>
            <button
              onClick={() =>
                dispatch(addFavorite("Astrology"))
              }
            >
              ⭐ Save Favorite
            </button>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Birth Chart</h3>
            <p>
              Explore birth charts and astrological
              placements.
            </p>
            <Link to="/astrology/birth-chart">
              Create Birth Chart →
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💫</div>
            <h3>Compatibility</h3>
            <p>
              Explore zodiac compatibility and relationship
              insights.
            </p>
            <Link to="/astrology/compatibility">
              Check Compatibility →
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <h2>✦ ASTROVERSE</h2>
        <p>SPACE • ASTROLOGY • YOU</p>
        <p>
          Explore beyond the stars and discover within.
        </p>
        <p>
          © {new Date().getFullYear()} AstroVerse.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

// ========================================
// LOGIN PAGE
// ========================================

function LoginPage() {
  const { login } = useUser();

  return <Login login={login} />;
}

// ========================================
// FAVORITES PAGE
// ========================================

function FavoritesPage() {
  const favorites = useSelector(
    (state) => state.favorites
  );

  const dispatch = useDispatch();

  return (
    <div className="favorites-page">
      <SpaceBackground />

      <div className="favorites-content">
        <h1>⭐ My Favorites</h1>
        <p>Your saved AstroVerse sections.</p>

        <Link to="/">← Back to Home</Link>

        {favorites.length === 0 ? (
          <p>No favorites saved yet.</p>
        ) : (
          <div className="favorites-list">
            {favorites.map((item) => (
              <div className="favorite-item" key={item}>
                <span>{item}</span>
                <button
                  onClick={() =>
                    dispatch(removeFavorite(item))
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ========================================
// 404 PAGE
// ========================================

function NotFound() {
  return (
    <div className="not-found">
      <SpaceBackground />
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        Looks like you've wandered into an unknown galaxy.
      </p>
      <Link to="/">Return Home</Link>
    </div>
  );
}

// ========================================
// ROUTES
// ========================================

function AppRoutes() {
  const { user, logout } = useUser();

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LoginPage />
          )
        }
      />

      <Route
        path="/dashboard"
        element={
          user ? (
            <Dashboard user={user} logout={logout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/explore-space"
        element={<ExploreSpace />}
      />

      <Route path="/skymap" element={<SkyMap />} />

      <Route path="/nasa" element={<Nasa />} />

      <Route
        path="/astrology"
        element={<Astrology />}
      />

      <Route
        path="/astrology/horoscope"
        element={<DailyHoroscope />}
      />

      <Route
        path="/astrology/zodiac"
        element={<ZodiacSigns />}
      />

      <Route
        path="/astrology/birth-chart"
        element={<Birthchart />}
      />

      <Route
        path="/astrology/compatibility"
        element={<Compatibility />}
      />

      <Route
        path="/favorites"
        element={<FavoritesPage />}
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

// ========================================
// MAIN APP
// ========================================

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const savedUser =
        localStorage.getItem("astroverseUser");

      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // Birth Chart state
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    place: "",
  });

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      localStorage.setItem(
        "astroverseUser",
        JSON.stringify(user)
      );
    } else {
      localStorage.removeItem("astroverseUser");
    }
  }, [user]);

  function login(userData) {
    setUser(userData);
  }

  function logout() {
    setUser(null);
  }

  return (
    <Provider store={store}>
      <UserContext.Provider
        value={{ user, login, logout, setUser }}
      >
        <BirthChartContext.Provider
          value={{
            form,
            setForm,
            question,
            setQuestion,
            answer,
            setAnswer,
            loading,
            setLoading,
            error,
            setError,
          }}
        >
          <AppRoutes />
        </BirthChartContext.Provider>
      </UserContext.Provider>
    </Provider>
  );
}