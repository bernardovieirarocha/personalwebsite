import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  Briefcase,
  Calendar,
  Code2,
  ExternalLink,
  FlaskConical,
  FolderKanban,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Printer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import { useTranslation } from "@/i18n";
import {
  certifications,
  education,
  personalInfo,
  projects,
  research,
  skills,
  socialLinks,
  workExperience,
  groupExperience,
  formatDate,
  resumeUpdatedAt,
  formatPeriod as formatPeriodFor,
} from "@/data/content";

/**
 * Página de currículo. Substitui o antigo site bernardorocha.me (repo `cv`).
 *
 * Diferença central em relação ao original: nenhum dado é declarado aqui.
 * Tudo vem de src/data/content.ts, então currículo e home nunca divergem.
 *
 * Esta página É o PDF do currículo: o botão chama window.print() e o bloco
 * `@media print` de src/index.css troca os tokens do tema escuro por tinta
 * sobre branco. As classes `print:` daqui cuidam só do que é estrutura
 * (esconder a navegação, tirar a linha da timeline), não de cor.
 */
const Resume = () => {
  const { t, language, localePath } = useTranslation();

  // Data fixa: com new Date() o currículo dizia "atualizado" no mês em que
  // fosse aberto, e o HTML pré-renderizado saía com a data do build.
  const updatedAt = new Date(`${resumeUpdatedAt}-15T12:00:00`).toLocaleDateString(language === "pt" ? "pt-BR" : "en-US", {
    month: "long",
    year: "numeric",
  });

  const formatPeriod = (start: string, end: string | null) => formatPeriodFor(start, end, language);

  const skillGroups = [
    { title: t.resume.skillCategories.languages, items: skills.languages },
    { title: t.resume.skillCategories.backend, items: skills.backend },
    { title: t.resume.skillCategories.devops, items: skills.devops },
    { title: t.resume.skillCategories.frontend, items: skills.frontend },
    { title: t.resume.skillCategories.embedded, items: skills.embedded },
  ];

  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <>
      <Seo title={t.seo.resume.title} description={t.seo.resume.description} path="/resume" />

      <div className="min-h-screen bg-background">
        {/* Barra superior: some na impressão */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border print:hidden">
          <nav className="container px-6 h-16 flex items-center justify-between gap-4">
            <Link
              to={localePath("/")}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t.resume.backHome}
            </Link>
            <Button variant="outline" size="sm" onClick={() => window.print()} className="gap-2">
              <Printer className="w-4 h-4" aria-hidden="true" />
              {t.resume.downloadPdf}
            </Button>
          </nav>
        </header>

        <main className="pt-24 pb-16 print:pt-0 print:pb-0">
          <div className="container mx-auto max-w-4xl px-6 print:max-w-none print:px-0">
            {/* Cabeçalho: contatos numa linha só, sem repetir o domínio de
                cada serviço. O ícone já diz qual é, e o espaço vai para o
                conteúdo do currículo. */}
            <section className="mb-10 pb-6 border-b border-border print:mb-4 print:pb-4">
              <h1 className="text-title font-bold mb-2">{personalInfo.fullName}</h1>
              <p className="text-base text-primary mb-4">{t.resume.role}</p>

              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {personalInfo.email}
                  </a>
                </li>
                <li>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                    bernardovieirarocha
                  </a>
                </li>
                <li>
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    bernardovrocha
                  </a>
                </li>
                <li className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {`${personalInfo.location.city}, ${personalInfo.location.state}, ${
                    language === "pt"
                      ? personalInfo.location.country
                      : personalInfo.location.countryEn
                  }`}
                </li>
              </ul>
            </section>

            {/* Resumo */}
            <section className="mb-10 print:mb-4">
              <p className="text-muted-foreground leading-relaxed print:leading-snug max-w-[62ch] print:max-w-none">{t.resume.summary}</p>
            </section>

            {/* Experiência */}
            <section className="mb-10 print:mb-4">
              <div className="flex items-center gap-3 mb-6 print:mb-2">
                <Briefcase className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-lead font-bold">{t.resume.sections.experience}</h2>
              </div>
              {/* Agrupada por lugar, como em Experiência na home: o nome e o
                  período do lugar em cima, os cargos dele embaixo. */}
              <div className="space-y-8 print:space-y-4">
                {groupExperience(workExperience).map((group) => (
                  <article key={`${group.company}-${group.startDate}`}>
                    <div className="flex items-center gap-3 mb-3 print:mb-1">
                      {group.logo && (
                        <img
                          src={group.logo}
                          alt=""
                          width={28}
                          height={28}
                          loading="lazy"
                          className="h-7 w-7 rounded border border-border bg-secondary object-contain print:hidden"
                        />
                      )}
                      <div className="flex flex-1 flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h3 className="font-bold">{group.company}</h3>
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                          <Calendar className="w-3 h-3" aria-hidden="true" />
                          {formatPeriod(group.startDate, group.endDate)}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-5 print:space-y-3">
                      {group.roles.map((exp) => (
                        <div
                          key={`${exp.startDate}-${exp.title.pt}`}
                          className="relative pl-6 print:pl-0 border-l-2 print:border-l-0 border-border"
                        >
                          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-background border-2 border-primary print:hidden" />
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <h4 className="text-sm font-medium text-primary">{exp.title[language]}</h4>
                            {formatPeriod(exp.startDate, exp.endDate) !==
                              formatPeriod(group.startDate, group.endDate) && (
                              <span className="text-xs text-muted-foreground font-mono">
                                {formatPeriod(exp.startDate, exp.endDate)}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground max-w-[62ch] print:max-w-none">
                            {exp.summary[language]}
                          </p>
                          {exp.highlights && (
                            <ul className="mt-1 list-disc pl-4 text-sm text-muted-foreground max-w-[62ch] print:max-w-none">
                              {exp.highlights[language].map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          )}
                          <div className="mb-3" />
                          <div className="flex flex-wrap gap-2 print:gap-1.5">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-1 text-xs font-mono rounded bg-secondary text-muted-foreground print:border print:border-border print:px-1.5 print:py-0"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Formação */}
            <section className="mb-10 print:mb-4">
              <div className="flex items-center gap-3 mb-6 print:mb-2">
                <GraduationCap className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-lead font-bold">{t.resume.sections.education}</h2>
              </div>
              <div className="space-y-5 print:space-y-3">
                {education.map((edu) => (
                  <article
                    key={`${edu.institution.pt}-${edu.startDate}`}
                    className="relative pl-6 print:pl-0 border-l-2 print:border-l-0 border-border"
                  >
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-background border-2 border-primary print:hidden" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h3 className="font-bold">{edu.degree[language]}</h3>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        {formatPeriod(edu.startDate, edu.endDate)}
                      </span>
                    </div>
                    <p className="text-primary text-sm">{edu.institution[language]}</p>
                    {edu.description && (
                      <p className="text-sm text-muted-foreground mt-1 max-w-[62ch] print:max-w-none">
                        {edu.description[language]}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* Trabalhos apresentados. Só entra aqui o que foi submetido,
                aceito e apresentado, com autoria e orientação como o evento
                registrou. A iniciação científica é vínculo, não submissão:
                fica em Experiência, e o que ela produzir cai neste bloco.
                Vem logo depois da Formação porque quem abre este arquivo por
                causa de uma vaga de pesquisa procura isto antes da stack. */}
            <section className="mb-10 print:mb-4">
              <div className="flex items-center gap-3 mb-6 print:mb-2">
                <FlaskConical className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-lead font-bold">{t.resume.sections.research}</h2>
              </div>
              <div className="space-y-5 print:space-y-3">
                {research.map((item) => (
                  <article
                    key={item.title.en}
                    className="relative pl-6 print:pl-0 border-l-2 print:border-l-0 border-border"
                  >
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-background border-2 border-primary print:hidden" />
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <h3 className="font-bold">{item.title[language]}</h3>
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono shrink-0">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        {formatDate(item.date, language)}
                      </span>
                    </div>
                    <p className="text-primary text-sm">{item.venue[language]}</p>
                    <p className="text-sm text-muted-foreground mt-1 max-w-[62ch] print:max-w-none">
                      {(item.summary ?? item.description)[language]}
                    </p>
                    {item.summary && (
                      <details className="mt-1 max-w-[62ch] print:hidden">
                        <summary className="cursor-pointer font-mono text-xs text-primary">
                          {t.projects.details}
                          <span className="sr-only">: {item.title[language]}</span>
                        </summary>
                        <p className="mt-1 text-sm text-muted-foreground">{item.description[language]}</p>
                      </details>
                    )}
                    {/* Mono porque é ficha catalográfica, não prosa: tipo de
                        contribuição, autoria na ordem da submissão, orientação. */}
                    <p className="font-mono text-xs text-muted-foreground mt-2 max-w-[62ch] print:max-w-none">
                      {item.kind[language]}
                      {" · "}
                      {item.authors.join(", ")}
                      {item.advisors && (
                        <>
                          {" · "}
                          {t.resume.advisors}: {item.advisors.join(", ")}
                        </>
                      )}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Habilidades técnicas */}
            <section className="mb-10 print:mb-4">
              <div className="flex items-center gap-3 mb-6 print:mb-2">
                <Code2 className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-lead font-bold">{t.resume.sections.skills}</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-5 print:grid-cols-2 print:gap-3">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="font-mono text-primary text-xs mb-2">{group.title}</h3>
                    <p className="text-sm text-muted-foreground max-w-[62ch] print:max-w-none">{group.items.join(" · ")}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Projetos */}
            <section className="mb-10 print:mb-4">
              <div className="flex items-center gap-3 mb-6 print:mb-2">
                <FolderKanban className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-lead font-bold">{t.resume.sections.projects}</h2>
              </div>
              <div className="space-y-4 print:space-y-2.5">
                {featuredProjects.map((project) => (
                  <article key={project.title.pt}>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold">{project.title[language]}</h3>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t.projects.githubLabel.replace("{name}", project.title[language])}
                          className="-m-1.5 p-1.5 text-muted-foreground hover:text-primary transition-colors print:hidden"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t.projects.liveLabel.replace("{name}", project.title[language])}
                          className="-m-1.5 p-1.5 text-muted-foreground hover:text-primary transition-colors print:hidden"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1 max-w-[62ch] print:max-w-none">
                      {(project.summary ?? project.description)[language]}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground max-w-[62ch] print:max-w-none">
                      {project.techStack.join(" · ")}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Certificações */}
            <section className="mb-10 print:mb-4">
              <div className="flex items-center gap-3 mb-6 print:mb-2">
                <Award className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-lead font-bold">{t.resume.sections.certifications}</h2>
              </div>
              <div className="space-y-3 print:space-y-1.5">
                {certifications.map((cert) => (
                  <div
                    key={cert.name.en}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <p className="text-sm">
                      {cert.name[language]}
                      <span className="text-muted-foreground">, {cert.issuer}</span>
                    </p>
                    <span className="font-mono text-xs text-muted-foreground">{cert.date}</span>
                  </div>
                ))}
              </div>
            </section>

            <p className="font-mono text-xs text-muted-foreground border-t border-border pt-6 max-w-[62ch] print:max-w-none">
              {t.resume.updatedIn} {updatedAt}
            </p>
          </div>
        </main>
      </div>
    </>
  );
};

export default Resume;
