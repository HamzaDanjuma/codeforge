import {
  basicSetup,
  EditorView,
} from "https://esm.sh/codemirror@6.0.1?deps=@codemirror/state@6.4.1";
import { javascript } from "https://esm.sh/@codemirror/lang-javascript@6.2.2?deps=@codemirror/state@6.4.1";
import { oneDark } from "https://esm.sh/@codemirror/theme-one-dark@6.1.2?deps=@codemirror/state@6.4.1";
import { Compartment } from "https://esm.sh/@codemirror/state@6.4.1";
import { html } from "https://esm.sh/@codemirror/lang-html@6.4.9?deps=@codemirror/state@6.4.1";
import { css } from "https://esm.sh/@codemirror/lang-css@6.2.1?deps=@codemirror/state@6.4.1";

const filterBtns = document.querySelectorAll(".filter-btn");
const runBtn = document.getElementById("run-btn");
const previewFrame = document.getElementById("preview-frame");

const cardContainer = document.querySelector(".card-container");
const tabBtns = document.querySelectorAll(".btn-tab");
const heroSandBox = document.querySelector(".hero-sandbox");

let sandboxOutput = document.querySelector(".output-text");

//initializing editor
const files = {
  html: `<h2 id="heading">Hello CodeForge</h2>\n<button onclick="changeHeading()">Click Me</button>`,
  css: `body {\n  font-family: sans-serif;\n  padding: 16px;\n}\n#heading {\n  color: #0f172a;\n}`,
  js: `function changeHeading() {\n  const el = document.getElementById("heading");\n  el.style.color = "#6366f1";\n  console.log("Heading color updated!");\n}`,
};
const languageConf = new Compartment();
let activeTab = "js";

const languageMap = new Map([
  ["html", html()],
  ["css", css()],
  ["js", javascript()],
]);

const editorView = new EditorView({
  doc: files[activeTab],
  extensions: [basicSetup, languageConf.of(javascript()), oneDark],
  parent: document.getElementById("editor-container"),
});
tabBtns.forEach((tabBtn) => {
  tabBtn.addEventListener("click", function () {
    tabBtns.forEach((btn) => btn.classList.remove("active"));
    tabBtn.classList.add("active");
    files[activeTab] = editorView.state.doc.toString();

    activeTab = tabBtn.dataset.tab;
    editorView.dispatch({
      changes: {
        from: 0,
        to: editorView.state.doc.length,
        insert: files[activeTab],
      },
      effects: languageConf.reconfigure(languageMap.get(activeTab)),
    });
  });
});

