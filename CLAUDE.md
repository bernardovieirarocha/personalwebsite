# CLAUDE.md: bernardorocha.com

Contexto para o Claude Code trabalhando neste repositório. Leia antes de qualquer alteração.

## O que é este projeto

Portfólio pessoal de **Bernardo Vieira Rocha** ("berd"), em `https://bernardorocha.com`.
Este repositório (`personalwebsite`) é a **única fonte da verdade**. O antigo repo `cv`
(que servia `bernardorocha.me`) foi aposentado. **Pendente:** o `.me` ainda responde 200
servindo o site antigo; o 301 para `bernardorocha.com` falta ser configurado na Netlify.

**Stack:** Vite 5 · React 18 · TypeScript · Tailwind CSS · shadcn/ui · React Router · Netlify.

## Quem é o dono do site (fatos verificados: use estes, não invente outros)

- Cursa **Engenharia de Computação na UFCIMG**, 2024 a **jul/2029**, campus BH. O CEFET-MG virou
  UFCIMG em 25/09/2026: o site usa UFCIMG, e "antigo CEFET-MG" onde ajuda a reconhecer.
  Eventos e documentos que registraram CEFET-MG (ex.: o seminário) mantêm o nome registrado. O mês da
  colação importa: é o que decide elegibilidade em programa de estágio com janela de formatura.
- **Parou Ciência da Computação na PUC Minas** (2024 a 2026) e não concluiu. **Não é mais
  dupla graduação**, e isso já esteve escrito errado no site inteiro: não reintroduzir.
- **Fórmula CEFAST (SAE)**: Projetista Eletrônico (Altium Designer / PCB) de nov/2024 a
  mar/2026, e **Head de TI** de fev/2026 a out/2026. Atua tanto na eletrônica embarcada e
  telemetria quanto no lado de software/infra da equipe.
- **Datas sempre em mês/ano, nunca em notação de semestre.** O `2024.2` que existia aqui foi
  convertido para "ago/2024" quando o certo era nov/2024, e o erro foi para um currículo.
  Na dúvida sobre um mês, perguntar: não deduzir pelo calendário letivo.
- **Monitor de AEDS I na PUC Minas**, ago/2024 a nov/2024.
- **Monitor de AOC I e Laboratório de AOC I no CEFET-MG** (Monitoria DECOM 2026/2), set/2026 a
  dez/2026, híbrida, orientação da Prof.ª Poliana Corrêa. Fez o Datapath Vivo (repo `datapathMonitoria`,
  datapath-vivo.vercel.app) para a disciplina teórica. Publicada em `workExperience`.
- **Plano de Trabalho de Extensão (AEX PJ085-2026)** na Fórmula CEFAST: 600 h, 05/2026–12/2026.
- **Não tem estágio.** Não inventar um, nem "experiência freelance", nem preencher lacuna na
  timeline. Não está buscando estágio imediatamente; está construindo base para isso.
- Perfil-alvo (dez/2026): **software**, em backend, dados e infraestrutura. O dono decidiu pivotar
  a carreira para software: o hardware fica como histórico (Projetista, IC), nunca como vitrine
  no hero, no Sobre, nos títulos de SEO ou na imagem de compartilhamento.
- **Iniciação Científica desde set/2026**, orientação do Prof. Jeferson Figueiredo Chaves:
  verificação e refatoração de módulos Verilog HDL do núcleo do NES na plataforma MiSTer FPGA,
  com testbenches automatizados, Quartus e ferramentas Cadence. Aprovada e confirmada pelo dono
  em 06/09/2026, e já publicada em `workExperience`. Deixou de ser candidatura em aberto.
  É voluntária, mas o site não declara isso: decisão do dono, não escrever "voluntária" nem
  citar bolsa. O período fica em aberto ("desde set/2026"), sem data de fim, mesmo com o
  cronograma da proposta indo até ago/2027.

