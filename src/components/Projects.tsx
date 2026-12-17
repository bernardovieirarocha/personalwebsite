import { ExternalLink, Github } from "lucide-react";
import { Reveal } from "@/hooks/useScrollAnimation";
import { useTranslation } from "@/i18n";
import { projects, type Project } from "@/data/content";
import SectionHeading from "./SectionHeading";

/**
 * Projeto em destaque, num painel.
 *
 * O que se evita aqui é a GRADE de cards idênticos: cinco caixas do mesmo
 * tamanho, ícone em cima, título, dois parágrafos. Isso é template. Estes são
 * painéis empilhados em largura cheia, de alturas diferentes, e a superfície
 * existe para um motivo: as capturas precisavam de uma moldura para não
 * parecerem PNG solto no fundo da página.
 *
 * O tier de baixo ("Outros projetos") continua sendo lista sem caixa, de
 * propósito. É o contraste entre os dois que faz a hierarquia aparecer.
 */
/**
 * Texto do card: o resumo curto, e a descrição completa atrás de "Detalhes".
 * Nada some do site, só deixa de estar aberto de saída. `<details>` é nativo:
 * abre com teclado e leitor de tela sem JavaScript.
 */
const ProjectText = ({
  project,
  language,
  detailsLabel,
  className,
}: {
  project: Project;
  language: "pt" | "en";
  detailsLabel: string;
  className: string;
}) =>
  project.summary ? (
    <div className={className}>
      <p className="max-w-[62ch] text-sm text-muted-foreground">{project.summary[language]}</p>
      <details className="mt-2">
        <summary className="-my-2 cursor-pointer py-2 font-mono text-xs text-primary hover:text-foreground">
          {detailsLabel}
          {/* Nove "Detalhes" iguais não dizem nada a quem ouve a página. */}
          <span className="sr-only">: {project.title[language]}</span>
        </summary>
        <p className="mt-2 max-w-[62ch] text-sm text-muted-foreground">{project.description[language]}</p>
      </details>
    </div>
  ) : (
    <p className={`${className} max-w-[62ch] text-sm text-muted-foreground`}>{project.description[language]}</p>
  );

const FeaturedProject = ({
  project,
  language,
  detailsLabel,
}: {
  project: Project;
  language: "pt" | "en";
  detailsLabel: string;
}) => (
  <article className="rounded-lg border border-border bg-surface p-6 transition-colors duration-fast hover:border-border-strong sm:p-8">
    <div className="flex items-start justify-between gap-4">
      <h3 className="text-lead font-bold text-foreground [text-wrap:balance]">{project.title[language]}</h3>
      <ProjectLinks project={project} />
    </div>

    <ProjectText project={project} language={language} detailsLabel={detailsLabel} className="mt-3" />

    {/* Sem borda nos chips: sobre um painel que já tem borda, cada pílula
        contornada vira mais um retângulo competindo. Só o degrau de superfície. */}
    <ul className="mt-5 flex flex-wrap gap-2">
      {project.techStack.map((tech) => (
        <li
          key={tech}
          className="rounded bg-surface-raised px-2 py-1 font-mono text-xs text-muted-foreground"
        >
          {tech}
        </li>
      ))}
    </ul>

    {project.images && (
      <div className="mt-7 space-y-5">
        {project.images.map((image) => (
          // Proporção nativa, sem recorte: as capturas vão de 0.68:1 a 2.27:1,
          // e qualquer aspect fixo cortaria alguma. `width`/`height` são os do
          // arquivo, então o browser reserva a altura exata antes de baixar.
          //
          // `maxWidth` no tamanho do arquivo impede o upscale: o layout da PCB
          // tem 437 px de largura e, esticado até a largura do painel, viraria
          // borrão. As capturas grandes continuam ocupando a largura toda.
          <figure key={image.src} className="mx-auto" style={{ maxWidth: image.width }}>
            <div className="overflow-hidden rounded-md border border-border bg-background">
              <img
                src={image.src}
                alt={image.caption[language]}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
            {/* Mono porque é rótulo de figura, não prosa. */}
            <figcaption className="mt-2 font-mono text-xs text-muted-foreground [text-wrap:pretty]">
              {image.caption[language]}
            </figcaption>
          </figure>
        ))}
      </div>
    )}
  </article>
);

