// All of the text shown on the Resume page lives here, so updating the
// resume means editing this file rather than hunting through JSX.

export const PROFILE = {
  firstNames: "Saray Alexandra",
  lastName: "Martinez",
  title: "Software Engineering Student",
  tagline: "Software Student",
  location: { label: "Leon GTO", href: "https://maps.app.goo.gl/q6Kq25m96ChFWQUm8" },
};

// The CV lives in /public so it is copied to the site root as-is.
// BASE_URL is "/saray-resume-website/" (from vite.config.js) in dev and production.
const CV_FILE = "Saray_Alexandra_Martinez_CV.pdf";

export const HEADER_LINKS = [
  { label: "Git", href: "https://github.com/Saristeidyn", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saray-martinez-sam", external: true },
  { label: "Download", href: `${import.meta.env.BASE_URL}documents/${CV_FILE}`, download: CV_FILE },
  { label: "Email", href: "mailto:sarayalexandra.martinez@gmail.com" },
];

export const EDUCATION = [
  { school: "Collins Hill High School", degree: "High School Diploma", place: "Lawrenceville, GA" },
  { school: "Universidad La Salle Bajio", degree: "Software and Computer Science", place: "León GTO", dates: "2022 - Dec 2026" },
];

export const ABOUT_ME =
  "I’m a Software Engineering student at La Salle Bajío, originally from Georgia and raised in the United States. " +
  "Living between cultures has shaped my perspective on communication and language, and I enjoy hearing and " +
  "experiencing new ones. I’m also interested in personal growth and inner peace, which influence how I approach " +
  "both life and my work. I enjoy building interactive and thoughtful projects that combine creativity and technology.";

export const JOBS = [
  {
    title: "Retail Associate",
    description:
      "Developed customer service skills, handled fast-paced environments, " +
      "and learned how to communicate effectively with different types of people.",
  },
  {
    title: "Fast Food Worker",
    description:
      "Worked efficiently under pressure, collaborated with team members, " +
      "and adapted quickly in high-demand situations.",
  },
  {
    title: "House Cleaning",
    description:
      "Built discipline, attention to detail, and strong time management through independent work.",
  },
];

// Skills are laid out as a 2x2 grid of groups followed by a row of smaller groups.
export const SKILLS_GRID = [
  [
    { title: "Programming Languages", items: ["Python", "Java", "JavaScript", "HTML", "CSS", "Swift"] },
    { title: "Frameworks & Technologies", items: ["React", "Angular", ".NET MAUI"] },
  ],
  [
    { title: "Development Tools", items: ["Git", "GitHub", "VS Code", "Android Studio", "Linux"] },
    { title: "Databases", items: ["MySQL / MariaDB", "MongoDB Atlas", "Azure DB"] },
  ],
];

export const SKILLS_ROW = [
  { title: "Design Tools", items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe Animate", "Autodesk Maya"] },
  { title: "Game Development", items: ["Unity"] },
  { title: "Testing", items: ["Jest", "Cypress", "Playwright"] },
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

// level = how full the bar is (0-100)
export const LANGUAGES = [
  { name: "English", level: 100, label: "Native", color: "#4CAF50" },
  { name: "Spanish", level: 90, label: "Advanced / Near Native", color: "#2196F3" },
  { name: "French", level: 45, label: "Beginner - Intermediate", color: "#FF9800" },
];
