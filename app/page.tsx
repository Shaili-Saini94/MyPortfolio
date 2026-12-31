import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Highlights } from "@/components/sections/Highlights";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { Skills } from "@/components/sections/Skills";
import { Stage } from "@/components/sections/Stage";

export default function Page() {
  return (
    <main id="main">
      <Stage />
      <MoreProjects />
      <About />
      <Skills />
      <Experience />
      <Highlights />
      <Education />
      <Contact />
    </main>
  );
}