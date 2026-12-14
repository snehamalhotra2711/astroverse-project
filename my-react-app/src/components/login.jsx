
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ login }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !cleanEmail || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (typeof login !== "function") {
      setError("Login setup is missing. Please check App.jsx.");
      return;
    }

    login({
      name: cleanName,
      email: cleanEmail
    });

    navigate("/dashboard");
  };

  return (
    <div className="loginPage">
      <div className="loginStars"></div>
      <div className="loginStars stars2"></div>
      <div className="loginStars stars3"></div>

      <div className="loginPlanet planetOne"></div>
      <div className="loginPlanet planetTwo"></div>

      <div className="loginCard">
        <div className="loginLogo">🚀</div>

        <h1>
          ASTRO<span>VERSE</span>
        </h1>

        <p className="loginSubtitle">
          SPACE • ASTROLOGY • YOU
        </p>

        <div className="loginDivider">
          <span>✦</span>
        </div>

        <h2>Welcome, Explorer 🌌</h2>

        <p className="loginDescription">
          Sign in and begin your journey through space,
          stars, planets, and astrology.
        </p>

        <form onSubmit={handleLogin}>
          <div className="inputGroup">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              autoComplete="name"
              required
            />
          </div>

          <div className="inputGroup">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              autoComplete="email"
              required
            />
          </div>

          <div className="inputGroup">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <p className="formError" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="loginSubmit">
            🚀 Enter Astroverse
            <span className="buttonArrow">→</span>
          </button>
        </form>

        <div className="loginBottom">
          ✦ YOUR COSMIC JOURNEY STARTS HERE ✦
        </div>

        <div className="loginFeatures">
          <div>
            <span>🌌</span>
            <p>Explore Space</p>
          </div>

          <div>
            <span>🔭</span>
            <p>Discover Stars</p>
          </div>

          <div>
            <span>♈</span>
            <p>Explore Astrology</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
