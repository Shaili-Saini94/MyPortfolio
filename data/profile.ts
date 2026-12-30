export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const profile = {
  name: "Shaili Saini",
  initials: "SS",
  /** Tag above the name. Set to "" to hide it. */
  availability: "Open to opportunities",
  role: "Lead Android Engineer",
  focus: "Kotlin Multiplatform, backend and AI-driven apps",
  intro:
    "I build secure, high-performance Android apps in Kotlin and Jetpack Compose, and lead the team that ships them. Lately I've been taking the same Kotlin further down the stack: shared code, Ktor backends and LLM tools.",
  location: "Delhi, India",
  email: "shaili.saini6@gmail.com",
  linkedin: "https://linkedin.com/in/shaili-saini-developer",
  github: "https://github.com/Shaili-Saini94",
  resume: "Shaili-Saini-Resume.pdf",
  languages: ["English", "Hindi"],
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "highlights", label: "Highlights" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/** The layers of the hero illustration, top to bottom. */
export const layers = [
  {
    id: "interface",
    label: "Interface",
    tone: "coral",
    detail: "Jetpack Compose on Android, and Compose Multiplatform for the web.",
  },
  {
    id: "domain",
    label: "Architecture",
    tone: "lilac",
    detail: "MVVM, MVI and Clean Architecture, split into modules a team can test and own.",
  },
  {
    id: "shared",
    label: "Shared Kotlin",
    tone: "mint",
    detail: "Kotlin Multiplatform business logic with Coroutines, Flow and SQLDelight.",
  },
  {
    id: "backend",
    label: "Backend",
    tone: "sky",
    detail: "REST APIs in Ktor with PostgreSQL. This is where I'm growing right now.",
  },
  {
    id: "ai",
    label: "AI tools",
    tone: "butter",
    detail: "Gemini and MCP tools, plus a TFLite model trained in Google Colab and imported into an app.",
  },
] as const;

export const about = {
  lead: "Lead Android Engineer with 9+ years of experience delivering secure, scalable apps in Kotlin and Java across education, healthcare, travel, payments and electric mobility.",
  /** `key: true` parts get the animated highlight. */
  body: [
    { text: "I lead an Android team building production apps with " },
    { text: "Jetpack Compose", key: true },
    { text: " and " },
    { text: "Clean Architecture", key: true },
    { text: ", share business logic across platforms through " },
    { text: "Kotlin Multiplatform", key: true },
    { text: ", and create web apps using " },
    { text: "Compose Multiplatform", key: true },
    { text: ". I'm now extending that expertise into backend development with Ktor and AI-powered tools built on " },
    { text: "Gemini and MCP", key: true },
    { text: "." },
  ] as { text: string; key?: boolean }[],
};

export const journey = [
  { icon: "smartphone", tone: "mint", title: "Android", text: "9+ years of production apps" },
  { icon: "share", tone: "lilac", title: "Kotlin Multiplatform", text: "Shared business logic" },
  { icon: "monitor", tone: "peach", title: "Compose Multiplatform", text: "Web experiences in Kotlin" },
  { icon: "server", tone: "sky", title: "Ktor backend", text: "REST APIs and databases" },
  { icon: "sparkles", tone: "butter", title: "AI and tool integration", text: "TFLite, Gemini and MCP" },
];

export const strengths = [
  {
    icon: "users",
    tone: "mint",
    title: "Leading the team",
    text: "I lead and mentor an Android team through code reviews and architecture guidance, and manage releases with product, QA, design and backend.",
  },
  {
    icon: "blocks",
    tone: "lilac",
    title: "Scalable architecture",
    text: "I design reusable components, clear interfaces and offline-ready features that keep data-heavy apps maintainable and testable.",
  },
  {
    icon: "bug",
    tone: "sky",
    title: "Quality and performance",
    text: "I use unit testing, Crashlytics analysis and code optimization to improve stability and performance in production.",
  },
  {
    icon: "sparkles",
    tone: "butter",
    title: "Applied AI",
    text: "I built a Gemini and MCP plugin for Android Studio, prototype LLM features, and trained a TFLite model in Google Colab for use in an app.",
  },
];

export const marquee = [
  { name: "Kotlin", icon: "code" },
  { name: "Jetpack Compose", icon: "layers" },
  { name: "Kotlin Multiplatform", icon: "share" },
  { name: "Compose Multiplatform", icon: "monitor" },
  { name: "Clean Architecture", icon: "box" },
  { name: "Coroutines and Flow", icon: "waves" },
  { name: "Ktor", icon: "server" },
  { name: "Gemini", icon: "sparkles" },
  { name: "Model Context Protocol", icon: "plug" },
  { name: "TensorFlow Lite", icon: "scan" },
  { name: "Google Colab", icon: "notebook" },
];
