export const profile = {
  name: "Shahzaib Ali",
  role: "App & Web Developer",
  location: "Narowal, Pakistan",
  email: "shahzaibrajpoot665@gmail.com",
  languages: ["English", "Urdu", "Punjabi"],
  years: "2023 – Present",
  experience: [
    "I work directly with clients to define requirements and propose technical solutions that fit their business goals.",
    "I’ve delivered Flutter apps for students, kitchen teams and language learners, alongside full-stack websites for education, e-commerce, medical tourism and events.",
    "My work covers interface design, API integration and performance optimization. I use Next.js, Laravel and Django to build secure web platforms that can grow.",
  ],
  education: [
    ["2021 – 2026", "BS Computer Science", "GC University Faisalabad"],
    [
      "2019 – 2021",
      "Intermediate in Computer Science",
      "Punjab Group of Colleges, Narowal",
    ],
  ],
};
export const sections = [
  "Home",
  "About",
  "Expertise",
  "Projects",
  "Experience",
  "Contact",
];
export const skills = [
  {
    title: "Frontend",
    text: "I turn interface designs into responsive pages that work across screen sizes.",
    tools: [
      "Next.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Responsive Design",
    ],
  },
  {
    title: "Mobile",
    text: "I use Flutter to build cross-platform apps from a shared codebase.",
    tools: ["Flutter"],
  },
  {
    title: "Backend",
    text: "I build application logic, connect services and handle authentication.",
    tools: [
      "Node.js",
      "Django",
      "Laravel",
      "REST APIs",
      "JWT Authentication",
      "API Integration",
    ],
  },
  {
    title: "Databases & platforms",
    text: "I organize application data and connect products to managed services.",
    tools: ["PostgreSQL", "MySQL", "Firebase", "Supabase"],
  },
  {
    title: "Development tools",
    text: "I use these tools to track changes, test APIs and deploy applications.",
    tools: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Docker (Basic)"],
  },
];

export type Project = {
  slug: string;
  title: string;
  platforms: ("Web" | "Mobile")[];
  field: string;
  summary: string;
  approach: string;
  concept: string;
  layers: [string, string, string];
  blueprint: string;
  stack?: string[];
  live?: string;
  source?: string;
};
export const projects: Project[] = [
  {
    slug: "language",
    title: "Language Learning Platform",
    platforms: ["Web", "Mobile"],
    field: "Education",
    summary:
      "A language learning platform for people who study both at a computer and on their phone.",
    approach:
      "I built the full-stack web platform and developed its cross-platform mobile app in Flutter. The two interfaces serve the same purpose, giving learners a place to practice on either device.",
    concept:
      "Imagine learning a phrase at a desk and revisiting it on the bus. This concept gives the lesson room on a wide display and brings a single prompt forward on a phone.",
    blueprint:
      "One lesson, two layouts. A browser can show the whole unit while Flutter presents one exercise at a time.",
    layers: ["Web interface", "Learning content", "Flutter app"],
    stack: ["Flutter"],
  },
  {
    slug: "study",
    title: "Study Management Mobile App",
    platforms: ["Mobile"],
    field: "Education",
    summary:
      "A cross-platform app that helps students organize their study routines.",
    approach:
      "I developed the student-facing app in Flutter, using one framework to support study workflows across mobile platforms.",
    concept:
      "What deserves attention today? This design groups reading and revision by time, keeping the next study session within easy reach.",
    blueprint:
      "A single Flutter interface can organize study sessions by subject and time across mobile platforms.",
    layers: ["Student", "Flutter app", "Study plan"],
    stack: ["Flutter"],
  },
  {
    slug: "kitchen",
    title: "Kitchen Management Mobile App",
    platforms: ["Mobile"],
    field: "Kitchen operations",
    summary:
      "A mobile workspace for managing the day-to-day work of a kitchen.",
    approach:
      "I built a cross-platform Flutter application for kitchen operations, bringing the management workflow to a mobile interface.",
    concept:
      "During a busy service, a quick glance matters. This design separates prep work by station and puts the next task in large type.",
    blueprint:
      "A kitchen team could use the Flutter interface to group prep tasks by station and mark each one complete.",
    layers: ["Kitchen team", "Flutter app", "Prep list"],
    stack: ["Flutter"],
  },
  {
    slug: "shopping",
    title: "Online Shopping Platform",
    platforms: ["Web"],
    field: "E-commerce",
    summary:
      "A full-stack e-commerce website that connects a shopping interface to services through APIs.",
    approach:
      "I developed both the web interface and backend, integrating APIs into the shopping experience. My work included the visual design and the way shoppers move through the site.",
    concept:
      "The storefront concept gives each product a clear silhouette. A restrained layout keeps the focus on the object and its details.",
    blueprint:
      "The storefront could request product details from the backend through an API and render them in the catalog.",
    layers: ["Storefront", "API integration", "Web services"],
    stack: ["API integration"],
  },
  {
    slug: "medical",
    title: "Medical Tourism Platform",
    platforms: ["Web"],
    field: "Medical tourism",
    summary:
      "A web platform for the medical tourism industry, where travel and healthcare meet.",
    approach:
      "I built the web platform across the frontend and backend, translating the needs of the medical tourism sector into a browser-based product.",
    concept:
      "This exploration puts care and destination information side by side so visitors can consider both parts of a trip.",
    blueprint:
      "A visitor could select a destination on the web page to retrieve relevant care options from the backend.",
    layers: ["Visitor", "Web interface", "Backend"],
  },
  {
    slug: "events",
    title: "Event Management Platform",
    platforms: ["Web"],
    field: "Events",
    summary:
      "A web platform designed to simplify the work of organizing events.",
    approach:
      "I designed and developed a full-stack website around event management workflows, covering the organizer’s interface and the application behind it.",
    concept:
      "This schedule study gives the date as much weight as the event title. A narrow agenda column makes it easy to scan what comes next.",
    blueprint:
      "An organizer could update a session through the web interface and save the new time on the server.",
    layers: ["Organizer", "Web interface", "Backend"],
  },
];
export function category(p: Project) {
  return p.platforms.length === 2
    ? "Web & mobile"
    : p.platforms[0] === "Web"
      ? "Full-stack web"
      : "Cross-platform mobile";
}
export function projectPath(p: Project) {
  return "/projects/" + p.slug;
}
