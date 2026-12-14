import React from "react";
import { useNavigate } from "react-router-dom";

function Astrology() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <header style={styles.header}>

        <button
          style={styles.logo}
          onClick={() => navigate("/")}
        >
          <div style={styles.logoIcon}>
            🌌
          </div>

          <div>
            <h1 style={styles.logoTitle}>
              ASTRO<span>VERS</span>
            </h1>

            <small style={styles.logoSubtitle}>
              SPACE • ASTROLOGY • YOU
            </small>
          </div>
        </button>

        <button
          style={styles.backButton}
          onClick={() => navigate("/")}
        >
          ← Home
        </button>

      </header>


      {/* MAIN */}
      <main style={styles.main}>

        <div style={styles.badge}>
          ✦ ASTROLOGY UNIVERSE
        </div>

        <h1 style={styles.title}>
          Discover Your
          <br />
          <span>Cosmic Journey</span>
        </h1>

        <p style={styles.description}>
          Explore astrology through your zodiac sign,
          daily horoscope, birth chart and cosmic
          compatibility.
        </p>


        {/* ASTROLOGY CARDS */}
        <div style={styles.grid}>

          {/* DAILY HOROSCOPE */}
          <button
            style={styles.card}
            onClick={() =>
              navigate("/astrology/horoscope")
            }
          >
            <div style={styles.icon}>
              ✨
            </div>

            <h2>
              Daily Horoscope
            </h2>

            <p>
              Discover what the stars have
              in store for you today.
            </p>

            <span style={styles.cardLink}>
              Explore →
            </span>
          </button>


          {/* ZODIAC */}
          <button
            style={styles.card}
            onClick={() =>
              navigate("/astrology/zodiac")
            }
          >
            <div style={styles.icon}>
              ♈
            </div>

            <h2>
              Zodiac Signs
            </h2>

            <p>
              Learn about all 12 zodiac signs
              and their characteristics.
            </p>

            <span style={styles.cardLink}>
              Explore →
            </span>
          </button>


          {/* BIRTH CHART */}
          <button
            style={styles.card}
            onClick={() =>
              navigate("/astrology/birth-chart")
            }
          >
            <div style={styles.icon}>
              🌙
            </div>

            <h2>
              Birth Chart
            </h2>

            <p>
              Enter your birth information and
              explore your cosmic chart.
            </p>

            <span style={styles.cardLink}>
              Create Chart →
            </span>
          </button>


          {/* COMPATIBILITY */}
          <button
            style={styles.card}
            onClick={() =>
              navigate("/astrology/compatibility")
            }
          >
            <div style={styles.icon}>
              ❤️
            </div>

            <h2>
              Compatibility
            </h2>

            <p>
              Discover the cosmic compatibility
              between two zodiac signs.
            </p>

            <span style={styles.cardLink}>
              Check →
            </span>
          </button>

        </div>

      </main>

    </div>
  );
}


const styles = {

  page: {
    minHeight: "100vh",
    width: "100%",
    background:
      "radial-gradient(circle at 20% 10%, #241052 0%, #09051c 35%, #02030d 75%)",
    color: "white",
    paddingBottom: "80px",
    boxSizing: "border-box",
  },


  header: {
    width: "100%",
    minHeight: "80px",
    padding: "18px 5%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxSizing: "border-box",
    borderBottom:
      "1px solid rgba(255,255,255,0.08)",
    background:
      "rgba(3,7,25,0.75)",
    backdropFilter: "blur(18px)",
  },


  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "white",
    cursor: "pointer",
    padding: "0",
  },


  logoIcon: {
    width: "42px",
    height: "42px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    fontSize: "22px",
    background:
      "linear-gradient(135deg,#4f46e5,#9333ea)",
    boxShadow:
      "0 0 25px rgba(99,102,241,0.6)",
  },


  logoTitle: {
    margin: 0,
    fontSize: "19px",
    letterSpacing: "2px",
    color: "#ffffff",
  },


  logoSubtitle: {
    display: "block",
    marginTop: "4px",
    color: "#64748b",
    fontSize: "8px",
    letterSpacing: "1.5px",
  },


  backButton: {
    padding: "10px 18px",
    borderRadius: "25px",
    border:
      "1px solid rgba(139,92,246,0.4)",
    background:
      "rgba(139,92,246,0.12)",
    color: "white",
    cursor: "pointer",
  },


  main: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "100px 30px",
    textAlign: "center",
  },


  badge: {
    display: "inline-block",
    padding: "9px 17px",
    borderRadius: "30px",
    border:
      "1px solid rgba(139,92,246,0.35)",
    background:
      "rgba(139,92,246,0.1)",
    color: "#c4b5fd",
    fontSize: "11px",
    letterSpacing: "2px",
  },


  title: {
    marginTop: "30px",
    fontSize: "clamp(45px,6vw,75px)",
    lineHeight: "1.05",
    letterSpacing: "-3px",
    fontWeight: "800",
  },


  description: {
    maxWidth: "650px",
    margin: "25px auto",
    color: "#94a3b8",
    lineHeight: "1.8",
    fontSize: "15px",
  },


  grid: {
    marginTop: "65px",
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(230px,1fr))",
    gap: "20px",
  },


  card: {
    minHeight: "280px",
    padding: "30px",
    textAlign: "left",
    borderRadius: "22px",
    border:
      "1px solid rgba(255,255,255,0.09)",
    background:
      "rgba(255,255,255,0.035)",
    color: "white",
    cursor: "pointer",
    transition: "0.3s",
  },


  icon: {
    fontSize: "42px",
    marginBottom: "20px",
  },


  cardLink: {
    display: "inline-block",
    marginTop: "15px",
    color: "#a78bfa",
    fontSize: "13px",
  },

};

export default Astrology;