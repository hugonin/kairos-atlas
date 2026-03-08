import { useSaved } from "@/lib/saved-context";
import { useAuth } from "@/lib/auth-context";
import { useI18n } from "@/lib/i18n";
import { OpportunityCard } from "@/components/OpportunityCard";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bookmark, ArrowRight, Loader2, LogIn } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export default function SavedOpportunities() {
  const { savedIds, loading: savedLoading } = useSaved();
  const { user } = useAuth();
  const { t, localPath } = useI18n();

  const { data: opportunities = [], isLoading } = useQuery({
    queryKey: ["opportunities", "saved", Array.from(savedIds)],
    queryFn: async () => {
      if (savedIds.size === 0) return [];
      const { data } = await supabase.from("opportunities").select("*").in("id", Array.from(savedIds));
      return data ?? [];
    },
    enabled: !!user && !savedLoading,
  });

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Bookmark className="mx-auto mb-4 h-12 w-12 text-muted-foreground/30" />
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">{t("signInToSave")}</h2>
          <p className="mb-6 text-sm text-muted-foreground">{t("signInToSaveDesc")}</p>
          <Link to={localPath("/auth")}>
            <Button className="gap-2"><LogIn className="h-4 w-4" /> {t("signIn")}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const loading = isLoading || savedLoading;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Bookmark className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">{t("savedOpportunities")}</h1>
            <p className="text-sm text-muted-foreground">{opportunities.length} {t("savedCount")}</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
        ) : opportunities.length === 0 ? (
          <div className="rounded-xl border bg-card p-16 text-center">
            <Bookmark className="mx-auto mb-4 h-12 w-12 text-muted-foreground/30" />
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">{t("noSavedYet")}</h2>
            <p className="mb-6 text-sm text-muted-foreground">{t("noSavedDesc")}</p>
            <Link to={localPath("/opportunities")}>
              <Button className="gap-2">{t("exploreOpportunities")} <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((opp, i) => (
              <OpportunityCard key={opp.id} opportunity={opp} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
