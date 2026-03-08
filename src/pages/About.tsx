import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/use-seo";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export default function About() {
  const { t } = useI18n();

  useSEO();

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-10"
        >
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              {t("aboutTitle")}
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">{t("aboutSubtitle")}</p>
          </div>

          <div className="rounded-xl border bg-card p-6 md:p-8 space-y-6">
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-foreground">{t("aboutKairosTitle")}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground italic">{t("aboutKairosText")}</p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-foreground">{t("aboutMissionTitle")}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{t("aboutMissionText")}</p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-foreground">{t("aboutEcosystemTitle")}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{t("aboutEcosystemText")}</p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-foreground">{t("aboutVisionTitle")}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{t("aboutVisionText")}</p>
            </section>
          </div>

          <div className="text-center">
            <a href="mailto:contact.thebonakiproject@gmail.com">
              <Button size="lg" className="gap-2">
                <Mail className="h-5 w-5" /> {t("contactUs")}
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
