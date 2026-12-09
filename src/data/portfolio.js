// ============================================================
// All portfolio content lives here, shared by every theme. Edit this file to update
// the site — the components only decide how it's presented.
// ============================================================

import portrait from "../assets/optimized/portrait.webp";
import toonCafeArt from "../assets/optimized/toon-cafe.webp";
import flappyArt from "../assets/optimized/flappy.webp";
import rooftopArt from "../assets/optimized/rooftop.webp";
import wellArt from "../assets/optimized/well.webp";
import deskMonsterArt from "../assets/optimized/desk-monster.webp";
import heroGirlArt from "../assets/optimized/hero-girl.webp";
import catGirlArt from "../assets/optimized/cat-girl.webp";
import roadArt from "../assets/optimized/road.webp";
import nightHouseArt from "../assets/optimized/night-house.webp";
import stairsArt from "../assets/optimized/stairs.webp";

export const ART = { portrait, catGirl: catGirlArt, road: roadArt, nightHouse: nightHouseArt, stairs: stairsArt };

// ---------- Who ----------

export const PROFILE = {
  firstName: "Saray",
  middleName: "Alexandra",
  lastName: "Martinez",
  fullName: "Saray Alexandra Martinez",
  role: "Software Developer",
  school: "Universidad La Salle Bajío",
  credential: "Software & Computer Science graduate · La Salle Bajío",
  origin: "Georgia, USA",
  base: "León, GTO",
  summary:
    "Adaptable and fast-learning software developer experienced in bilingual environments, " +
    "with a passion for language learning, art, and psychological thrillers.",
  tagline: "I enjoy building interactive and thoughtful projects that combine creativity and technology.",
};

// ---------- Contact ----------

const CV_FILE = "Saray_Alexandra_Martinez_CV.pdf";

export const CONTACT = {
  email: "sarayalexandra.martinez@gmail.com",
  phone: { href: "tel:4432135785", label: "443 213 5785" },
  github: { href: "https://github.com/Saristeidyn", label: "Saristeidyn" },
  linkedin: { href: "https://www.linkedin.com/in/saray-martinez-sam", label: "saray-martinez-sam" },
  location: { href: "https://maps.app.goo.gl/q6Kq25m96ChFWQUm8", label: "León, GTO" },
  // The CV lives in /public, so it's served from the site's base path as-is.
  cv: { href: `${import.meta.env.BASE_URL}documents/${CV_FILE}`, fileName: CV_FILE },
};

// ---------- Chapter 1: Origin story (from the About Me text) ----------

export const ORIGIN_PANELS = [
  {
    caption: "Our story begins in Georgia…",
    text: "I’m originally from Georgia and was raised in the United States.",
    scene: "origin",
  },
  {
    caption: "Then came the plot twist.",
    text: "I studied Software Engineering at La Salle Bajío, and graduated in 2026.",
    scene: "school",
  },
  {
    caption: "Two worlds, one voice.",
    text:
      "Living between cultures has shaped my perspective on communication and language, " +
      "and I enjoy hearing and experiencing new ones.",
    scene: "cultures",
  },
  {
    caption: "The quiet power.",
    text:
      "I’m also interested in personal growth and inner peace, which influence how I approach both life and my work.",
    scene: "peace",
  },
];

export const STRENGTHS = [
  "Strong work ethic and resilience",
  "Adaptable in new environments",
  "Creative problem solving",
  "Independent learner",
  "Attention to detail",
];

export const INTERESTS = [
  "Game development",
  "Web development",
  "Language learning",
  "Creative design",
  "Health and wellness",
  "Exploring different cultures through music",
];

// ---------- Chapter 2: Skills ----------
// `icon` keys map to logos in src/components/TechIcon.jsx
// (`sfx` and `color` are flavour text / accent colours used by the design)

export const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    sfx: "CODE!",
    object: "pencils", // hand-drawn object on its Toolbox scrap
    color: "red",
    items: [
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Swift", icon: "swift" },
    ],
  },
  {
    title: "Frameworks & Technologies",
    sfx: "BUILD!",
    object: "plant", // hand-drawn object on its Toolbox scrap
    color: "blue",
    items: [
      { name: "React", icon: "react" },
      { name: "Angular", icon: "angular" },
      { name: ".NET MAUI", icon: "dotnet" },
      { name: "REST APIs", icon: "api" },
    ],
  },
  {
    title: "Development Tools",
    sfx: "SHIP!",
    object: "toolbox", // hand-drawn object on its Toolbox scrap
    color: "yellow",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
      { name: "Postman", icon: "postman" },
      { name: "Android Studio", icon: "androidstudio" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    title: "Databases",
    sfx: "STORE!",
    object: "jars", // hand-drawn object on its Toolbox scrap
    color: "purple",
    items: [
      { name: "MySQL / MariaDB", icon: "mysql" },
      { name: "SQL Server", icon: "sqlserver" },
      { name: "MongoDB Atlas", icon: "mongodb" },
      { name: "Azure DB", icon: "azure" },
    ],
  },
  {
    title: "Design Tools",
    sfx: "DRAW!",
    object: "palette", // hand-drawn object on its Toolbox scrap
    color: "pink",
    items: [
      { name: "Adobe Photoshop", icon: "adobe" },
      { name: "Adobe Illustrator", icon: "adobe" },
      { name: "Adobe Animate", icon: "adobe" },
      { name: "Autodesk Maya", icon: "maya" },
    ],
  },
  {
    title: "Game Development",
    sfx: "PLAY!",
    object: "gamepad", // hand-drawn object on its Toolbox scrap
    color: "green",
    items: [{ name: "Unity", icon: "unity" }],
  },
  {
    title: "Testing",
    sfx: "TEST!",
    object: "magnifier", // hand-drawn object on its Toolbox scrap
    color: "orange",
    items: [
      { name: "Jest", icon: "jest" },
      { name: "Cypress", icon: "cypress" },
      { name: "Playwright", icon: "playwright" },
    ],
  },
  {
    title: "AI Tools",
    sfx: "BEEP!",
    object: "robot", // hand-drawn object on its Toolbox scrap
    color: "blue",
    items: [
      { name: "Claude", icon: "claude" },
      { name: "ChatGPT", icon: "openai" },
      { name: "GitHub Copilot", icon: "copilot" },
    ],
  },
];

