import { useParams, Link, useNavigate } from "react-router-dom";
import { useSaved } from "@/lib/saved-context";
import { useAuth } from "@/lib/auth-context";
import { useI18n } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Bookmark, BookmarkCheck, Calendar, ExternalLink, MapPin,
  CheckCircle2, ClipboardList, Gift, AlertCircle, Loader2
} from "lucide-react";
import { SharePopover } from "@/components/SharePopover";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { OpportunityCard } from "@/components/OpportunityCard";

export default function OpportunityDetail() {
  const { id } = useParams();
  const { toggleSave, isSaved } = useSaved();
  const { user } = useAuth();
  const { t, localPath } = useI18n();
  const navigate = useNavigate();

  const { data: opp, isLoading } = useQuery({
    queryKey: ["opportunity", id],
    queryFn: async () => {
      const { data } = await supabase.from("opportunities").select("*").eq("id", id!).single();
      return data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return <div className="flex min-h-[60vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  if (!opp) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2 font-display text-xl font-bold">{t("opportunityNotFound")}</h2>
          <Link to={localPath("/opportunities")}><Button variant="outline">{t("backToOpportunities")}</Button></Link>
        </div>
      </div>
    );
  }

  const saved = isSaved(opp.id);
  const days = opp.deadline ? Math.ceil((new Date(opp.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : null;

  const handleSave = () => {
    if (!user) { navigate(localPath("/auth")); return; }
    toggleSave(opp.id);
  };

  return (
    <div className="min-h-screen bg-background py-6">
      <div className="container max-w-4xl">
        <Link to={localPath("/opportunities")} className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" /> {t("backToOpportunities")}
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="rounded-xl border bg-card p-6 md:p-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {opp.opportunity_types.map((tp) => (
                <Badge key={tp} variant="secondary">{tp}</Badge>
              ))}
              <Badge
                className={opp.funding_type === "Fully Funded" ? "bg-success/10 text-success border-success/20" : opp.funding_type === "Paid" ? "bg-info/10 text-info border-info/20" : "bg-warning/10 text-warning border-warning/20"}
                variant="outline"
              >
                {opp.funding_type}
              </Badge>
            </div>

            <h1 className="mb-2 font-display text-2xl font-bold text-foreground md:text-3xl">{opp.title}</h1>
            <p className="mb-4 text-lg text-muted-foreground">{opp.organization}</p>

            <div className="mb-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {opp.location}</span>
              {days !== null && (
                <span className={`flex items-center gap-1 ${days <= 14 ? "text-destructive font-semibold" : ""}`}>
                  <Calendar className="h-4 w-4" />
                  {days > 0 ? `${days} ${t("daysLeft")} — ${new Date(opp.deadline!).toLocaleDateString()}` : t("expired")}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={opp.application_url ?? "#"} target="_blank" rel="noopener noreferrer">
                <Button className="gap-2"><ExternalLink className="h-4 w-4" /> {t("applyNow")}</Button>
              </a>
              <Button variant="outline" className="gap-2" onClick={handleSave}>
                {saved ? <BookmarkCheck className="h-4 w-4 text-primary" /> : <Bookmark className="h-4 w-4" />}
                {saved ? t("saved") : t("save")}
              </Button>
              <SharePopover
                url={window.location.href}
                title={opp.title}
                triggerClassName="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 h-10 px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground"
              />
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-6">
              <Section icon={<ClipboardList className="h-5 w-5 text-primary" />} title={t("description")}>
                <p className="text-sm leading-relaxed text-muted-foreground">{opp.description}</p>
              </Section>

              {opp.benefits && opp.benefits.length > 0 && (
                <Section icon={<Gift className="h-5 w-5 text-success" />} title={t("benefits")}>
                  <ul className="space-y-2">
                    {opp.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {b}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {opp.requirements && opp.requirements.length > 0 && (
                <Section icon={<AlertCircle className="h-5 w-5 text-warning" />} title={t("requirements")}>
                  <ul className="space-y-2">
                    {opp.requirements.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" /> {r}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

            </div>

            <div className="space-y-4">
              <div className="rounded-xl border bg-card p-5">
                <h3 className="mb-3 font-display text-sm font-semibold text-foreground">{t("details")}</h3>
                <dl className="space-y-3 text-sm">
                  <Detail label={t("country")} value={opp.country} />
                  <Detail label={t("location")} value={opp.location ?? "—"} />
                  <Detail label={t("eligibility")} value={opp.eligibility.join(", ")} />
                  <Detail label={t("fieldOfStudy")} value={opp.field_of_study.join(", ")} />
                  <Detail label={t("funding")} value={opp.funding_type} />
                  {opp.deadline && <Detail label={t("deadline")} value={new Date(opp.deadline).toLocaleDateString()} />}
                </dl>
              </div>
            </div>
          </div>

          {/* Related Opportunities */}
          <RelatedOpportunities opp={opp} />
        </motion.div>
      </div>
    </div>
  );
}

function RelatedOpportunities({ opp }: { opp: any }) {
  const { t } = useI18n();

  const { data: related = [] } = useQuery({
    queryKey: ["related-opportunities", opp.id],
    queryFn: async () => {
      // Fetch candidates by country or funding type
      const { data: candidates } = await supabase
        .from("opportunities")
        .select("*")
        .neq("id", opp.id)
        .or(`country.eq.${opp.country},funding_type.eq.${opp.funding_type}`)
        .limit(20);

      if (!candidates || candidates.length === 0) return [];

      // Score by field_of_study overlap, then sort
      const oppFields = new Set(opp.field_of_study ?? []);
      const scored = candidates.map((c) => {
        const overlap = (c.field_of_study ?? []).filter((f: string) => oppFields.has(f)).length;
        return { ...c, _score: overlap };
      });
      scored.sort((a, b) => b._score - a._score);
      return scored.slice(0, 3);
    },
  });

  if (related.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="mb-4 font-display text-xl font-semibold text-foreground">{t("relatedOpportunities")}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((r, i) => (
          <OpportunityCard key={r.id} opportunity={r} index={i} />
        ))}
      </div>
    </div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="mb-3 flex items-center gap-2">{icon}<h3 className="font-display text-sm font-semibold text-foreground">{title}</h3></div>
      {children}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-xs text-muted-foreground">{label}</dt><dd className="font-medium text-foreground">{value}</dd></div>;
}
