export type Role = {
  company: string;
  title: string;
  place: string;
  period: string;
  current?: boolean;
  lead: string;
  points: string[];
  apps: string[];
  tech: string[];
};

export const experience: Role[] = [
  {
    company: "Sri Aurobindo Society",
    title: "Assistant Manager, Android",
    place: "Delhi",
    period: "Apr 2024 – Present",
    current: true,
    lead: "I own the design and delivery of production education apps, and lead the Android team behind them.",
    points: [
      "Build with KMP, Jetpack Compose, MVVM/MVI and Clean Architecture, turning business requirements into reusable, testable components.",
      "Lead and mentor the Android team through code reviews and architecture guidance.",
      "Manage unit testing, CI/CD, Crashlytics monitoring and Google Play releases with product, QA, design and backend teams.",
      "Designed offline-ready features for data-heavy assessment workflows, keeping shared Kotlin code maintainable.",
      "Strengthened app security with improvements guided by OWASP practices.",
      "Built a Gemini and MCP plugin for Android Studio that makes theme and resource setup about 2x faster.",
    ],
    apps: ["Project Inclusion", "My Learning Assessment", "AuroScholar", "School Master (Web app)"],
    tech: ["Kotlin Multiplatform", "Jetpack Compose", "Compose Multiplatform", "Clean Architecture", "Gemini", "MCP"],
  },
  {
    company: "Parangat Technologies",
    title: "Senior Android Developer",
    place: "Noida",
    period: "Dec 2021 – Mar 2024",
    lead: "Delivered 5+ production Android apps across travel, marketplace and consumer products.",
    points: [
      "Designed reusable architecture components and application interfaces in Kotlin and Java.",
      "Integrated 3 payment gateways securely: Stripe, Razorpay and Google Pay.",
      "Improved stability and performance through unit testing, Crashlytics analysis and code optimization.",
    ],
    apps: ["Syber Travel (Haboob)", "A3Charge", "BetterApp", "NFT Marketplace", "JobnFound"],
    tech: ["Kotlin", "Java", "XML", "MVVM", "MVP", "Room", "Firebase", "REST APIs"],
  },
  {
    company: "Aforeserve Pvt. Ltd.",
    title: "Android Developer",
    place: "Noida",
    period: "Sep 2020 – Dec 2021",
    lead: "Built hardware checks for an enterprise app that verifies phones before deployment or resale.",
    points: [
      "Implemented NFC, biometric authentication and camera checks, along with SIM, screen and other hardware tests.",
      "Added secure local storage and remote synchronization for device validation.",
      "Performed SDK validation, unit testing and performance improvements.",
    ],
    apps: ["QC App"],
    tech: ["SOAP", "REST APIs", "NFC", "Biometrics", "Camera APIs"],
  },
  {
    company: "Ace Global Solutions",
    title: "Android App Developer",
    place: "Delhi",
    period: "Apr 2019 – Sep 2020",
    lead: "Integrated Razorpay and Google Pay across healthcare, bill payment and e-commerce apps.",
    points: [
      "Architected a clinic and hospital booking app from scratch.",
      "Contributed to solution design, performance optimization and analytics-based defect resolution.",
    ],
    apps: ["RACLAC", "One Click with Milk", "aFreshBasket", "NeuSource", "UlluPay"],
    tech: ["Java", "MVC", "Razorpay", "Google Pay", "Bharat Bill Pay"],
  },
  {
    company: "Lithion Power",
    title: "Android Developer",
    place: "Delhi",
    period: "Oct 2018 – Apr 2019",
    lead: "Took a battery-swap app for e-rickshaw drivers from UI design to deployment.",
    points: ["Built real-time location, search for swapping points within 5 km, and Paytm payments.", "Localized the app in Hindi and English for drivers."],
    apps: ["Driver App"],
    tech: ["Java", "XML", "Google Maps", "Google Location API", "Paytm"],
  },
  {
    company: "Atlas Systems",
    title: "Junior Software Developer",
    place: "Bangalore",
    period: "Apr 2017 – Apr 2018",
    lead: "Created UI screens for 2 credit bureau reporting apps used by bank employees and customers.",
    points: ["Supported testing, deployment, version upgrades and production fixes."],
    apps: ["Self-Inquiry", "Easy Inquiry"],
    tech: ["Java", "XML"],
  },
];
