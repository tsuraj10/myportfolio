import { ArrowDownToLine, ClipboardCheck } from "lucide-react";

const qaFocusAreas = ["Functional testing", "Regression testing", "Exploratory testing", "UI testing", "Test case design", "Bug reporting"];
const technicalBackground = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

const About = () => (
  <main className="page-main">
    <header className="page-heading">
      <p className="eyebrow page-eyebrow"><ClipboardCheck size={14} aria-hidden="true" /> A little context</p>
      <h1>About me</h1>
      <p>I’m Suraj Thapa. I work on web projects and spend a lot of time asking whether a page behaves the way a real person expects.</p>
    </header>
    <section className="content-panel about-copy" aria-label="About Suraj">
      <p>I like starting with the obvious flow, then trying the slightly awkward things: an empty field, a narrow screen, a back button at the wrong time. Those moments usually tell me more than a perfect happy path.</p>
      <p>I also have a frontend background in HTML, CSS, JavaScript, and React. I’m not trying to replace a developer; it simply helps me describe what I’m seeing and understand where a problem might be coming from.</p>
      <h2 className="section-kicker">WHAT I TEST</h2>
      <div className="skill-list">{qaFocusAreas.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
      <h2 className="section-kicker">TOOLS I USE</h2>
      <div className="skill-list">{technicalBackground.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
      <div className="page-actions"><a href={`${import.meta.env.BASE_URL}mycv.pdf`} download className="button button-primary"><ArrowDownToLine size={16} aria-hidden="true" /> Download CV</a></div>
    </section>
  </main>
);

export default About;