Projetos reais que devem aparecer (repos e contexto existem):
Plataforma de Sócios da Fórmula CEFAST · Datapath Vivo (monitoria de AOC I) · migração phpBB→NodeBB (Docker/VPS) · firmware de ESP32
que faz interface com a ECU MegaSquirt e com o datalogger MAQ, mais relay hospedado em VPS que
permite tuning remoto e deixa computadores autorizados acompanharem os dados do carro em tempo
real · datalogger MAQ, PDM com CAN, modem LTE Cat-M1 BG95-M3 · homelab Proxmox/ZFS (docs em
MkDocs) · CriptoEscape (ECC) · RustCraft (Rust) · site da Fórmula CEFAST (Next.js).

Dois pontos da telemetria que já foram escritos errado mais de uma vez:

- O acesso remoto é um **relay hospedado em VPS** (o serviço `tuner-relay`), com o tráfego
  dentro de um **túnel TLS feito por stunnel**. Não é VPN: a correção de agosto de 2026 trocou
  "relay mTLS" por "VPN" e errou para o outro lado. Confirmado pelo dono em 16/08/2026, com a
  captura do painel como evidência (`tuner-relay` e `stunnel4` rodando lado a lado).
- A participação dele no firmware do ESP32 é **contribuição, não autoria solo**
  ("contribuí com", nunca "fiz").

**Fora do site por decisão do dono:** apresentação de TLS 1.3 / handshake híbrido pós-quântico
e artigo de RSA-OAEP. Não reintroduzir.

## Regras de conteúdo, não negociáveis

1. **Nunca invente métricas.** Proibido: contadores de projetos, "anos de experiência",
   número de certificações, "∞ cafés", percentuais de proficiência, barras de skill.
   Se um número não pode ser verificado num repo ou documento, ele não entra.
2. **Nunca liste uma tecnologia sem projeto correspondente.** Se `X` está na lista de stack,
   deve existir um projeto no site que usa `X`. Ao adicionar uma skill, aponte qual projeto a prova.
3. **Sem slogan.** Frases como "transformando bits em impacto real", "building what matters",
   "clean code, robust systems, measurable impact", "apaixonado por tecnologia" são banidas.
   Toda frase da home deve conter um substantivo concreto: uma instituição, um sistema, um artefato.
4. **Texto em primeira pessoa, direto, sem superlativo.** Preferir "projetei a PCB do X" a
   "sou apaixonado por design de hardware".
5. **Estados incompletos são ditos, não escondidos.** "Reconexão automática ainda em aberto"
   é conteúdo melhor que silêncio.
6. **PT e EN sempre juntos.** Nenhum PR pode adicionar uma chave em um idioma só.
   O site é bilíngue completo: meio-traduzido é pior que monolíngue.
7. **Sem dado pessoal sensível no bundle.** Sem telefone, sem endereço e sem e-mail (decisão do
   dono, dez/2026). O contato é pelo LinkedIn; GitHub e LinkedIn são os únicos canais públicos.
8. **Nenhuma chave de API com prefixo `VITE_`.** Tudo com `VITE_` vai para o JavaScript público.
   Chamada autenticada → Netlify Function em `netlify/functions/`.
9. **Sem travessão (`—`).** Não usar em texto do site, em comentário de código, em README
   nem em mensagem de commit. Use dois-pontos quando o que vem depois explica, ponto quando
   é frase independente, vírgula quando é aposto, parênteses quando é lateral. Vale também
   para as respostas do assistente no chat. Preferência do dono, não estilo.

## Regras de código

- Todo conteúdo textual vive em `src/content/` (dados) e `src/i18n/locales/{pt,en}.ts` (strings).
  **Nunca** escreva texto visível direto num componente `.tsx`.
- `src/content/*` é validado por schema **Zod**: o build falha se um campo obrigatório faltar.
- i18n é **tipado**. Não reintroduzir o padrão de chave plana em string (`t('nav.about')`) do
  repo `cv` antigo; ele falha silenciosamente.
