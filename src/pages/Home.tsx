import { Hero }            from "../components/sections/Hero";
import { About }           from "../components/sections/About";
import { Experience }       from "../components/sections/Experience";
import { OtherProjects }   from "../components/sections/OtherProjects";
import { Capabilities }    from "../components/sections/Capabilities";
import { Credentials }      from "../components/sections/Credentials";
import { Philosophy }      from "../components/sections/Philosophy";
import { Contact }         from "../components/sections/Contact";

export function Home() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Experience />
      <OtherProjects />
      <Capabilities />
      <Credentials />
      <Philosophy />
      <Contact />
    </main>
  );
}
