import type { TranslationKeys } from "./pt";

export const en: TranslationKeys = {
    // Navigation
    nav: {
        about: "About",
        experience: "Experience",
        skills: "Skills",
        projects: "Projects",
        contact: "Contact",
        language: "Language",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        menu: "Menu",
        resumeSite: "Resume",
        home: "Home",
        skipToContent: "Skip to content",
    },

    // Hero Section
    hero: {
        role: "Computer Engineering at UFCIMG",
        summary:
            "I work on backend, data and infrastructure. My most complete project is the Formula CEFAST membership platform, in production since February 2026.",
        viewProjects: "View projects",
        contactMe: "Contact",
        photoAlt: "Photo of {name}",
    },

    // About Section
    about: {
        title: "About",
        // Mirror of pt.ts: this section states how I work and proves it with
        // one artifact. It must not restate the timeline: Experience and
        // Projects already do, with dates.
        paragraphs: {
            p1: "I started out drawing boards in Altium and moved to software. What interests me now is the whole path of a system: the data model, the service that exposes it, the container it runs in and the deployment.",
            // TODO(bernardo): rule 5, one sentence about something still
            // unresolved does more here than any adjective. Keep in sync with pt.ts.
            p2: "Hardware left me one habit: test before trusting. On the membership platform, paying a real Pix in production exposed a bug the tests missed: the screen confirmed the payment while the member stayed pending. I stopped new features, audited the code and put payments under automated tests.",
            // TODO(bernardo): the human line. Empty means it is not rendered.
            p3: "",
        },
    },

    // Experience Section
    experience: {
        title: "Experience",
        educationTitle: "Education",
        since: "since",
    },

    // Skills Section
    skills: {
        title: "Technologies",
        categories: {
            languages: "Languages",
            backend: "Backend & APIs",
            embedded: "Embedded & Hardware",
            devops: "DevOps & Infra",
            frontend: "Frontend & Web",
        },
    },

    // Projects Section
    projects: {
        title: "Projects",
        otherProjects: "Other Projects",
        details: "Details",
        showMore: "Show the other {n} projects",
        githubLabel: "{name} on GitHub",
        liveLabel: "Open {name}",
    },


    // Contact Section
    contact: {
        title: "Contact",
        description:
            "Open to conversations about backend, data, infrastructure and cryptography, and to internship and research opportunities. Email is the most direct way to reach me.",
        emailLabel: "Email",
        githubLabel: "GitHub",
        linkedinLabel: "LinkedIn",
        locationLabel: "Location",
        location: "Belo Horizonte, MG, Brazil",
        sendMessage: "Send an email",
    },

    // Footer
    footer: {
        builtWith: "Built with React, TypeScript and Tailwind CSS.",
    },

    // Per-route SEO
    seo: {
        home: {
            title: "Bernardo Rocha | Data, backend and infrastructure",
            description:
                "Computer Engineering student at UFCIMG, formerly CEFET-MG. Backend, data and infrastructure, from the membership platform to the servers of the Formula CEFAST team.",
        },
        resume: {
            title: "Resume | Bernardo Rocha",
            description:
                "Education, experience, research and projects of Bernardo Vieira Rocha, Computer Engineering at UFCIMG.",
        },
        notFound: {
            title: "Page not found | Bernardo Rocha",
            description: "This page does not exist.",
        },
    },

    // 404
    notFound: {
        title: "Page not found",
        description: "The address you opened does not exist or has moved.",
        backHome: "Back to home",
    },

    // Resume Page
    resume: {
        downloadPdf: "Save as PDF",
        backHome: "Back",
        role: "Computer Engineering (UFCIMG)",
        summary:
            "I study Computer Engineering at UFCIMG, formerly CEFET-MG, and work on backend, data and infrastructure. On the Formula CEFAST SAE team I created and led the IT area, owning the stack, the infrastructure and the people in it, after starting as an electronic designer in Altium Designer. I also do undergraduate research in hardware verification, writing automated testbenches for the Verilog HDL modules of the NES core on the MiSTer FPGA platform.",
        sections: {
            experience: "Experience",
            education: "Education",
            research: "Presented Work",
            skills: "Technical Skills",
            projects: "Projects",
            certifications: "Certifications",
        },
        skillCategories: {
            languages: "Languages",
            backend: "Backend & APIs",
            embedded: "Embedded & Hardware",
            devops: "DevOps & Infra",
            frontend: "Frontend & Web",
        },
        advisors: "Advisors",
        updatedIn: "Updated in",
    },
} as const;
