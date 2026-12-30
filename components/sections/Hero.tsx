import { ArrowDown, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Marquee } from "@/components/ui/Marquee";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { StackDiagram } from "@/components/ui/StackDiagram";
import { WeightName } from "@/components/ui/WeightName";

export function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-glow" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap">
        {profile.availability && (
          <a className="availability" href="#contact"><i aria-hidden="true" />{profile.availability}</a>
        )}
        <WeightName name={profile.name} />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-role">{profile.role}<span>{profile.focus}</span></p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="actions">
              <a className="button" href="#projects"><ArrowDown size={18} aria-hidden="true" />View my work</a>
              <ResumeLink />
              <a className="button quiet" href="#contact"><Mail size={18} aria-hidden="true" />Contact me</a>
            </div>
          </div>
          <StackDiagram />
        </div>
      </div>
      <Marquee />
    </section>
  );
}
