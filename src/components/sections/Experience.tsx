import { FadeIn } from "../ui/FadeIn";
import { SectionLabel } from "../ui/SectionLabel";
import { EXPERIENCE } from "../../data/config";

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-bg py-24 md:py-32"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">

        {/* ── Header ── */}
        <FadeIn>
          <div className="mb-12 md:mb-16 max-w-2xl">
            <SectionLabel>Experience</SectionLabel>
            <h2
              id="experience-heading"
              className="mt-4 font-display font-bold text-3xl md:text-4xl text-text leading-tight"
            >
              Where I've built, and what shipped.
            </h2>
          </div>
        </FadeIn>

        {/* ── Roles ── */}
        <div className="space-y-5">
          {EXPERIENCE.map((job, i) => (
            <FadeIn key={`${job.company}-${job.role}`} delay={i * 0.06}>
              <article className="p-7 md:p-8 rounded-2xl bg-surface border border-border">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-6">
                  <h3 className="font-display font-bold text-xl text-text leading-snug">
                    {job.role}
                  </h3>
                  <p className="font-body text-sm font-semibold text-accent md:whitespace-nowrap">
                    {job.period}
                  </p>
                </div>
                <p className="mt-1 font-body text-sm text-muted">
                  {[job.company, job.descriptor, job.location, job.type]
                    .filter(Boolean)
                    .join(" | ")}
                  {job.url && (
                    <>
                      {" | "}
                      <a
                        href={`https://${job.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline"
                      >
                        {job.url}
                      </a>
                    </>
                  )}
                </p>

                {job.summary && (
                  <p className="mt-4 font-body text-sm italic text-muted leading-relaxed">
                    {job.summary}
                  </p>
                )}

                <ul className="mt-5 space-y-3" role="list">
                  {job.bullets.map((bullet) => (
                    <li key={bullet.lead ?? bullet.text} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: "var(--color-accent)" }}
                        aria-hidden="true"
                      />
                      <p className="font-body text-sm md:text-base text-text leading-relaxed">
                        {bullet.lead && (
                          <>
                            <strong className="font-semibold">{bullet.lead}</strong>{" "}
                          </>
                        )}
                        <span className="text-muted">{bullet.text}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
