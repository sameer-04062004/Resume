import type { ResumeData, RichTextSegment } from '../data/resume';

function RichText({ segments }: { segments: RichTextSegment[] }) {
  return (
    <>
      {segments.map((seg, i) => {
        if (seg.bold && seg.italic) {
          return (
            <strong key={i} className="font-bold italic">
              {seg.text}
            </strong>
          );
        }
        if (seg.bold) {
          return (
            <strong key={i} className="font-bold">
              {seg.text}
            </strong>
          );
        }
        if (seg.italic) {
          return (
            <em key={i} className="italic">
              {seg.text}
            </em>
          );
        }
        return <span key={i}>{seg.text}</span>;
      })}
    </>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="resume-section-title mb-1.5 pb-0.5 text-[11.5px] font-bold uppercase leading-tight">
      {title}
    </h2>
  );
}

export function ResumeDocument({ data }: { data: ResumeData }) {
  return (
    <article
      className="resume-page mx-auto rounded-sm px-7 py-6 sm:px-10 sm:py-8 print:px-0 print:py-0"
      aria-label={`${data.name} Resume`}
    >
      {/* Header */}
      <header className="mb-3.5 text-center">
        <h1 className="text-[26px] font-bold leading-tight tracking-tight text-black">
          {data.name}
        </h1>
        <p className="mt-0.5 text-[12px] font-bold leading-snug text-black">
          {data.headline}
        </p>
        <p className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[11px] leading-snug text-neutral-900">
          <span>{data.location}</span>
          <span aria-hidden="true" className="text-neutral-500">
            |
          </span>
          <a
            href={`tel:${data.phone.replace(/\s+/g, '')}`}
            className="hover:underline"
          >
            {data.phone}
          </a>
          <span aria-hidden="true" className="text-neutral-500">
            |
          </span>
          <a href={`mailto:${data.email}`} className="hover:underline">
            {data.email}
          </a>
          <span aria-hidden="true" className="text-neutral-500">
            |
          </span>
          <a
            href={data.linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="text-[#1f4e8c] underline decoration-[#1f4e8c]/70 underline-offset-2 hover:decoration-[#1f4e8c]"
          >
            {data.linkedin.label}
          </a>
          <span aria-hidden="true" className="text-neutral-500">
            |
          </span>
          <a
            href={data.github.url}
            target="_blank"
            rel="noreferrer"
            className="text-[#1f4e8c] underline decoration-[#1f4e8c]/70 underline-offset-2 hover:decoration-[#1f4e8c]"
          >
            {data.github.label}
          </a>
        </p>
      </header>

      {/* Summary */}
      <section className="mb-3">
        <p className="text-[11px] leading-[1.35] text-black">
          <RichText segments={data.summary} />
        </p>
      </section>

      {/* Areas of Expertise */}
      <section className="mb-3">
        <SectionHeading title="Areas of Expertise" />
        <p className="text-[10.8px] leading-[1.38] text-black">
          {data.expertise.join(' • ')}
        </p>
      </section>

      {/* Professional Experience */}
      <section className="mb-3">
        <SectionHeading title="Professional Experience" />
        <div className="space-y-2">
          {data.experience.map((item) => (
            <div key={`${item.role}-${item.company}`}>
              <div className="flex flex-col justify-between gap-x-4 text-[11.2px] leading-snug sm:flex-row sm:items-baseline">
                <div>
                  <span className="font-bold text-black">{item.role}</span>
                  <span className="mx-1.5 text-neutral-500">|</span>
                  <span className="text-neutral-900">
                    {item.company}, {item.location}
                  </span>
                </div>
                <span className="shrink-0 italic text-neutral-900 sm:text-right">
                  {item.period}
                </span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-[10.8px] leading-[1.35] text-black">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx}>
                    <RichText segments={bullet} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-3">
        <SectionHeading title="Projects" />
        <div className="space-y-1.5">
          {data.projects.map((project) => (
            <div key={project.title}>
              <div className="text-[11.2px] leading-snug">
                <span className="font-bold text-black">{project.title}</span>
                <span className="mx-1.5 text-neutral-500">|</span>
                <span className="text-neutral-900">{project.context}</span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-[10.8px] leading-[1.34] text-black">
                {project.bullets.map((bullet, idx) => (
                  <li key={idx}>
                    <RichText segments={bullet} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-3">
        <SectionHeading title="Education" />
        <div className="space-y-0.5">
          {data.education.map((edu) => (
            <div key={edu.institution}>
              <div className="flex flex-col justify-between gap-x-4 text-[11.2px] leading-snug sm:flex-row sm:items-baseline">
                <div>
                  <span className="font-bold text-black">{edu.institution}</span>
                  {edu.details && (
                    <span className="ml-2 font-normal text-neutral-900">
                      {edu.details}
                    </span>
                  )}
                </div>
                {edu.date && (
                  <span className="shrink-0 italic text-neutral-900 sm:text-right">
                    {edu.date}
                  </span>
                )}
              </div>
              {edu.degree && (
                <ul className="mt-0.5 list-disc pl-5 text-[10.8px] leading-[1.34] text-black">
                  <li>
                    {edu.degree}
                    {edu.score && <span className="ml-3">{edu.score}</span>}
                  </li>
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Courses & Certifications */}
      <section className="mb-3">
        <SectionHeading title="Courses & Certifications" />
        <ul className="list-disc space-y-0.5 pl-5 text-[10.8px] leading-[1.35] text-black">
          {data.certifications.map((cert) => (
            <li key={cert}>{cert}</li>
          ))}
        </ul>
      </section>

      {/* Achievements */}
      <section className="mb-3">
        <SectionHeading title="Achievements" />
        <ul className="list-disc space-y-0.5 pl-5 text-[10.8px] leading-[1.35] text-black">
          {data.achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
        </ul>
      </section>

      {/* Languages */}
      <section>
        <SectionHeading title="Languages" />
        <p className="text-[10.8px] leading-[1.35] text-black">
          {data.languages.join(' • ')}
        </p>
      </section>
    </article>
  );
}