// ---------- Chapter 3: Projects ----------
// status: "live" shows the link; "soon" is a placeholder each theme shows as "coming soon" (no link).
// description / contribution: fill these in and they appear on the panel automatically.
//   TODO(Saray): add a short description and your role for each project.

export const MISSIONS = [
  {
    id: "toon-cafe",
    title: "Toon Cafe",
    tech: ["HTML", "CSS"],
    url: "https://dev-dungeon-run.github.io/Toon-Cafe/",
    linkLabel: "Visit the café",
    image: toonCafeArt,
    sfx: "SLURP!",
    status: "live",
    description: "",
    contribution: "",
  },
  {
    id: "flappy",
    title: "Flappy Bird Knock-Off",
    tech: ["Unity"],
    url: "https://dev-dungeon-run.github.io/flappyBird_web/",
    linkLabel: "Play the game",
    image: flappyArt,
    sfx: "FLAP!",
    status: "live",
    description: "",
    contribution: "",
  },
  // Placeholder slots from the original site — no project yet, so no link.
  { id: "next-1", title: "Untitled project", tech: [], image: rooftopArt, status: "soon" },
  { id: "next-2", title: "Untitled project", tech: [], image: wellArt, status: "soon" },
  { id: "next-3", title: "Untitled project", tech: [], image: deskMonsterArt, status: "soon" },
  { id: "next-4", title: "Untitled project", tech: [], image: heroGirlArt, status: "soon" },
];

// ---------- Chapter 4: Education + work ----------

export const EDUCATION = [
  {
    school: "Collins Hill High School",
    detail: "High School Diploma",
    place: "Lawrenceville, GA",
  },
  {
    school: "Universidad La Salle Bajío",
    detail: "Software and Computer Science",
    place: "León, GTO",
    dates: "2022 – Dec 2026",
    badge: "Graduated!",
  },
];

// Professional software roles, most recent first.
export const DEV_JOBS = [
  {
    company: "DeepArmy",
    title: "Part-Time Software Developer",
    dates: "July 2026 – Present",
    current: true,
    sfx: "DEPLOY!",
    points: [
      "Develop and maintain applications, troubleshooting issues and implementing reliable feature improvements",
      "Create and design application features, interfaces, and user experiences",
    ],
  },
  {
    company: "Soulft",
    title: "Software Developer",
    remote: true,
    dates: "June 2026 – Nov 2026",
    sfx: "BUG FIXED!",
    points: [
      "Supported the company’s web applications by troubleshooting and resolving bugs",
      "Implemented feature enhancements to improve application functionality",
    ],
  },
];

// Earlier, non-software jobs.
export const JOBS = [
  {
    title: "Retail Associate",
    sfx: "DING!",
    description:
      "Developed customer service skills, handled fast-paced environments, " +
      "and learned how to communicate effectively with different types of people.",
  },
  {
    title: "Fast Food Worker",
    sfx: "SIZZLE!",
    description:
      "Worked efficiently under pressure, collaborated with team members, " +
      "and adapted quickly in high-demand situations.",
  },
  {
    title: "House Cleaning",
    sfx: "SPARKLE!",
    description: "Built discipline, attention to detail, and strong time management through independent work.",
  },
];

// ---------- Chapter 5: Languages + fun facts ----------

export const LANGUAGES = [
  { name: "English", greeting: "Hello!", level: 100, label: "Native", color: "green" },
  { name: "Spanish", greeting: "¡Hola!", level: 90, label: "Advanced / Near Native", color: "blue" },
  { name: "French", greeting: "Bonjour !", level: 45, label: "Beginner – Intermediate", color: "orange" },
];

export const FUN_FACTS = [
  "I collect old Disney VHS tapes like a tiny nostalgic archivist 📼",
  "I love hearing music in different languages",
  "I’m weirdly afraid of doppelgängers and I blame horror movies",
  "I enjoy silence more than most people do",
  "Rain instantly improves my mood",
  "I like learning about tea and random health benefits 🍵",
  "I’m slightly allergic to cats—which feels unfair honestly",
];
