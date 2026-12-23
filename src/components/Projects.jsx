import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { useTheme } from "./ThemeContext";

const projectIndexStorageKey = "suraj-portfolio-project-index";

const getSavedProjectIndex = () => {
  const savedIndex = Number(window.localStorage.getItem(projectIndexStorageKey));
  const isValidIndex =
    Number.isInteger(savedIndex) &&
    savedIndex >= 0 &&
    savedIndex < projects.length;

  return isValidIndex ? savedIndex : 0;
};

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(getSavedProjectIndex);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [slideDirection, setSlideDirection] = useState("next");
  const pointerStart = useRef(null);
  const { theme } = useTheme();
  const isInteracting = isHovered || isFocused;
  const project = projects[currentIndex];
  const projectImage = theme === "dark" ? project.darkImage : project.lightImage;

  useEffect(() => {
    window.localStorage.setItem(projectIndexStorageKey, String(currentIndex));
  }, [currentIndex]);
  const moveProject = useCallback((direction) => {
    setSlideDirection(direction > 0 ? "next" : "previous");
    setCurrentIndex(
      (index) => (index + direction + projects.length) % projects.length,
    );
  }, []);
  const startSwipe = (event) => {
    pointerStart.current = null;
    if (!event.isPrimary || event.target.closest("a, button")) return;

    pointerStart.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  };
  const finishSwipe = (event) => {
    const start = pointerStart.current;
    pointerStart.current = null;

    if (!start || start.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    moveProject(deltaX < 0 ? 1 : -1);
  };
  const cancelSwipe = () => {
    pointerStart.current = null;
  };

  useEffect(() => {
    if (prefersReducedMotion || isInteracting || projects.length < 2) return undefined;

    const timeout = window.setTimeout(() => {
      setSlideDirection("next");
      setCurrentIndex((index) => (index + 1) % projects.length);
    }, 6000);

    return () => window.clearTimeout(timeout);
  }, [currentIndex, prefersReducedMotion, isInteracting]);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") moveProject(-1);
      if (event.key === "ArrowRight") moveProject(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [moveProject]);

  const showProject = (nextIndex) => {
    if (nextIndex === currentIndex) return;

    setSlideDirection(nextIndex > currentIndex ? "next" : "previous");
    setCurrentIndex(nextIndex);
  };

  return (
    <main className="page-main">
      <div className="projects-layout">
        <header className="page-heading">
          <p className="eyebrow page-eyebrow">A few side projects</p>
          <h1>Things I built</h1>
          <p>These are small projects, but each one gave me something useful to figure out.</p>
        </header>
        <div
          className="project-rotation"
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
          }}
        >
          <div className="project-carousel">
            <button className="carousel-arrow" type="button" aria-label="Previous project" onClick={() => moveProject(-1)}><ChevronLeft size={20} /></button>
            <article
              className={`project-card project-card-slide-${slideDirection}`}
              key={project.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${project.title}, ${currentIndex + 1} of ${projects.length}`}
              aria-live={isInteracting || prefersReducedMotion ? "polite" : "off"}
              onPointerDown={startSwipe}
              onPointerUp={finishSwipe}
              onPointerCancel={cancelSwipe}
            >
              <img key={projectImage} className="project-image" src={projectImage} alt={`${project.title} preview`} />
              <div className="project-content">
                <div className="project-topline"><span>Side project</span><span className="project-count">{String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span></div>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                {project.route && <div className="page-actions"><Link className="button button-primary" to={project.route}>Try it <ArrowUpRight size={16} aria-hidden="true" /></Link></div>}
              </div>
            </article>
            <button className="carousel-arrow" type="button" aria-label="Next project" onClick={() => moveProject(1)}><ChevronRight size={20} /></button>
          </div>
          <div className="project-controls" role="group" aria-label="Project controls">
            <div className="carousel-dots">{projects.map((item, index) => <button type="button" key={item.title} className={`carousel-dot${index === currentIndex ? " active" : ""}`} aria-label={`Show project ${index + 1}: ${item.title}`} aria-current={index === currentIndex ? "true" : undefined} onClick={() => showProject(index)} />)}</div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Projects;
