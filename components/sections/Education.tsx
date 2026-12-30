import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="wrap">
        <Heading id="education-title">Education</Heading>
        <Reveal>
          <ul className="education">
            {education.map((item) => (
              <li key={item.title}>
                <span className={`edu-icon tone-${item.tone}`}><Icon name={item.icon} size={26} /></span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <p className="edu-school">{item.school}</p>
                <p className="edu-year">{item.year}</p>
              </li>
            ))}
          </ul>
          <p className="languages">I speak {profile.languages.join(" and ")}.</p>
        </Reveal>
      </div>
    </section>
  );
}