//COURSES LIST
const courses = [
  {
    id: 1,
    title: "Responsive Web Design with HTML & CSS",
    level: "beginner",
    rating: "4.9 (1,240)",
    description:
      "Master the box model, Flexbox, CSS Grid, and responsive web layouts by building 4 real-world projects.",
    hours: 12,
    projects: 4,
    starterFiles: {
      html: `
  <section class="card-container">
    <!-- Card 1 -->
    <article class="card">
      <img src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1806&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Web Development" class="card-img">
      <div class="card-content">
        <h3 class="card-title">Web Development</h3>
        <p class="card-text">Build fast, responsive websites using modern HTML, CSS, and JavaScript standards.</p>
        <a href="#" class="card-btn">Learn More</a>
      </div>
    </article>

    <!-- Card 2 -->
    <article class="card">
      <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Data Analytics" class="card-img">
      <div class="card-content">
        <h3 class="card-title">Data Analytics</h3>
        <p class="card-text">Turn raw numbers into clear visual insights. Even when this card has much more text than the others, the buttons stay neatly aligned at the bottom.</p>
        <a href="#" class="card-btn">Learn More</a>
      </div>
    </article>

    <!-- Card 3 -->
    <article class="card">
      <img src="https://images.unsplash.com/photo-1587355760421-b9de3226a046?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="UI/UX Design" class="card-img">
      <div class="card-content">
        <h3 class="card-title">UI/UX Design</h3>
        <p class="card-text">Create intuitive user interfaces and clean layouts focused on accessibility.</p>
        <a href="#" class="card-btn">Learn More</a>
      </div>
    </article>
  </section>

`,
      css: `/* Reset & Base Styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #f4f6f8;
  color: #1f2937;
  padding: 2rem;
}

/* Flex Container */
.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  max-width: 1100px;
  margin: 0 auto;
}

/* Individual Card */
.card {
  /* Grow, shrink, and set a 280px minimum width before wrapping */
  flex: 1 1 280px; 
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
}

/* Card Image */
.card-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

/* Card Body */
.card-content {
  display: flex;
  flex-direction: column;
  flex-grow: 1; /* Fills remaining height of the card */
  padding: 1.5rem;
}

.card-title {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: #111827;
}

.card-text {
  font-size: 0.95rem;
  line-height: 1.5;
  color: #4b5563;
  margin-bottom: 1.5rem;
}

/* Button pushed to the bottom */
.card-btn {
  margin-top: auto; 
  align-self: flex-start;
  text-decoration: none;
  background-color: #2563eb;
  color: #ffffff;
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  font-weight: 500;
  font-size: 0.9rem;
  transition: background-color 0.2s ease;
}

.card-btn:hover {
  background-color: #1d4ed8;
}

`,
      js: ` `,
    },
  },
  {
    id: 2,
    title: "JavaScript Deep Dive & DOM Engine",
    level: "intermediate",
    rating: "4.8 (2,100)",
    description:
      "Understand closures, async/await, event loops, and build an interactive browser-based code-runner.",
    hours: 18,
    projects: 6,
    starterFiles: {
      html: `
    <div class="container">
      <h2 id="greeting">Dummy Component</h2>
      <button id="toggleBtn">Toggle Theme</button>
    </div>
`,
      css: `
.container {
  padding: 20px;
  border: 2px solid #ccc;
  border-radius: 8px;
  font-family: sans-serif;
  transition: all 0.3s ease;
}

.container.dark {
  background-color: #1e1e1e;
  color: #f5f5f5;
  border-color: #444;
}
`,
      js: `
const container = document.querySelector(".container");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {
  container.classList.toggle("dark");
});
`,
    },
  },
  {
    id: 3,
    title: "Advanced React & State Architecture",
    level: "advanced",
    rating: "5.0 (980)",
    description:
      "Component lifecycles, custom hooks, context performance, and building full-stack reactive applications.",
    hours: 24,
    projects: 5,
    starterFiles: {
      html: `
  <div class="counter-card">
    <h1>Counter App</h1>
    <div class="count-display" id="count-display">0</div>
    <div class="button-group">
      <button class="btn-decrement" id="btn-decrement">-</button>
      <button class="btn-reset" id="btn-reset">Reset</button>
      <button class="btn-increment" id="btn-increment">+</button>
    </div>
  </div>

`,
      css: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: system-ui, -apple-system, sans-serif;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f4f4f9;
}

.counter-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  width: 300px;
}

h1 {
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 1rem;
}

.count-display {
  font-size: 3.5rem;
  font-weight: bold;
  color: #222;
  margin: 1rem 0;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 10px;
}

button {
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: opacity 0.2s;
}

button:hover {
  opacity: 0.85;
}

.btn-decrement {
  background-color: #ff4d4d;
  color: white;
}

.btn-reset {
  background-color: #e0e0e0;
  color: #333;
}

.btn-increment {
  background-color: #4caf50;
  color: white;
}

`,
      js: `// State variable (replaces useState)
let count = 0;

// Select DOM elements
const countDisplay = document.getElementById('count-display');
const decrementBtn = document.getElementById('btn-decrement');
const resetBtn = document.getElementById('btn-reset');
const incrementBtn = document.getElementById('btn-increment');

// Helper function to update the UI
function updateDisplay() {
  countDisplay.textContent = count;
}

// Event handlers
const increment = () => {
  count += 1;
  updateDisplay();
};

const decrement = () => {
  count -= 1;
  updateDisplay();
};

const reset = () => {
  count = 0;
  updateDisplay();
};

// Attach event listeners
incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);
resetBtn.addEventListener('click', reset);

