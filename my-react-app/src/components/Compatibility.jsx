
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./Compatibility.css";

// Optional: connect your existing context here when available.
// import { UserContext } from "../App.jsx";

const zodiacSigns = [
  { name: "Aries", symbol: "♈", element: "Fire", start: [3, 21], end: [4, 19] },
  { name: "Taurus", symbol: "♉", element: "Earth", start: [4, 20], end: [5, 20] },
  { name: "Gemini", symbol: "♊", element: "Air", start: [5, 21], end: [6, 20] },
  { name: "Cancer", symbol: "♋", element: "Water", start: [6, 21], end: [7, 22] },
  { name: "Leo", symbol: "♌", element: "Fire", start: [7, 23], end: [8, 22] },
  { name: "Virgo", symbol: "♍", element: "Earth", start: [8, 23], end: [9, 22] },
  { name: "Libra", symbol: "♎", element: "Air", start: [9, 23], end: [10, 22] },
  { name: "Scorpio", symbol: "♏", element: "Water", start: [10, 23], end: [11, 21] },
  { name: "Sagittarius", symbol: "♐", element: "Fire", start: [11, 22], end: [12, 21] },
  { name: "Capricorn", symbol: "♑", element: "Earth", start: [12, 22], end: [1, 19] },
  { name: "Aquarius", symbol: "♒", element: "Air", start: [1, 20], end: [2, 18] },
  { name: "Pisces", symbol: "♓", element: "Water", start: [2, 19], end: [3, 20] },
];

const compatibilityMatrix = {
  Aries:       { Aries: 82, Taurus: 65, Gemini: 90, Cancer: 60, Leo: 95, Virgo: 68, Libra: 88, Scorpio: 70, Sagittarius: 96, Capricorn: 62, Aquarius: 91, Pisces: 64 },
  Taurus:      { Aries: 65, Taurus: 90, Gemini: 62, Cancer: 91, Leo: 70, Virgo: 95, Libra: 78, Scorpio: 94, Sagittarius: 58, Capricorn: 96, Aquarius: 55, Pisces: 92 },
  Gemini:      { Aries: 90, Taurus: 62, Gemini: 88, Cancer: 68, Leo: 91, Virgo: 76, Libra: 94, Scorpio: 58, Sagittarius: 89, Capricorn: 55, Aquarius: 96, Pisces: 65 },
  Cancer:      { Aries: 60, Taurus: 91, Gemini: 68, Cancer: 92, Leo: 72, Virgo: 89, Libra: 65, Scorpio: 96, Sagittarius: 55, Capricorn: 90, Aquarius: 52, Pisces: 97 },
  Leo:         { Aries: 95, Taurus: 70, Gemini: 91, Cancer: 72, Leo: 94, Virgo: 65, Libra: 90, Scorpio: 68, Sagittarius: 96, Capricorn: 62, Aquarius: 88, Pisces: 70 },
  Virgo:       { Aries: 68, Taurus: 95, Gemini: 76, Cancer: 89, Leo: 65, Virgo: 93, Libra: 72, Scorpio: 91, Sagittarius: 61, Capricorn: 97, Aquarius: 64, Pisces: 88 },
  Libra:       { Aries: 88, Taurus: 78, Gemini: 94, Cancer: 65, Leo: 90, Virgo: 72, Libra: 92, Scorpio: 74, Sagittarius: 91, Capricorn: 68, Aquarius: 95, Pisces: 79 },
  Scorpio:     { Aries: 70, Taurus: 94, Gemini: 58, Cancer: 96, Leo: 68, Virgo: 91, Libra: 74, Scorpio: 94, Sagittarius: 62, Capricorn: 92, Aquarius: 55, Pisces: 98 },
  Sagittarius: { Aries: 96, Taurus: 58, Gemini: 89, Cancer: 55, Leo: 96, Virgo: 61, Libra: 91, Scorpio: 62, Sagittarius: 94, Capricorn: 65, Aquarius: 97, Pisces: 67 },
  Capricorn:   { Aries: 62, Taurus: 96, Gemini: 55, Cancer: 90, Leo: 62, Virgo: 97, Libra: 68, Scorpio: 92, Sagittarius: 65, Capricorn: 95, Aquarius: 67, Pisces: 91 },
  Aquarius:    { Aries: 91, Taurus: 55, Gemini: 96, Cancer: 52, Leo: 88, Virgo: 64, Libra: 95, Scorpio: 55, Sagittarius: 97, Capricorn: 67, Aquarius: 93, Pisces: 63 },
  Pisces:      { Aries: 64, Taurus: 92, Gemini: 65, Cancer: 97, Leo: 70, Virgo: 88, Libra: 79, Scorpio: 98, Sagittarius: 67, Capricorn: 91, Aquarius: 63, Pisces: 96 },
};