- **O idioma vem da URL.** PT na raiz, EN em `/en` (`/en`, `/en/resume`), cada um com HTML
  pré-renderizado. Link interno usa `localePath("/rota")` de `useTranslation()`, nunca caminho
  fixo. Rota nova entra em `routes.tsx`, `SSG_ROUTES` e `includedRoutes` nos dois idiomas.
  A escolha automática pelo browser é redirect da Netlify (`netlify.toml`), com o cookie
  `nf_lang` guardando a escolha explícita.
- Um único `src/lib/utils.ts`. Não recriar `src/libs/`.
- Componentes de `src/components/ui/` são shadcn: não editar à mão; regenerar quando preciso.
- Toda animação respeita `prefers-reduced-motion`.
- Toda imagem tem `alt`, `width`, `height` e `loading="lazy"` (exceto a do hero).

## Sistema visual: a escala é fechada

Tokens e justificativas ficam em `src/index.css`. Regras que não se reabrem sem motivo:

1. **Seis tamanhos de texto, três pesos.** `text-xs · sm · base · lead · title · display`.
   `text-xl` e `text-3xl`..`9xl` não são gerados de propósito. Se algo "não cabe",
   o problema é de hierarquia, não de tamanho. (`lg` e `2xl` existem só como apelido
   para código shadcn gerado, não use em componente de aplicação.)
2. **Duas famílias.** Archivo para texto, JetBrains Mono só para dado e rótulo
   (período, tecnologia, numeração de seção). Mono nunca em prosa.
3. **Fontes auto-hospedadas** em `public/fonts`, variáveis, subset latin + latin-ext.
   Não reintroduzir `@import` de Google Fonts: bloqueia o render e abre conexão com
   terceiro. Trocou a fonte, troca o nome do arquivo (o cache é `immutable`).
4. **Ritmo de seção com critério.** `py-section` abre bloco novo; `py-section-tight`
   continua o anterior. Não voltar a `py-32` em tudo.
5. **Um efeito característico só**: `CircuitTraces.tsx`. Não somar orbs, noise, grid,
   glow nem gradiente em texto. Gradiente em texto é proibido.
6. **Revelação por seção**, um `<Reveal>` por seção. Não embrulhar card a card.
   Conteúdo é visível por padrão: nunca dependa da transição para ele existir.
7. **Todo movimento morre sob `prefers-reduced-motion`**: há um bloco global no fim
   de `src/index.css`. Animação nova não precisa de guarda própria, mas confira.
8. **Foco**: um `:focus-visible` global. Não usar `focus-visible:ring` do Tailwind
   (o `ring-offset` é branco e abre halo sobre o fundo escuro).
9. **Contraste**: texto ≥4.5:1 em qualquer superfície; `--border-strong` (3:1) para
   limite que precisa ser identificável como controle, `--border` só para estrutura.
10. **`src/components/ui/` tem um arquivo** (`button.tsx`). Os outros 48 foram
    removidos: não entravam no JS, mas o Tailwind escaneia tudo e gerava CSS para
    eles. Precisou de um componente shadcn? Regenere pelo CLI, não copie de volta.

## Comandos

```bash
npm install
npm run dev        # dev server
npm run build      # build de produção
npm run preview    # preview do build
npm run lint       # eslint
```

## Antes de abrir PR

- [ ] `npm run verify` passa (lint + `tsc -b` + paridade PT/EN + build pré-renderizado).
      O typecheck não é opcional: `vite build` não checa tipo nenhum, e foi assim que
      `t.contact.locationLabel` chegou ao ar renderizando vazio.
- [ ] Chaves de i18n existem em PT **e** EN.
- [ ] Nenhum número novo sem fonte verificável.
- [ ] Nenhum texto visível hardcoded em componente.
- [ ] Lighthouse mobile ≥ 95 em Performance, A11y, Best Practices, SEO.

## O que NÃO fazer

- Não reintroduzir `lovable-tagger` nem o nome de pacote `vite_react_shadcn_ts`.
- Não adicionar uma seção nova sem cortar outra: a home tem orçamento fixo de atenção.
- Não usar `localStorage`/`sessionStorage` como única fonte de estado de idioma sem fallback
  para a preferência do navegador.
- Não commitar `.env`.
