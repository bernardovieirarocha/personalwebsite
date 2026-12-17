export const pt = {
  // Navigation
  nav: {
    about: "Sobre",
    experience: "Experiência",
    skills: "Tecnologias",
    projects: "Projetos",
    contact: "Contato",
    language: "Idioma",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    menu: "Menu",
    resumeSite: "Currículo",
    home: "Início",
    skipToContent: "Pular para o conteúdo",
  },

  // Hero Section
  hero: {
    role: "Engenharia de Computação na UFCIMG",
    summary:
      "Trabalho com backend, dados e infraestrutura. Meu projeto mais completo é a plataforma de sócios da Fórmula CEFAST, em produção desde fevereiro de 2026.",
    viewProjects: "Ver projetos",
    contactMe: "Contato",
    photoAlt: "Foto de {name}",
  },

  // About Section
  about: {
    title: "Sobre",
    // O Sobre não repete a linha do tempo: Experiência e Projetos já a
    // contam, com data. Aqui vai a única coisa que elas não conseguem
    // dizer (como você trabalha) e a prova disso num artefato seu.
    paragraphs: {
      p1: "Comecei desenhando placas em Altium e migrei para o software. O que me interessa hoje é o caminho inteiro de um sistema: o modelo de dados, o serviço que o expõe, o container onde ele roda e o deploy.",
      // TODO(bernardo): regra 5, uma frase sobre algo que ainda não está
      // resolvido faz mais por este parágrafo que qualquer adjetivo.
      p2: "Do hardware ficou um hábito: testar antes de confiar. Na plataforma de sócios, pagar um Pix de verdade em produção revelou um bug que os testes não pegavam: a tela confirmava o pagamento e o sócio continuava pendente. Parei as funcionalidades novas, auditei o código e coloquei os pagamentos sob testes automatizados.",
      // TODO(bernardo): a linha humana, e só você tem essa. O modelo é o
      // Mitchell Hashimoto: não "sou apaixonado por aviação", mas "tenho
      // licença de piloto privado com habilitação por instrumentos".
      // Específica, verificável, sem relação com o trabalho. Enquanto
      // estiver vazia ela simplesmente não é renderizada.
      p3: "",
    },
  },

  // Experience Section
  experience: {
    title: "Experiência",
    educationTitle: "Formação",
    since: "desde",
  },

  // Skills Section
  skills: {
    title: "Tecnologias",
    categories: {
      languages: "Linguagens",
      backend: "Backend e APIs",
      embedded: "Embarcados e hardware",
      devops: "DevOps e infraestrutura",
      frontend: "Frontend e web",
    },
  },

  // Projects Section
  projects: {
    title: "Projetos",
    otherProjects: "Outros Projetos",
    details: "Detalhes",
    showMore: "Ver os outros {n} projetos",
    githubLabel: "{name} no GitHub",
    liveLabel: "Abrir {name}",
  },

  // Contact Section
  contact: {
    title: "Contato",
    description:
      "Aberto a conversas sobre backend, dados, infraestrutura e criptografia, e a oportunidades de estágio e pesquisa. O e‑mail é o caminho mais direto.",
    emailLabel: "E-mail",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
    // Contact.tsx já pedia esta chave; ela nunca existiu em nenhum
    // idioma, então o card de localização renderizava sem rótulo.
    locationLabel: "Localização",
    location: "Belo Horizonte, MG, Brasil",
    sendMessage: "Mandar um e-mail",
  },

  // Footer
  footer: {
    builtWith: "Feito com React, TypeScript e Tailwind CSS.",
  },

  // SEO por rota
  seo: {
    home: {
      title:
        "Bernardo Rocha | Dados, backend e infraestrutura",
      description:
        "Estudante de Engenharia de Computação na UFCIMG, antigo CEFET-MG. Backend, dados e infraestrutura, da plataforma de sócios aos servidores da Fórmula CEFAST.",
    },
    resume: {
      title: "Currículo | Bernardo Rocha",
      description:
        "Formação, experiência, pesquisa e projetos de Bernardo Vieira Rocha, Engenharia de Computação na UFCIMG.",
    },
    notFound: {
      title: "Página não encontrada | Bernardo Rocha",
      description: "Esta página não existe.",
    },
  },

  // 404
  notFound: {
    title: "Página não encontrada",
    description: "O endereço que você abriu não existe ou foi movido.",
    backHome: "Voltar para a home",
  },

  // Resume Page
  resume: {
    downloadPdf: "Salvar em PDF",
    backHome: "Voltar",
    role: "Engenharia de Computação (UFCIMG)",
    summary:
      "Curso Engenharia de Computação na UFCIMG, antigo CEFET-MG, e trabalho com backend, dados e infraestrutura. Na equipe Fórmula CEFAST SAE criei e liderei a área de TI, respondendo pela stack, pela infraestrutura e pelas pessoas da área, depois de começar como projetista eletrônico em Altium Designer. Também faço iniciação científica em verificação de hardware, com testbenches automatizados para os módulos Verilog HDL do núcleo do NES na plataforma MiSTer FPGA.",
    sections: {
      experience: "Experiência",
      education: "Formação",
      research: "Trabalhos Apresentados",
      skills: "Habilidades Técnicas",
      projects: "Projetos",
      certifications: "Certificações",
    },
    skillCategories: {
      languages: "Linguagens",
      backend: "Backend e APIs",
      embedded: "Embarcados e hardware",
      devops: "DevOps e infraestrutura",
      frontend: "Frontend e web",
    },
    advisors: "Orientação",
    updatedIn: "Atualizado em",
  },
} as const;

// Deep string type for translations - allows any string value
type DeepStringify<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepStringify<T[K]>;
};

export type TranslationKeys = DeepStringify<typeof pt>;
