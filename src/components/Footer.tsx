import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t, localPath } = useI18n();

  return (
    <footer className="border-t bg-card/50 py-12">
      <div className="container">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
              <span className="text-sm font-bold text-primary-foreground">K</span>
            </div>
            <span className="font-display text-lg font-bold">Kairos Atlas</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to={localPath("/opportunities")} className="hover:text-foreground transition-colors">{t("explore")}</Link>
            <Link to={localPath("/matcher")} className="hover:text-foreground transition-colors">{t("matcher")}</Link>
            <Link to={localPath("/saved")} className="hover:text-foreground transition-colors">{t("saved")}</Link>
            <Link to={localPath("/about")} className="hover:text-foreground transition-colors">{t("about")}</Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Kairos Atlas. {t("footerTagline")}
          </p>
        </div>
      </div>
    </footer>
  );
}
