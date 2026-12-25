import type { Course } from "../types/course";

export const courses: Course[] = [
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
