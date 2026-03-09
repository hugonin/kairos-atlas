import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useSEO } from "@/hooks/use-seo";

export type Lang = "en" | "fr";

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
];

const translations = {
  en: {
    // Navbar
    explore: "Explore",
    saved: "Saved",
    matcher: "Matcher",
    signIn: "Sign In",
    signOut: "Sign Out",

    // Hero
    heroTitle: "Connecting You to the Right",
    heroTitleHighlight: "Educational Opportunities",
    heroSubtitle: "Scholarships, internships, competitions, fellowships and more — all in one place. Your gateway to global opportunities.",
    searchPlaceholder: "Search by keyword...",
    allTypes: "All Types",
    allCountries: "All Countries",
    allProfiles: "All Profiles",
    students: "Students",
    graduates: "Graduates",
    professionals: "Professionals",
    findOpportunities: "Find Opportunities",

    // Stats
    countries: "Countries",
    opportunities: "Opportunities",

    // Sections
    browseByCategory: "Browse by Category",
    findPerfect: "Find the perfect opportunity for you",
    viewAll: "View all",
    featuredOpportunities: "⭐ Featured Opportunities",
    featuredDesc: "Hand-picked opportunities you shouldn't miss",
    latestOpportunities: "🕐 Latest Opportunities",
    latestDesc: "Fresh opportunities added recently",
    seeAll: "See all",

    // OpportunityCard
    daysLeft: "days left",
    expired: "Expired",

    // OpportunityDetail
    backToOpportunities: "Back to opportunities",
    applyNow: "Apply Now",
    save: "Save",
    share: "Share",
    linkCopied: "Link copied!",
    description: "Description",
    benefits: "Benefits",
    requirements: "Requirements",
    howToApply: "How to Apply",
    details: "Details",
    country: "Country",
    location: "Location",
    eligibility: "Eligibility",
    fieldOfStudy: "Field of Study",
    funding: "Funding",
    deadline: "Deadline",
    opportunityNotFound: "Opportunity not found",
    relatedOpportunities: "Related Opportunities",

    // Saved
    savedOpportunities: "Saved Opportunities",
    savedCount: "saved",
    signInToSave: "Sign in to save opportunities",
    signInToSaveDesc: "Create an account to save and track your favorite opportunities.",
    noSavedYet: "No saved opportunities yet",
    noSavedDesc: "Explore opportunities and save the ones you're interested in.",
    exploreOpportunities: "Explore Opportunities",

    // Matcher
    comingSoon: "Coming Soon",
    opportunityMatcher: "Opportunity Matcher",
    matcherDesc: "Our AI-powered bot will analyze your profile — education, interests, and goals — to recommend the best-fit opportunities from around the world. No more scrolling through hundreds of listings.",
    personalizedMatches: "Personalized Matches",
    personalizedMatchesDesc: "Tailored to your profile and goals",
    smartRanking: "Smart Ranking",
    smartRankingDesc: "Best-fit opportunities shown first",
    aiPowered: "AI-Powered",
    aiPoweredDesc: "Learns from your preferences",
    loginRequired: "Login Required",
    loginRequiredDesc: "Available to registered users",
    signedInMatcher: "You're signed in! We'll notify you as soon as the Opportunity Matcher is ready. In the meantime, explore and save opportunities.",

    // Auth
    welcomeBack: "Welcome back",
    createAccount: "Create your account",
    signInAccess: "Sign in to access your saved opportunities",
    startDiscovering: "Start discovering global opportunities",
    name: "Name",
    yourName: "Your name",
    email: "Email",
    password: "Password",
    createAccountBtn: "Create Account",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    signUp: "Sign up",
    checkEmail: "Check your email",
    confirmationSent: "We've sent a confirmation link to",
    clickToActivate: "Click the link to activate your account.",
    backToLogin: "Back to login",
    continueWithGoogle: "Continue with Google",
    orContinueWith: "or continue with email",

    // Footer
    footerTagline: "Connecting you to the right educational opportunities.",

    // Filters
    filterBy: "Filter by",
    reset: "Reset",
    type: "Type",

    // 404
    pageNotFound: "Oops! Page not found",
    returnHome: "Return to Home",

    // Explore page
    exploreTitle: "Explore Opportunities",
    searchOpportunities: "Search opportunities...",
    filters: "Filters",
    sortNewest: "Newest",
    sortDeadline: "Deadline",
    sortPopular: "Popular",
    noResults: "No opportunities found",
    tryAdjusting: "Try adjusting your search or filters.",
    clearFilters: "Clear filters",

    // About
    about: "About",
    aboutTitle: "About Kairos Atlas",
    aboutSubtitle: "An initiative part of the Bońaki Nation ecosystem",
    aboutKairosTitle: "What is Kairos?",
    aboutKairosText: "In ancient Greek, \"Kairos\" (καιρός) refers to the opportune or decisive moment — the right, critical, or perfect time to act. Unlike \"Chronos,\" which measures sequential time, Kairos represents a fleeting window of opportunity that must be seized. Kairos Atlas embodies this philosophy: helping you discover and seize the right opportunities at the right time.",
    aboutMissionTitle: "Our Mission",
    aboutMissionText: "Kairos Atlas was created to bridge the gap between talented individuals and the educational opportunities they deserve. We aggregate scholarships, internships, fellowships, competitions, and more from around the world — making them accessible, searchable, and easy to track.",
    aboutEcosystemTitle: "Part of the Bońaki Nation Ecosystem",
    aboutEcosystemText: "Kairos Atlas is a proud initiative within the Bońaki Nation ecosystem — a community-driven movement dedicated to empowering individuals through education, innovation, and collaboration. The Bońaki Nation believes in creating tools and platforms that unlock potential and break down barriers to opportunity.",
    aboutVisionTitle: "Our Vision",
    aboutVisionText: "We envision a world where geography, background, or resources never limit access to life-changing opportunities. By leveraging technology and community, we aim to become the most comprehensive and inclusive opportunity platform globally.",
    contactUs: "Contact Us",
    shareVia: "Share via",
    copyLink: "Copy link",
  },
  fr: {
    // Navbar
    explore: "Explorer",
    saved: "Sauvegardés",
    matcher: "Matcher",
    signIn: "Se Connecter",
    signOut: "Se Déconnecter",

    // Hero
    heroTitle: "Vous connecter aux bonnes",
    heroTitleHighlight: "Opportunités Éducatives",
    heroSubtitle: "Bourses, stages, compétitions, fellowships et plus — tout en un seul endroit. Votre passerelle vers des opportunités mondiales.",
    searchPlaceholder: "Rechercher par mot-clé...",
    allTypes: "Tous les types",
    allCountries: "Tous les pays",
    allProfiles: "Tous les profils",
    students: "Étudiants",
    graduates: "Diplômés",
    professionals: "Professionnels",
    findOpportunities: "Trouver des Opportunités",

    // Stats
    countries: "Pays",
    opportunities: "Opportunités",

    // Sections
    browseByCategory: "Parcourir par Catégorie",
    findPerfect: "Trouvez l'opportunité idéale pour vous",
    viewAll: "Voir tout",
    featuredOpportunities: "⭐ Opportunités en Vedette",
    featuredDesc: "Opportunités triées sur le volet à ne pas manquer",
    latestOpportunities: "🕐 Dernières Opportunités",
    latestDesc: "Opportunités fraîchement ajoutées",
    seeAll: "Voir tout",

    // OpportunityCard
    daysLeft: "jours restants",
    expired: "Expiré",

    // OpportunityDetail
    backToOpportunities: "Retour aux opportunités",
    applyNow: "Postuler Maintenant",
    save: "Sauvegarder",
    share: "Partager",
    linkCopied: "Lien copié !",
    description: "Description",
    benefits: "Avantages",
    requirements: "Exigences",
    howToApply: "Comment Postuler",
    details: "Détails",
    country: "Pays",
    location: "Lieu",
    eligibility: "Éligibilité",
    fieldOfStudy: "Domaine d'Études",
    funding: "Financement",
    deadline: "Date Limite",
    opportunityNotFound: "Opportunité introuvable",
    relatedOpportunities: "Opportunités Similaires",

    // Saved
    savedOpportunities: "Opportunités Sauvegardées",
    savedCount: "sauvegardées",
    signInToSave: "Connectez-vous pour sauvegarder",
    signInToSaveDesc: "Créez un compte pour sauvegarder et suivre vos opportunités préférées.",
    noSavedYet: "Aucune opportunité sauvegardée",
    noSavedDesc: "Explorez les opportunités et sauvegardez celles qui vous intéressent.",
    exploreOpportunities: "Explorer les Opportunités",

    // Matcher
    comingSoon: "Bientôt Disponible",
    opportunityMatcher: "Matcher d'Opportunités",
    matcherDesc: "Notre bot alimenté par l'IA analysera votre profil — formation, intérêts et objectifs — pour recommander les opportunités les plus adaptées du monde entier.",
    personalizedMatches: "Correspondances Personnalisées",
    personalizedMatchesDesc: "Adaptées à votre profil et vos objectifs",
    smartRanking: "Classement Intelligent",
    smartRankingDesc: "Les meilleures opportunités en premier",
    aiPowered: "Propulsé par l'IA",
    aiPoweredDesc: "Apprend de vos préférences",
    loginRequired: "Connexion Requise",
    loginRequiredDesc: "Disponible pour les utilisateurs inscrits",
    signedInMatcher: "Vous êtes connecté ! Nous vous notifierons dès que le Matcher sera prêt. En attendant, explorez et sauvegardez des opportunités.",

    // Auth
    welcomeBack: "Bon retour",
    createAccount: "Créez votre compte",
    signInAccess: "Connectez-vous pour accéder à vos opportunités sauvegardées",
    startDiscovering: "Commencez à découvrir des opportunités mondiales",
    name: "Nom",
    yourName: "Votre nom",
    email: "E-mail",
    password: "Mot de passe",
    createAccountBtn: "Créer un Compte",
    noAccount: "Pas encore de compte ?",
    haveAccount: "Déjà un compte ?",
    signUp: "S'inscrire",
    checkEmail: "Vérifiez votre e-mail",
    confirmationSent: "Nous avons envoyé un lien de confirmation à",
    clickToActivate: "Cliquez sur le lien pour activer votre compte.",
    backToLogin: "Retour à la connexion",
    continueWithGoogle: "Continuer avec Google",
    orContinueWith: "ou continuer par email",

    // Footer
    footerTagline: "Vous connecter aux bonnes opportunités éducatives.",

    // Filters
    filterBy: "Filtrer par",
    reset: "Réinitialiser",
    type: "Type",

    // 404
    pageNotFound: "Oups ! Page introuvable",
    returnHome: "Retour à l'Accueil",

    // Explore page
    exploreTitle: "Explorer les Opportunités",
    searchOpportunities: "Rechercher des opportunités...",
    filters: "Filtres",
    sortNewest: "Récentes",
    sortDeadline: "Date Limite",
    sortPopular: "Populaires",
    noResults: "Aucune opportunité trouvée",
    tryAdjusting: "Essayez de modifier votre recherche ou vos filtres.",
    clearFilters: "Effacer les filtres",

    // About
    about: "À propos",
    aboutTitle: "À propos de Kairos Atlas",
    aboutSubtitle: "Une initiative de l'écosystème Bońaki Nation",
    aboutKairosTitle: "Qu'est-ce que Kairos ?",
    aboutKairosText: "En grec ancien, « Kairos » (καιρός) désigne le moment opportun ou décisif — l'instant parfait pour agir. Contrairement à « Chronos », qui mesure le temps séquentiel, Kairos représente une fenêtre d'opportunité éphémère qu'il faut saisir. Kairos Atlas incarne cette philosophie : vous aider à découvrir et saisir les bonnes opportunités au bon moment.",
    aboutMissionTitle: "Notre Mission",
    aboutMissionText: "Kairos Atlas a été créé pour combler le fossé entre les individus talentueux et les opportunités éducatives qu'ils méritent. Nous agrégeons bourses, stages, fellowships, compétitions et plus encore du monde entier — les rendant accessibles, consultables et faciles à suivre.",
    aboutEcosystemTitle: "Partie de l'Écosystème Bońaki Nation",
    aboutEcosystemText: "Kairos Atlas est une initiative fière au sein de l'écosystème Bońaki Nation — un mouvement communautaire dédié à l'autonomisation des individus par l'éducation, l'innovation et la collaboration. La Bońaki Nation croit en la création d'outils et de plateformes qui libèrent le potentiel et suppriment les barrières à l'opportunité.",
    aboutVisionTitle: "Notre Vision",
    aboutVisionText: "Nous envisageons un monde où la géographie, l'origine ou les ressources ne limitent jamais l'accès aux opportunités qui changent la vie. En exploitant la technologie et la communauté, nous visons à devenir la plateforme d'opportunités la plus complète et inclusive au monde.",
    contactUs: "Nous Contacter",
    shareVia: "Partager via",
    copyLink: "Copier le lien",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

interface I18nContextType {
  lang: Lang;
  t: (key: TranslationKey) => string;
  localPath: (path: string) => string;
  switchLang: (newLang: Lang) => void;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const { lang: paramLang } = useParams<{ lang: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const lang: Lang = paramLang === "fr" ? "fr" : "en";

  const t = (key: TranslationKey): string => {
    return translations[lang][key] ?? translations.en[key] ?? key;
  };

  const localPath = (path: string): string => {
    // Ensure path starts with /
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `/${lang}${cleanPath}`;
  };

  const switchLang = (newLang: Lang) => {
    const currentPath = location.pathname;
    // Replace /en/ or /fr/ prefix with new lang
    const withoutLang = currentPath.replace(/^\/(en|fr)/, "");
    const newPath = `/${newLang}${withoutLang || "/"}`;
    navigate(newPath + location.search, { replace: true });
  };

  return (
    <I18nContext.Provider value={{ lang, t, localPath, switchLang }}>
      <SEOUpdater />
      {children}
    </I18nContext.Provider>
  );
}

function SEOUpdater() {
  useSEO();
  return null;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
