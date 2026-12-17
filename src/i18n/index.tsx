import { createContext, useContext, useEffect, ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { pt, TranslationKeys } from "./locales/pt";
import { en } from "./locales/en";

export type Language = "pt" | "en";

type LanguageContextType = {
    language: Language;
    t: TranslationKeys;
    /** Caminho da rota no idioma atual: localePath("/resume") vira "/en/resume" em inglês. */
    localePath: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, TranslationKeys> = {
    pt,
    en,
};

/** Prefixo de URL de cada idioma. PT é o idioma da raiz; EN vive em /en. */
const PREFIX: Record<Language, string> = { pt: "", en: "/en" };

/** Idioma de um caminho de URL. A URL é a única fonte da verdade do idioma. */
export function languageFromPath(pathname: string): Language {
    return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";
}

/** Tira o prefixo de idioma: "/en/resume" vira "/resume", "/en" vira "/". */
export function stripLocale(pathname: string): string {
    if (languageFromPath(pathname) === "pt") return pathname || "/";
    const rest = pathname.slice(PREFIX.en.length);
    return rest === "" ? "/" : rest;
}

/** Caminho de uma rota (sem prefixo) num idioma: ("/", "en") vira "/en". */
export function pathFor(path: string, language: Language): string {
    const prefix = PREFIX[language];
    if (!prefix) return path;
    return path === "/" ? prefix : `${prefix}${path}`;
}

/**
 * Grava a escolha explícita de idioma no cookie que a Netlify lê antes do
 * Accept-Language (ver as regras de idioma em netlify.toml). Sem isso, quem
 * tem o browser em inglês e clica em PT seria mandado de volta para /en na
 * próxima visita à raiz.
 */
export function rememberLanguage(language: Language) {
    try {
        document.cookie = `nf_lang=${language}; path=/; max-age=31536000; samesite=lax`;
    } catch {
        // Sem cookie o site continua funcionando; só não lembra a escolha.
    }
}

/**
 * O idioma vem da URL, não de localStorage nem de navigator.language.
 * Assim o HTML pré-renderizado de /en já sai em inglês (para crawlers e
 * para quem ainda não carregou o JS), e o primeiro render do cliente bate
 * com o do servidor, sem erro de hidratação.
 *
 * A escolha automática pelo idioma do browser acontece na borda, por
 * redirect da Netlify (netlify.toml), antes de qualquer HTML ser servido.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
    const { pathname } = useLocation();
    const language = languageFromPath(pathname);

    useEffect(() => {
        document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    }, [language]);

    const value: LanguageContextType = {
        language,
        t: translations[language],
        localePath: (path) => pathFor(path, language),
    };

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useTranslation() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useTranslation must be used within a LanguageProvider");
    }
    return context;
}
