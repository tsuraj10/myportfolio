import {
  ArrowDownRight,
  ArrowRight,
  Download,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const destinations = [
  { to: "/about", number: "01", title: "A bit about me", detail: "What I look for when I test." },
  { to: "/projects", number: "02", title: "Things I built", detail: "Small projects and experiments." },
  { to: "/contact", number: "03", title: "Say hello", detail: "A question or a good idea?" },
];

const approach = [
  { number: "01", title: "Look around", detail: "I start by figuring out what the page is meant to do." },
  { number: "02", title: "Try the awkward bits", detail: "The unusual clicks are often where the useful bugs are." },
  { number: "03", title: "Write it down", detail: "A bug report should help someone fix the problem." },
];

const Hero = () => {
  return (
    <main className="home-main">
      <section className="hero-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles size={15} aria-hidden="true" /> Hi, I&apos;m Suraj</p>
          <h1 id="hero-title">I like finding the things<br /><span>that get missed.</span></h1>
          <p className="hero-role">QA &amp; web projects <span className="role-dot">· testing, tinkering, learning</span></p>
          <p className="hero-description">
            I test websites, build small interfaces, and pay attention to the details people notice when something goes wrong.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">See what I&apos;ve built <ArrowRight size={17} aria-hidden="true" /></Link>
            <a href={`${import.meta.env.BASE_URL}mycv.pdf`} download className="button button-quiet"><Download size={16} aria-hidden="true" /> Download CV</a>
          </div>
          <div className="hero-note"><span className="status-dot" /> Usually looking at the details.</div>
        </div>

        <div className="hero-proof" aria-label="How I approach quality assurance">
          {approach.map(({ number, title, detail }) => (
            <div className="hero-proof-item" key={number}>
              <span className="hero-proof-number">{number}</span>
              <strong>{title}</strong>
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-links" aria-label="Explore the portfolio">
        <div className="section-kicker"><span>TAKE A LOOK AROUND</span><ArrowDownRight size={16} aria-hidden="true" /></div>
        <div className="destination-grid">
          {destinations.map(({ to, number, title, detail }) => (
            <Link to={to} className="destination-card" key={to}>
              <span className="destination-number">{number}</span>
              <span className="destination-copy"><strong>{title}</strong><span>{detail}</span></span>
              <ArrowRight className="destination-arrow" size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Hero;
