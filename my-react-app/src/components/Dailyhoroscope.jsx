import React from "react";
import { useNavigate } from "react-router-dom";

function DailyHoroscope() {

  const navigate = useNavigate();

  const zodiacSigns = [
    "♈ Aries",
    "♉ Taurus",
    "♊ Gemini",
    "♋ Cancer",
    "♌ Leo",
    "♍ Virgo",
    "♎ Libra",
    "♏ Scorpio",
    "♐ Sagittarius",
    "♑ Capricorn",
    "♒ Aquarius",
    "♓ Pisces"
  ];

  const handleSignClick = (sign) => {
    alert(
      `${sign}\n\nDaily horoscope will appear here.`
    );
  };

  return (

    <div style={styles.page}>

      {/* BACK BUTTON */}

      <button
        style={styles.back}
        onClick={() => navigate("/astrology")}
      >
        ← Back to Astrology
      </button>


      {/* TITLE */}

      <h1 style={styles.title}>
        ✨ Daily Horoscope
      </h1>


      <p style={styles.subtitle}>
        Select your zodiac sign to explore your
        daily horoscope.
      </p>


      {/* ZODIAC GRID */}

      <div style={styles.grid}>

        {zodiacSigns.map((sign) => (

          <button
            key={sign}
            style={styles.card}
            onClick={() =>
              handleSignClick(sign)
            }
          >
            {sign}
          </button>

        ))}

      </div>

    </div>
  );
}


/* =====================================================
   STYLES
===================================================== */

const styles = {

  page: {
    minHeight: "100vh",

    background:
      "radial-gradient(circle at top, #241052, #02030d)",

    color: "white",

    padding: "40px",

    textAlign: "center",

    boxSizing: "border-box"
  },


  back: {
    padding: "10px 20px",

    borderRadius: "20px",

    border: "none",

    cursor: "pointer",

    marginBottom: "40px",

    fontSize: "15px"
  },


  title: {
    fontSize: "48px",

    marginBottom: "10px"
  },


  subtitle: {
    color: "#c7c9e8",

    fontSize: "18px",

    marginBottom: "30px"
  },


  grid: {
    maxWidth: "900px",

    margin: "40px auto",

    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit, minmax(180px, 1fr))",

    gap: "20px"
  },


  card: {
    padding: "30px",

    borderRadius: "20px",

    border:
      "1px solid rgba(255,255,255,0.15)",

    background:
      "rgba(255,255,255,0.07)",

    color: "white",

    fontSize: "18px",

    cursor: "pointer",

    transition: "0.3s"
  }

};


export default DailyHoroscope;