const ProjectLinks = ({ project }: { project: Project }) => {
  const { t, language } = useTranslation();
  const name = project.title[language];
  return (
    <div className="flex shrink-0 items-center gap-1">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.projects.githubLabel.replace("{name}", name)}
          className="grid h-11 w-11 place-items-center rounded-md text-muted-foreground transition-colors duration-fast hover:text-primary"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.projects.liveLabel.replace("{name}", name)}
          className="grid h-11 w-11 place-items-center rounded-md text-muted-foreground transition-colors duration-fast hover:text-primary"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
};


/** Card de "Outros projetos". */
const OtherProject = ({
  project,
  language,
  detailsLabel,
}: {
  project: Project;
  language: "pt" | "en";
  detailsLabel: string;
}) => (
  <li className="rounded-lg border border-border p-5 transition-colors duration-fast hover:border-border-strong">
    <div className="flex items-start justify-between gap-3">
      <h4 className="text-sm font-bold text-foreground [text-wrap:balance]">{project.title[language]}</h4>
      <ProjectLinks project={project} />
    </div>
    <ProjectText project={project} language={language} detailsLabel={detailsLabel} className="mt-2" />
    {/* A primeira captura, pequena e sem corte: os projetos que
        saíram dos destaques continuam mostrando o que são. */}
    {project.images?.[0] && (
      <div className="mt-4 flex h-40 items-center justify-center overflow-hidden rounded-md border border-border bg-background">
        <img
          src={project.images[0].src}
          alt={project.images[0].caption[language]}
          width={project.images[0].width}
          height={project.images[0].height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>
    )}
    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
      {project.techStack.map((tech) => (
        <li key={tech} className="font-mono text-xs text-muted-foreground">
          {tech}
        </li>
      ))}
    </ul>
  </li>
);

const Projects = () => {
  const { t, language } = useTranslation();

  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);
  const othersFirst = others.slice(0, 4);
  const othersRest = others.slice(4);

  return (
    <section id="projects" className="py-section">
      <div className="container px-6">
        <Reveal className="mx-auto max-w-3xl">
          <SectionHeading title={t.projects.title} />

          {/* space-y-6, não 14: com painel, a moldura já separa uma entrada da
              seguinte, e o vão grande era para compensar a ausência dela. */}
          <div className="space-y-6">
            {featured.map((project) => (
              <FeaturedProject key={project.title[language]} project={project} language={language} detailsLabel={t.projects.details} />
            ))}
          </div>

          {/* text-base e não text-xs: em 12px este h3 ficava MENOR que os h4 de
              14px dos cards logo abaixo dele. Mesma inversão do h2, um nível
              adentro. Mono porque aqui é divisor de tier, não título. */}
          <h3 className="mb-5 mt-16 font-mono text-base font-medium text-foreground">{t.projects.otherProjects}</h3>

          {/*
            AQUI o grid faz sentido, e só aqui. Estes cinco não têm captura: são
            título, um parágrafo e as tecnologias, então duas colunas cabem sem
            perder nada. Os destaques ficam em largura cheia justamente por
            causa da imagem: em duas colunas dentro de 768px cada captura teria
            ~360px, e o dashboard da telemetria e a tabela do Proxmox voltariam a
            ser ilegíveis. Foi esse o problema que a versão de coluna estreita
            tinha.

            `items-start` e `auto-rows-fr` fora de propósito: as descrições têm
            comprimentos bem diferentes, e forçar altura igual criaria a grade de
            caixas idênticas. Cada uma termina onde o texto dela termina.
          */}
          <ul className="grid gap-4 sm:grid-cols-2">
            {othersFirst.map((project) => (
              <OtherProject key={project.title[language]} project={project} language={language} detailsLabel={t.projects.details} />
            ))}
          </ul>

          {/* Os demais ficam no site, recolhidos: dez cards abertos davam
              ~3.000 px no celular antes do Contato. */}
          {othersRest.length > 0 && (
            <details className="group mt-4">
              <summary className="inline-flex cursor-pointer items-center rounded-md border border-border px-4 py-2 font-mono text-xs text-foreground transition-colors duration-fast hover:border-border-strong group-open:mb-4">
                {t.projects.showMore.replace("{n}", String(othersRest.length))}
              </summary>
              <ul className="grid gap-4 sm:grid-cols-2">
                {othersRest.map((project) => (
                  <OtherProject key={project.title[language]} project={project} language={language} detailsLabel={t.projects.details} />
                ))}
              </ul>
            </details>
          )}
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