const emptyPerson = { name: "", date: "", time: "", place: "" };

function getZodiac(dateString) {
  if (!dateString) return null;

  const [, monthString, dayString] = dateString.split("-");
  const month = Number(monthString);
  const day = Number(dayString);

  return zodiacSigns.find(({ name, start, end }) => {
    const afterStart =
      month > start[0] || (month === start[0] && day >= start[1]);
    const beforeEnd =
      month < end[0] || (month === end[0] && day <= end[1]);

    return name === "Capricorn"
      ? afterStart || beforeEnd
      : afterStart && beforeEnd;
  }) || null;
}

function getElementScore(a, b) {
  if (a === b) return 90;

  const scores = {
    "Fire-Air": 88,
    "Earth-Water": 86,
    "Fire-Water": 62,
    "Fire-Earth": 68,
    "Air-Water": 70,
    "Air-Earth": 74,
  };

  return scores[`${a}-${b}`] ??
    scores[`${b}-${a}`] ??
    70;
}

function getInterpretation(score) {
  if (score >= 90) {
    return {
      title: "Exceptional Compatibility",
      text: "Your signs suggest natural harmony. Mutual respect, trust, and honest communication can help your connection grow.",
    };
  }

  if (score >= 80) {
    return {
      title: "Very Strong Compatibility",
      text: "Your signs suggest a potentially strong connection. Keep building understanding through open communication.",
    };
  }

  if (score >= 70) {
    return {
      title: "Good Compatibility",
      text: "Your differences may offer opportunities to learn from one another. Shared effort and communication matter most.",
    };
  }

  if (score >= 60) {
    return {
      title: "Moderate Compatibility",
      text: "This pairing may require patience and understanding. Discuss expectations and respect each other's differences.",
    };
  }

  return {
    title: "A Connection That Needs Understanding",
    text: "Your signs suggest different styles. Respect, trust, and thoughtful communication are more important than a score.",
  };
}

