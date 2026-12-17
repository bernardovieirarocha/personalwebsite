import { Reveal } from "@/hooks/useScrollAnimation";
import { useTranslation } from "@/i18n";
import {
  workExperience,
  education,
  skills,
  groupExperience,
  formatDate,
  formatPeriod,
} from "@/data/content";
import SectionHeading from "./SectionHeading";

const Experience = () => {
  const { t, language } = useTranslation();
  const groups = groupExperience(workExperience);

  // A antiga seção Tecnologias virou esta linha: as mesmas tecnologias, sem
  // repetir em três lugares. Os projetos continuam com as suas.
  const allSkills = Array.from(
    new Set([
      ...skills.languages,
      ...skills.backend,
      ...skills.devops,
      ...skills.frontend,
      ...skills.embedded,
    ]),
  );

  return (
    <section id="experience" className="py-section">
      <div className="container px-6">
        <Reveal className="mx-auto max-w-3xl">
          <SectionHeading title={t.experience.title} />

          {/* Um bloco por lugar, como no LinkedIn: logo e nome em cima, os
              cargos daquele lugar embaixo. No celular os cargos não recuam
              para a coluna do logo: a coluna de texto ficava com ~220 px. */}
          <ol className="space-y-12">
            {groups.map((group) => {
              const groupPeriod = formatPeriod(group.startDate, group.endDate, language);
              return (
                <li key={`${group.company}-${group.startDate}`}>
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-surface-raised">
                      {group.logo ? (
                        <img
                          src={group.logo}
                          alt=""
                          width={44}
                          height={44}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">
                          {group.company.slice(0, 2)}
                        </span>
                      )}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="text-base font-bold text-foreground">{group.company}</h3>
                      <span className="shrink-0 font-mono text-xs text-muted-foreground">{groupPeriod}</span>
                    </div>
                  </div>

                  <ol className="relative mt-5 space-y-7 border-l border-border pl-4 sm:ml-[3.75rem] sm:pl-5">
                    {group.roles.map((job) => {
                      const period = formatPeriod(job.startDate, job.endDate, language);
                      return (
                        <li key={`${job.startDate}-${job.title.pt}`} className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[1.3125rem] top-2 h-2 w-2 rounded-full bg-primary ring-4 ring-background sm:-left-[1.4375rem]"
                          />

                          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                            <h4 className="text-sm font-medium text-foreground">{job.title[language]}</h4>
                            {/* Só repete a data quando ela diz algo que a do lugar não diz. */}
                            {period !== groupPeriod && (
                              <span className="shrink-0 font-mono text-xs text-muted-foreground">{period}</span>
                            )}
                          </div>

                          <p className="mt-2 max-w-[62ch] text-sm text-muted-foreground">{job.summary[language]}</p>

                          {job.highlights && (
                            <ul className="mt-2 max-w-[62ch] list-disc space-y-1 pl-4 text-sm text-muted-foreground marker:text-border-strong">
                              {job.highlights[language].map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </li>
              );
            })}
          </ol>

          <h3 className="mb-5 mt-14 font-mono text-base font-medium text-foreground">
            {t.experience.educationTitle}
          </h3>

          <ol className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {education
              .filter((item) => item.description)
              .map((item) => (
                <li key={item.institution.pt} className="border-t border-border pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-sm font-medium text-foreground">{item.degree[language]}</h4>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {formatPeriod(item.startDate, item.endDate, language)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.institution[language]}
                    {item.status && <span className="text-foreground">, {item.status[language]}</span>}
                  </p>
                </li>
              ))}
          </ol>

          <h3 id="skills" className="mb-3 mt-14 scroll-mt-24 font-mono text-base font-medium text-foreground">
            {t.skills.title}
          </h3>
          <p className="max-w-[62ch] text-sm text-muted-foreground">{allSkills.map((item) => item.replace(/ /g, "\u00a0")).join(" · ")}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default Experience;
