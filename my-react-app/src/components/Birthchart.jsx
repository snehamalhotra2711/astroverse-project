
import React from "react";
import { Link } from "react-router-dom";
import { useBirthChart } from "../App.jsx";
import "./Birthchart.css";

// Calculate zodiac sign from date of birth
function getZodiacSign(date) {
  const d = new Date(date + "T12:00:00");
  const day = d.getDate();
  const month = d.getMonth() + 1;

  const signs = [
    { name: "Capricorn", start: [12, 22], end: [1, 19] },
    { name: "Aquarius", start: [1, 20], end: [2, 18] },
    { name: "Pisces", start: [2, 19], end: [3, 20] },
    { name: "Aries", start: [3, 21], end: [4, 19] },
    { name: "Taurus", start: [4, 20], end: [5, 20] },
    { name: "Gemini", start: [5, 21], end: [6, 20] },
    { name: "Cancer", start: [6, 21], end: [7, 22] },
    { name: "Leo", start: [7, 23], end: [8, 22] },
    { name: "Virgo", start: [8, 23], end: [9, 22] },
    { name: "Libra", start: [9, 23], end: [10, 22] },
    { name: "Scorpio", start: [10, 23], end: [11, 21] },
    { name: "Sagittarius", start: [11, 22], end: [12, 21] },
  ];

  return signs.find((sign) => {
    const [sm, sd] = sign.start;
    const [em, ed] = sign.end;

    if (sm > em) {
      return (
        (month === sm && day >= sd) ||
        (month === em && day <= ed)
      );
    }

    return (
      (month === sm && day >= sd) ||
      (month === em && day <= ed) ||
      (month > sm && month < em)
    );
  })?.name || "Unknown";
}

// General zodiac interpretations
const readings = {
  Aries: "You are energetic, courageous and naturally confident. You enjoy challenges and often take the lead.",
  Taurus: "You are patient, reliable and practical. You value stability, comfort and meaningful relationships.",
  Gemini: "You are curious, intelligent and communicative. You enjoy learning new things and meeting people.",
  Cancer: "You are caring, emotional and intuitive. Family, security and close relationships are important to you.",
  Leo: "You are confident, creative and ambitious. You enjoy expressing yourself and inspiring others.",
  Virgo: "You are analytical, hardworking and organized. You pay attention to details and prefer practical solutions.",
  Libra: "You value harmony, fairness and relationships. You are diplomatic and appreciate beauty and balance.",
  Scorpio: "You are determined, passionate and observant. You value trust and meaningful connections.",
  Sagittarius: "You are adventurous, optimistic and independent. You enjoy exploring new ideas and experiences.",
  Capricorn: "You are disciplined, responsible and goal-oriented. You value hard work and long-term success.",
  Aquarius: "You are original, independent and imaginative. You enjoy new ideas and thinking differently.",
  Pisces: "You are compassionate, imaginative and sensitive. You often express yourself through creativity and empathy.",
};

export default function Birthchart() {
  const {
    form,
    setForm,
    answer,
    setAnswer,
    loading,
    setLoading,
    error,
    setError,
  } = useBirthChart();

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  // Frontend-only astrology calculation
  function calculateAstrology(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.date ||
      !form.time ||
      !form.place.trim()
    ) {
      setError("Please fill in all birth details.");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    const zodiac = getZodiacSign(form.date);

    const reading = `
Hello ${form.name}!

YOUR ASTROLOGY REPORT

Name: ${form.name}
Date of Birth: ${form.date}
Time of Birth: ${form.time}
Birth City: ${form.place}

YOUR ZODIAC SIGN: ${zodiac}

PERSONALITY OVERVIEW
${readings[zodiac]}

CAREER AND EDUCATION
Your personality suggests that consistency, learning and dedication can help you grow. Focus on developing your strengths and exploring opportunities that interest you.

LOVE AND RELATIONSHIPS
Build relationships through honesty, communication and mutual respect. Give yourself time to understand your emotions and the people around you.

FINANCIAL GUIDANCE
Develop healthy saving habits, plan your expenses and make thoughtful financial decisions.

LIFE GUIDANCE
Believe in your abilities, continue learning and maintain a positive approach towards challenges.

YOUR COSMIC MESSAGE
Your journey is unique. Use your strengths, follow your goals and create your own opportunities.

Note: This is a general Sun-sign interpretation based on your date of birth, not a calculated planetary birth chart.
    `;

    setAnswer(reading.trim());
    setLoading(false);
  }

  return (
    <main className="birthChartPage">
      <div className="birthChartContainer">

        <Link to="/" className="backLink">
          ← Back to Home
        </Link>

        <header className="birthChartHeader">
          <p className="eyebrow">YOUR COSMIC JOURNEY</p>

          <h1>Astrology Calculator</h1>

          <p>
            Discover your zodiac sign and personalized
            astrology reading using your birth details.
          </p>
        </header>

        <section className="birthChartCard">

          <div className="ai-robot">
            <img
              src="/ai-robot.png"
              alt="AstroVerse Robot"
            />

            <p>
              {answer
                ? "Your astrology report is ready!"
                : "Welcome! Let's discover your zodiac sign."}
            </p>
          </div>

          <h2>01 — Your Birth Details</h2>

          <form onSubmit={calculateAstrology}>

            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />

            <label htmlFor="date">Date of birth</label>
            <input
              id="date"
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />

            <label htmlFor="time">Time of birth</label>
            <input
              id="time"
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            />

            <label htmlFor="place">Birth city</label>
            <input
              id="place"
              name="place"
              value={form.place}
              onChange={handleChange}
              placeholder="e.g. Ludhiana, India"
              required
            />

            <button
              type="submit"
              className="submitButton"
              disabled={loading}
            >
              ✦ Calculate My Astrology
            </button>

          </form>

          {error && (
            <p className="aiError" role="alert">
              {error}
            </p>
          )}

          {answer && (
            <section className="astrologyAnswer">
              <h2>✦ Your Personalized Astrology Report</h2>

              <div className="aiResponseText">
                {answer.split("\n").map((line, index) => (
                  <p key={index}>
                    {line || "\u00A0"}
                  </p>
                ))}
              </div>

              <p className="disclaimer">
                Astrology is for reflection and entertainment.
                This report is a general zodiac interpretation,
                not a scientifically verified prediction.
              </p>
            </section>
          )}

        </section>

        <footer className="birthChartFooter">
          <p>ASTROVERSE • SPACE • ASTROLOGY • YOU</p>
        </footer>

      </div>
    </main>
  );
}
