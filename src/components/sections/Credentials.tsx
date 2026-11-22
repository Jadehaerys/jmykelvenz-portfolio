import { FadeIn } from "../ui/FadeIn";
import { SectionLabel } from "../ui/SectionLabel";
import { SKILLS, EDUCATION, CERTIFICATIONS } from "../../data/config";

export function Credentials() {
  return (
    <section
      id="skills"
      className="bg-bg py-24 md:py-32"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">

        {/* ── Technical skills ── */}
        <FadeIn>
          <div className="mb-12 md:mb-16 max-w-2xl">
            <SectionLabel>Technical Skills</SectionLabel>
            <h2
              id="skills-heading"
              className="mt-4 font-display font-bold text-3xl md:text-4xl text-text leading-tight"
            >
              The tools I work with.
            </h2>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 gap-5">
          {SKILLS.map((group, i) => (
            <FadeIn key={group.label} delay={i * 0.06} className="h-full">
              <div className="h-full p-6 rounded-2xl bg-surface border border-border">
                <h3 className="font-display font-bold text-base text-text">
                  {group.label}
                </h3>
                <p className="mt-2 font-body text-sm text-muted leading-relaxed">
                  {group.items}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* ── Education + certifications ── */}
        <div className="mt-20 md:mt-24 grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <FadeIn>
            <SectionLabel>Education</SectionLabel>
            <div className="mt-5 p-6 rounded-2xl bg-surface border border-border space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="font-display font-bold text-lg text-text">
                  {EDUCATION.degree}
                </h3>
                <p className="font-body text-sm font-semibold text-accent sm:whitespace-nowrap">
                  {EDUCATION.period}
                </p>
              </div>
              <p className="font-body text-sm text-text">{EDUCATION.school}</p>
              <p className="font-body text-sm text-muted">{EDUCATION.details}</p>
              <p className="font-body text-sm text-muted">{EDUCATION.highSchool}</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <SectionLabel>Certifications and Awards</SectionLabel>
            <ul className="mt-5 space-y-3" role="list">
              {CERTIFICATIONS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "var(--color-accent)" }}
                    aria-hidden="true"
                  />
                  <span className="font-body text-sm md:text-base text-text leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
