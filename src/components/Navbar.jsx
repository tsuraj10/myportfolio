import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "./ThemeContext";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={() => setIsMenuOpen(false)} aria-label="Suraj Thapa home">
          <span className="brand-mark">S<span aria-hidden="true">.</span></span>
          <span className="brand-name">Suraj Thapa<small>QUALITY ASSURANCE</small></span>
        </Link>

        <div id="primary-navigation" className={`nav-links${isMenuOpen ? " nav-links-open" : ""}`}>
          {navLinks.map(({ path, label }) => {
            const active = location.pathname === path;
            return <Link key={path} to={path} aria-current={active ? "page" : undefined} className={`nav-link${active ? " nav-link-active" : ""}`} onClick={() => setIsMenuOpen(false)}>{label}</Link>;
          })}
          <Link to="/contact" className="nav-cta" onClick={() => setIsMenuOpen(false)}>Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>

        <button className="menu-toggle" type="button" aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-controls="primary-navigation" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)}>
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <button
        className="theme-toggle theme-toggle-floating"
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
        <span className="theme-toggle-text">
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </span>
      </button>
    </header>
  );
};

export default Navbar;