`,
    },
  },
];
//Render logic
function renderCourses(courseList) {
  cardContainer.innerHTML = "";
  courseList.forEach((course) => {
    return cardContainer.insertAdjacentHTML(
      "beforeend",
      `<article class="course-card" data-level= "${course.level}">
          <div class="card-header">
          <span class= "course-level level-${course.level}" >${course.level}</span>
            <span class="card-rating">&#9733; ${course.rating}</span>
          </div>
          <h3 class="course-title">${course.title}</h3>
          <p class="course-description">
          ${course.description}
          </p>
          <div class="card-meta">
            <span>
              &#9201; ${course.hours} Hours
            </span>
            <span>&verbar;</span>
            <span>&#128194; ${course.projects} Projects</span>
          </div>
          <button type="button" class="btn-primary view-course" data-id="${course.id}">Start Course &#9654;</button>
        </article>`,
    );
  });
}
renderCourses(courses);

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((btn) => btn.classList.remove("active"));
    btn.classList.add("active");
    const filterValue = btn.dataset.filter;
    // const match =
    const filteredCourse = courses.filter(
      (course) => course.level === filterValue || filterValue === "all",
    );
    renderCourses(filteredCourse);
  });
});
//run btn logic
runBtn.addEventListener("click", function () {
  executeCode();
});

// code editor
function executeCode() {
  // let consoleOuput = document.getElementById("console-output");
  files[activeTab] = editorView.state.doc.toString();

  const userCode = `
  <style> ${files.css}</style>
  ${files.html}
  <script>
    ${files.js}
  <\/script>`;
  const interceptorScript = `
  <script>
  (function(){
    const _log = console.log;
    const _error = console.error;
    console.log = function(...args){
      const message = args.map(a =>(
        typeof a ===  "object" ? JSON.stringify(a) : String(a))
      ).join(' ');

      window.parent.postMessage({type: "CONSOLE_LOG",level:'info', log : message }, '*');

      _log.apply(console, args);
    };

    console.error = function(...args){
      const message = args.map(a =>( typeof a === 'object' ? JSON.stringify(a) : String(a))).join(" ");

      window.parent.postMessage({type: 'CONSOLE_LOG', level: "error", log: message}, "*");

      _error.apply(console, args);
    }
    window.onerror = function(msg, url, line){
      window.parent.postMessage({type:"CONSOLE_LOG", level:"error", log: msg + "(Line " + line + " )"}, "*")
    };
  })();
  <\/script>
  `;
  sandboxOutput.innerHTML = '<div class="log-line">&gt; Ready...</div>';
  previewFrame.srcdoc = interceptorScript + userCode;
}
executeCode();

// Recieving the Message in the Parent Window
window.addEventListener("message", (event) => {
  //check if this message was sent by our interceptor
  if (!event.data || event.data.type !== "CONSOLE_LOG") return;

  if (sandboxOutput.textContent.trim() === "> Ready...") {
    sandboxOutput.innerHTML = "";
  }

  const newLog = document.createElement("div");
  newLog.classList.add("log-line");
  if (event.data.level === "error") {
    newLog.classList.add("error");
  }
  newLog.textContent = `> ${event.data.log}`;
  sandboxOutput.appendChild(newLog);
});

//event listener for cardContainer
cardContainer.addEventListener("click", function (event) {
  const btn = event.target.closest(".view-course");
  if (!btn) return;
  const courseId = Number(btn.dataset.id);
  const selectedCourse = courses.find((course) => course.id === courseId);
  if (!selectedCourse) return;
  activeTab = "html";
  tabBtns.forEach((tabBtn) =>
    tabBtn.classList.toggle("active", tabBtn.dataset.tab === "html"),
  );
  Object.assign(files, selectedCourse.starterFiles);
  editorView.dispatch({
    changes: {
      from: 0,
      to: editorView.state.doc.length,
      insert: files[activeTab],
    },
    effects: languageConf.reconfigure(languageMap.get(activeTab)),
  });

  heroSandBox.scrollIntoView({ behavior: "smooth" });
  executeCode();
});
