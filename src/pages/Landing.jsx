import React from "react";
import { useNavigate } from "react-router";
import "../styles/landing.css";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="circle-decor"></div>
        <div className="circle-decor circle-decor-2"></div>
        <div className="hero-inner">
          <h1>🎟️ TicketApp</h1>
          <p>Manage and track your tickets effortlessly across devices.</p>
          <div className="cta-buttons">
            <button onClick={() => navigate("/login")} className="btn login">
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="btn register"
            >
              Get Started
            </button>
          </div>
        </div>
        {/* Wavy Background */}
        <div className="wave-container">
          <svg
            className="wave"
            viewBox="0 0 1440 320"
            role="img"
            aria-labelledby="waveTitle"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id="waveTitle">Decorative wave background</title>
            <path
              fill="#1e293b"
              fillOpacity="1"
              d="M0,224L60,218.7C120,213,240,203,360,176C480,149,600,107,720,122.7C840,139,960,213,1080,229.3C1200,245,1320,203,1380,181.3L1440,160L1440,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>🎫 Create Tickets</h3>
          <p>Easily create and manage your tickets in just a few clicks.</p>
        </div>
        <div className="feature-card">
          <h3>📊 Track Progress</h3>
          <p>Monitor open, in-progress, and closed tickets effortlessly.</p>
        </div>
        <div className="feature-card">
          <h3>🔐 Secure Access</h3>
          <p>Your sessions are protected and auto-expire after 5 minutes.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 TicketApp. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Landing;
