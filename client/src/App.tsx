import { useRef, useState } from "react";
import { courses } from "./data/course";
import { CourseCard } from "./components/CourseCard";
import type { Course, CourseLevel, StarterFiles } from "./types/course";
import { Sandbox } from "./components/Sandbox";

type FilterOption = {
  label: string;
  value: CourseLevel | "all";
};
const FILTER_OPTIONS: FilterOption[] = [
  { label: "All Levels", value: "all" },
  { label: "Beginner", value: "beginner" },
  { label: "Intermediate", value: "intermediate" },
  { label: "Advanced", value: "advanced" },
];
const DEFAULT_FILES: StarterFiles = {
  html: `<h2 id="heading">Hello CodeForge</h2>\n<button onclick="changeHeading()">Click Me</button>`,
  css: `body {\n  font-family: sans-serif;\n  padding: 16px;\n}\n#heading {\n  color: #0f172a;\n}`,
  js: `function changeHeading() {\n  const el = document.getElementById("heading");\n  el.style.color = "#6366f1";\n  console.log("Heading color updated!");\n}`,
};
function App() {
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | "all">(
    "all"
  );
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const sandboxSectionRef = useRef<HTMLDivElement | null>(null);
  const filteredCourses =
    selectedLevel === "all"
      ? courses
      : courses.filter((course) => course.level === selectedLevel);
  function handleStartCourse(course: Course) {
    //changing active Course to any of the course on clicking on start button on any of the course
    setActiveCourse(course);
    sandboxSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <>
      <header className="header">
        <a className="logo" href="#">
          CodeForge
        </a>
        <nav className="primary-navigation">
          <a href="#">Home</a>
          <a href="#">Courses</a>
          <a href="#">Paths</a>
          <a href="#">Pricing</a>
          <a href="#">Login</a>
        </nav>
      </header>
      {/* <!--HERO SECTION--> */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-eyebrow">learn By Doing</p>
          <h1>Learn Web Development by Touching Real Code</h1>
          <p>
            Stop passively watching tutorials. Edit code, run sandboxes, and
            build full-stack applications directly in your browser.
          </p>
          <div className="hero-cta">
            <a href="#" className="btn-primary hero-cta-primary">
              Start Learning
            </a>
            <a href="#" className="btn-secondary hero-cta-secondary">
              Explore Courses
            </a>
          </div>
        </div>
        <div ref={sandboxSectionRef} className="hero-sandbox">
          <Sandbox
            key={activeCourse ? activeCourse.id : "default"}
            defaultTab={activeCourse ? "html" : "js"}
            initialFiles={
              activeCourse ? activeCourse.starterFiles : DEFAULT_FILES
            }
          />
        </div>
      </section>

      {/* <!--FEATURES SECTION--> */}
      <section className="features-section">
        <article className="feature-card">
          <div className="feature-icon">&#x26a1;</div>
          <h3 className="feature-title">Live In-Browser Sandbox</h3>
          <p className="feature-description">
            Never waste hours configuring local tooling. Code and run tests
            immediately.
          </p>
        </article>
        <article className="feature-card">
          <div className="feature-icon">&#x1f4c1;</div>
          <h3 className="feature-title">Production-Grade Projects</h3>
          <p className="feature-description">
            Build actual software that tests real full-stack Architecture, not
            toy calculators.
          </p>
        </article>
        <article className="feature-card">
          <div className="feature-icon">&#x1f3af;</div>
          <h3 className="feature-title">Senior Code Review</h3>
          <p className="feature-description">
            Learn the "Why" behind architectural choices, edge cases, and
            performance tradeoffs.
          </p>
        </article>
      </section>
      {/* <!--MAIN CONTENT OF THE PAGE--> */}
      <main className="main-section">
        <section className="course-container">
          <h2 className="course-container-title">Popular Courses</h2>
          {/* <!--FILTER BUTTON--> */}
          <div className="filter-container">
            {FILTER_OPTIONS.map((option) => (
              <button
                type="button"
                className={
                  selectedLevel === option.value
                    ? "filter-btn active"
                    : "filter-btn"
                }
                key={option.value}
                onClick={() => setSelectedLevel(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="card-container">
            {filteredCourses.map((course) => (
              <CourseCard
                course={course}
                key={course.id}
                onStartCourse={handleStartCourse}
              />
            ))}
          </div>
        </section>
      </main>
      <footer className="footer-section">
        &copy; 2026 CodeForge. All rights reserved.
      </footer>
    </>
  );
}

export default App;
