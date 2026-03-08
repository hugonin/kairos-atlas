import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Bot, Sparkles, Target, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useI18n } from "@/lib/i18n";

export default function OpportunityMatcher() {
  const { user } = useAuth();
  const { t, localPath } = useI18n();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg text-center"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl gradient-primary">
          <Bot className="h-10 w-10 text-primary-foreground" />
        </div>

        <Badge variant="secondary" className="mb-4">
          <Sparkles className="mr-1 h-3 w-3" /> {t("comingSoon")}
        </Badge>

        <h1 className="mb-4 font-display text-3xl font-bold text-foreground">
          {t("opportunityMatcher")}
        </h1>
        <p className="mb-8 text-muted-foreground leading-relaxed">
          {t("matcherDesc")}
        </p>

        <div className="mb-8 grid gap-4 text-left sm:grid-cols-2">
          {[
            { icon: Target, title: t("personalizedMatches"), desc: t("personalizedMatchesDesc") },
            { icon: Sparkles, title: t("smartRanking"), desc: t("smartRankingDesc") },
            { icon: Bot, title: t("aiPowered"), desc: t("aiPoweredDesc") },
            { icon: Lock, title: t("loginRequired"), desc: t("loginRequiredDesc") },
          ].map((f) => (
            <div key={f.title} className="rounded-lg border bg-card p-4">
              <f.icon className="mb-2 h-5 w-5 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
              <p className="text-xs text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>

        {user ? (
          <div className="rounded-xl border bg-accent/50 p-6">
            <p className="text-sm text-muted-foreground">
              {t("signedInMatcher")}
            </p>
            <Link to={localPath("/opportunities")}>
              <Button className="mt-4 gap-2">
                {t("exploreOpportunities")} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="rounded-xl border bg-accent/50 p-6">
            <p className="text-sm text-muted-foreground mb-4">
              {t("signInToSaveDesc")}
            </p>
            <Link to={localPath("/auth")}>
              <Button className="gap-2">
                {t("signIn")} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}
