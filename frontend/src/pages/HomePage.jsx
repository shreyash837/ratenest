import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { useAuth } from "../context/AuthContext";
import { PANEL_BY_ROLE } from "../utils/roles";
import "./HomePage.css";

function HomePage() {
  const { user } = useAuth();

  let ctaPath = "/login";
  let ctaText = "Give Rating";
if (user) {
  if (user.role === "USER") {
    ctaPath = "/stores";
  } else {
    ctaPath = PANEL_BY_ROLE[user.role];
    ctaText = "Go to Panel";
  }
}

  return (
    <div className="home">
      <Navbar />

      <header className="hero">
        <span className="hero-tag">Honest ratings, better choices</span>
        <h1>Rate the stores you <mark>visit every day</mark></h1>
        <p>Share your experience and help others pick the right store.</p>
        <Link to={ctaPath} className="hero-cta">{ctaText} →</Link>
      </header>

      <section className="home-card sectionCards">
        <h2>About Us</h2>
        <p>
          RateNest is a simple platform where customers rate registered stores
          from 1 to 5, and store owners see how people feel about their service.
        </p>
      </section>

      <section className="home-card sectionCards">
        <h2>Contact Us</h2>
        <p>Khade Shreyash</p>
        <a href="mailto:khadeshreyash4@gmail.com">khadeshreyash4@gmail.com</a>
      </section>
    </div>
  );
}

export default HomePage;