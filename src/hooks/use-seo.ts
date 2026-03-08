import { useEffect } from "react";
import { useI18n, type Lang } from "@/lib/i18n";
import { useLocation } from "react-router-dom";

const seoData: Record<Lang, Record<string, { title: string; description: string }>> = {
  en: {
    "/": {
      title: "Kairos Atlas — Global Educational Opportunities",
      description: "Discover scholarships, internships, competitions, fellowships and more. Your gateway to global educational opportunities in 50+ countries.",
    },
    "/opportunities": {
      title: "Explore Opportunities | Kairos Atlas",
      description: "Browse 1,200+ scholarships, internships, fellowships, and more. Filter by country, field of study, and eligibility.",
    },
    "/saved": {
      title: "Saved Opportunities | Kairos Atlas",
      description: "View and manage your saved educational opportunities on Kairos Atlas.",
    },
    "/matcher": {
      title: "Opportunity Matcher | Kairos Atlas",
      description: "Get AI-powered personalized opportunity recommendations based on your profile and goals.",
    },
    "/auth": {
      title: "Sign In | Kairos Atlas",
      description: "Sign in or create an account to save opportunities and get personalized recommendations.",
    },
  },
  fr: {
    "/": {
      title: "Kairos Atlas — Opportunités Éducatives Mondiales",
      description: "Découvrez des bourses, stages, compétitions, fellowships et plus encore. Votre passerelle vers des opportunités éducatives mondiales dans plus de 50 pays.",
    },
    "/opportunities": {
      title: "Explorer les Opportunités | Kairos Atlas",
      description: "Parcourez plus de 1 200 bourses, stages, fellowships et plus. Filtrez par pays, domaine d'études et éligibilité.",
    },
    "/saved": {
      title: "Opportunités Sauvegardées | Kairos Atlas",
      description: "Consultez et gérez vos opportunités éducatives sauvegardées sur Kairos Atlas.",
    },
    "/matcher": {
      title: "Matcher d'Opportunités | Kairos Atlas",
      description: "Obtenez des recommandations personnalisées d'opportunités grâce à l'IA, basées sur votre profil et vos objectifs.",
    },
    "/auth": {
      title: "Connexion | Kairos Atlas",
      description: "Connectez-vous ou créez un compte pour sauvegarder des opportunités et recevoir des recommandations personnalisées.",
    },
  },
};

export function useSEO() {
  const { lang } = useI18n();
  const location = useLocation();

  useEffect(() => {
    // Extract the path without language prefix
    const path = location.pathname.replace(/^\/(en|fr)/, "") || "/";
    // Match base path (ignore dynamic segments like opportunity IDs)
    const basePath = path.startsWith("/opportunities/") ? "/opportunities" : path;

    const data = seoData[lang]?.[basePath] ?? seoData[lang]["/"];

    // Update document title
    document.title = data.title;

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", data.description);

    // Update html lang attribute
    document.documentElement.lang = lang;

    // Update OG tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", data.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", data.description);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", lang === "fr" ? "fr_FR" : "en_US");

    // Update canonical
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", `https://kairosatlas.com/${lang}${basePath === "/" ? "" : basePath}`);
    }
  }, [lang, location.pathname]);
}