function Compatibility() {
  const navigate = useNavigate();

  const [person1, setPerson1] = useState({ ...emptyPerson });
  const [person2, setPerson2] = useState({ ...emptyPerson });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const today = new Date().toLocaleDateString("en-CA");

  function updatePerson(setPerson, field, value) {
    setPerson((previous) => ({ ...previous, [field]: value }));
    setResult(null);
    setError("");
  }

  function renderPersonForm(person, setPerson, title, emoji, number) {
    const prefix = `person${number}`;

    return (
      <div className="personCard">
        <div className="personHeader">
          <span aria-hidden="true">{emoji}</span>
          <h2>{title}</h2>
        </div>

        <label htmlFor={`${prefix}-name`}>Full Name</label>
        <input
          id={`${prefix}-name`}
          type="text"
          placeholder="Enter full name"
          value={person.name}
          required
          onChange={(e) => updatePerson(setPerson, "name", e.target.value)}
        />

        <label htmlFor={`${prefix}-date`}>Date of Birth</label>
        <input
          id={`${prefix}-date`}
          type="date"
          max={today}
          value={person.date}
          required
          onChange={(e) => updatePerson(setPerson, "date", e.target.value)}
        />

        <label htmlFor={`${prefix}-time`}>Birth Time</label>
        <input
          id={`${prefix}-time`}
          type="time"
          value={person.time}
          required
          onChange={(e) => updatePerson(setPerson, "time", e.target.value)}
        />

        <label htmlFor={`${prefix}-place`}>Birth Place</label>
        <input
          id={`${prefix}-place`}
          type="text"
          placeholder="City, Country"
          value={person.place}
          required
          onChange={(e) => updatePerson(setPerson, "place", e.target.value)}
        />
      </div>
    );
  }

  function calculateCompatibility(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    for (const [person, label] of [
      [person1, "Person 1"],
      [person2, "Person 2"],
    ]) {
      if (
        !person.name.trim() ||
        !person.date ||
        !person.time ||
        !person.place.trim()
      ) {
        setError(`Please complete every field for ${label}.`);
        return;
      }

      if (person.date > today) {
        setError(`${label}'s birth date cannot be in the future.`);
        return;
      }
    }

    const sign1 = getZodiac(person1.date);
    const sign2 = getZodiac(person2.date);

    if (!sign1 || !sign2) {
      setError("Please enter valid birth dates.");
      return;
    }

    const signScore = compatibilityMatrix[sign1.name][sign2.name];
    const elementScore = getElementScore(sign1.element, sign2.element);
    const score = Math.round(signScore * 0.7 + elementScore * 0.3);

    const sameElement = sign1.element === sign2.element;
    const strengths = sameElement
      ? [
          `Shared ${sign1.element.toLowerCase()} element`,
          "Opportunities to understand each other's approach",
          "Potential to build common goals",
        ]
      : [
          "Different perspectives can complement each other",
          "Opportunity for personal growth",
          "Potential to learn from one another",
        ];

    const challenges = sameElement
      ? [
          "Similar habits may reinforce unhelpful patterns",
          "Make space for individual interests",
          "Talk openly when disagreements arise",
        ]
      : [
          "Different communication styles",
          "Different emotional needs or expectations",
          "Practice listening without assumptions",
        ];

    setResult({
      person1: { ...person1, sign: sign1 },
      person2: { ...person2, sign: sign2 },
      score,
      interpretation: getInterpretation(score),
      strengths,
      challenges,
    });

    window.setTimeout(() => {
      document.getElementById("compatibilityResult")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  return (
    <main className="compatibilityPage">
      <button
        type="button"
        className="backButton"
        onClick={() => navigate("/astrology/horoscope")}
      >
        ← Back to Astrology
      </button>

      <header className="compatibilityHero">
        <div className="heroSymbol" aria-hidden="true">❤️</div>
        <p className="compatibilityEyebrow">ASTROVERSE • TWO SOULS, ONE SKY</p>
        <h1>Cosmic Compatibility</h1>
        <p>
          Explore an astrology-themed comparison of two people's zodiac signs.
        </p>
      </header>

      <form onSubmit={calculateCompatibility}>
        <div className="peopleContainer">
          {renderPersonForm(person1, setPerson1, "Person 1", "👤", 1)}

          <div className="heartDivider" aria-hidden="true">❤️</div>

          {renderPersonForm(person2, setPerson2, "Person 2", "👤", 2)}
        </div>

        {error && (
          <p className="compatibilityError" role="alert">
            {error}
          </p>
        )}

        <div className="calculateContainer">
          <button className="calculateButton" type="submit">
            ✨ Calculate Compatibility
          </button>
          <p>
            Complete both profiles to see your zodiac comparison.
          </p>
        </div>
      </form>

      {result && (
        <section
          id="compatibilityResult"
          className="compatibilityResult"
          aria-live="polite"
        >
          <div className="resultTitle">
            <span>YOUR COSMIC CONNECTION</span>
            <h2>{result.interpretation.title}</h2>
          </div>

          <div className="scoreCard">
            <div className="scoreCircle">
              <strong>{result.score}%</strong>
              <span>Astrology score</span>
            </div>
            <div className="scoreDescription">
              <h3>
                {result.person1.name} ❤️ {result.person2.name}
              </h3>
              <p>{result.interpretation.text}</p>
            </div>
          </div>

          <div className="zodiacComparison">
            {[result.person1, result.person2].map((person, index) => (
              <React.Fragment key={`${person.name}-${index}`}>
                {index === 1 && (
                  <div className="connectionSymbol" aria-hidden="true">💫</div>
                )}
                <article className="zodiacPerson">
                  <span className="bigSymbol">{person.sign.symbol}</span>
                  <h3>{person.name}</h3>
                  <strong>{person.sign.name}</strong>
                  <span>{person.sign.element} element</span>
                  <small>Born: {person.date}</small>
                </article>
              </React.Fragment>
            ))}
          </div>

          <div className="analysisGrid">
            <article className="analysisCard">
              <div className="analysisIcon" aria-hidden="true">💖</div>
              <h3>Potential Strengths</h3>
              {result.strengths.map((item) => (
                <p className="analysisItem" key={item}>✓ {item}</p>
              ))}
            </article>

            <article className="analysisCard">
              <div className="analysisIcon" aria-hidden="true">🌙</div>
              <h3>Things to Discuss</h3>
              {result.challenges.map((item) => (
                <p className="analysisItem" key={item}>• {item}</p>
              ))}
            </article>
          </div>

          <div className="astrologyNote">
            <strong>✦ Astrology Insight</strong>
            <p>
              This percentage is based on a custom zodiac scoring table,
              not a scientific or personalized prediction. Real relationships
              depend on communication, respect, trust, and shared choices.
            </p>
          </div>

          <button
            type="button"
            className="calculateButton"
            onClick={() => {
              setPerson1({ ...emptyPerson });
              setPerson2({ ...emptyPerson });
              setResult(null);
              setError("");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Start New Comparison
          </button>
        </section>
      )}
    </main>
  );
}

export default Compatibility;
