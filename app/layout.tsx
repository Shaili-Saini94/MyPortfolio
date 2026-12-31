import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Motion } from "@/components/layout/Motion";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollSpeed } from "@/components/layout/ScrollSpeed";
import { profile, siteUrl } from "@/data/profile";

const title = `${profile.name}, ${profile.role}`;
const description =
  "Portfolio of Shaili Saini, a Lead Android Engineer with 9+ years in Kotlin, Jetpack Compose and Kotlin Multiplatform, now building Ktor backends and AI-driven tools.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: profile.name, url: profile.linkedin }],
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "profile", url: "/", images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#d9f2e5", colorScheme: "light" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["Android", "Kotlin", "Jetpack Compose", "Kotlin Multiplatform", "Ktor", "Model Context Protocol"],
};

/** Skips the opening animation after the first view in a session. */
const introScript = `try{if(sessionStorage.getItem("intro"))document.documentElement.classList.add("seen");sessionStorage.setItem("intro","1")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <a className="skip" href="#main">Skip to content</a>
        <Preloader />
        <ScrollSpeed />
        <Motion>
          <Header />
          {children}
          <Footer />
          <BackToTop />
        </Motion>
      </body>
    </html>
  );
}
