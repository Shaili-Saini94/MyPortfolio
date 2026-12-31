/** In the Highlights section, each small phone stands for this many downloads. */
export const perPhone = 10_000;

/** `count` sets the number of phones. `icon` is the app's file in public/projects/icons. */
export const downloads = [
  { app: "AuroScholar", label: "1M+", count: 1_000_000, icon: "scholar", glow: "#ff8a6b" },
  { app: "Project Inclusion", label: "100K+", count: 100_000, icon: "inclusion", glow: "#6fe3b0" },
  { app: "A3Charge", label: "100K+", count: 100_000, icon: "charge", glow: "#ffd65c" },
  { app: "NeuSource", label: "50K+", count: 50_000, icon: "growth", glow: "#bba9ff" },
  { app: "My Learning Assessment", label: "10K+", count: 10_000, icon: "assessment", glow: "#7cc4ff" },
] as const;

/** `art` picks the small moving picture on the card (components/art/FactArt.tsx). */
export const highlights = [
  { art: "years", value: "9+", title: "years in Android", text: "From Java and XML in 2017 to Compose and KMP today." },
  { art: "apps", value: "15+", title: "Android apps", text: "Education, travel, healthcare, payments, e-commerce, EV and enterprise." },
  { art: "speed", value: "2x", title: "faster theme setup", text: "Roughly, with the Gemini and MCP plugin I built for Android Studio." },
  { art: "pay", value: "5", title: "payment gateways", text: "Stripe, Razorpay, Google Pay, Paytm and Bharat Bill Pay, across the apps I've built." },
  { art: "team", value: "Lead", title: "of an Android team", text: "Mentoring engineers through code reviews and architecture guidance." },
  { art: "shield", value: "OWASP", title: "guided security", text: "Practices I follow to strengthen production Android apps." },
] as const;
