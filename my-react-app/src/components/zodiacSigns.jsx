import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./zodiacSigns.css";

// Stable empty array prevents Redux selector warnings
const EMPTY_SIGNS = [];

function ZodiacSigns() {
  const navigate = useNavigate();

  // Safely get zodiac signs from Redux
  const signs = useSelector(
    (state) => state.zodiac?.signs ?? EMPTY_SIGNS
  );

  const [search, setSearch] = useState("");
  const [element, setElement] = useState("All");

  // Search and filter zodiac signs
  const filteredSigns = signs.filter((sign) => {
    const matchesSearch = (sign.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesElement =
      element === "All" || sign.element === element;

    return matchesSearch && matchesElement;
  });

  return (
    <div className="zodiac-page">
      <div className="zodiac-container">
        <button
          className="zodiac-back"
          onClick={() => navigate("/astrology/horoscope")}
        >
          ← Back to Astrology
        </button>

        <header className="zodiac-header">
          <p className="zodiac-subtitle">
            ASTROVERSE • SPACE • ASTROLOGY • YOU
          </p>

          <h1>✨ Zodiac Signs</h1>

          <p>
            Explore the 12 signs of the zodiac and discover
            their elements and cosmic characteristics.
          </p>
        </header>

        <section className="zodiac-controls">
          <input
            type="search"
            placeholder="Search zodiac signs..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search zodiac signs"
          />

          <select
            value={element}
            onChange={(event) => setElement(event.target.value)}
            aria-label="Filter zodiac signs by element"
          >
            <option value="All">All Elements</option>
            <option value="Fire">Fire</option>
            <option value="Earth">Earth</option>
            <option value="Air">Air</option>
            <option value="Water">Water</option>
          </select>
        </section>

        <p className="zodiac-count">
          Showing {filteredSigns.length} zodiac signs
        </p>

        <section className="zodiac-grid">
          {filteredSigns.map((sign, index) => (
            <article
              className="zodiac-card"
              key={sign.name || index}
            >
              <div className="zodiac-symbol">
                {sign.symbol}
              </div>

              <h2>{sign.name}</h2>

              <p className="zodiac-date">{sign.date}</p>

              {sign.element && (
                <span className="zodiac-element">
                  {sign.element} Element
                </span>
              )}

              {sign.description && (
                <p className="zodiac-description">
                  {sign.description}
                </p>
              )}
            </article>
          ))}
        </section>

        {filteredSigns.length === 0 && (
          <div className="zodiac-empty">
            <h2>No signs found</h2>

            <p>
              {signs.length === 0
                ? "No zodiac signs are available in the Redux store yet."
                : "Try another name or select a different element."}
            </p>

            <button
              onClick={() => {
                setSearch("");
                setElement("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ZodiacSigns;
