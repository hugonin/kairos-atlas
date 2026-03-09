import { Link, useNavigate } from "react-router-dom";
import { Calendar, MapPin, Bookmark, BookmarkCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Database } from "@/integrations/supabase/types";
import { useSaved } from "@/lib/saved-context";
import { useAuth } from "@/lib/auth-context";
import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { SharePopover } from "@/components/SharePopover";

type Opportunity = Database["public"]["Tables"]["opportunities"]["Row"];

function daysUntil(deadline: string | null) {
  if (!deadline) return null;
  const diff = new Date(deadline).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function fundingColor(type: string) {
  switch (type) {
    case "Fully Funded": return "bg-success/10 text-success border-success/20";
    case "Partially Funded": return "bg-warning/10 text-warning border-warning/20";
    case "Paid": return "bg-info/10 text-info border-info/20";
    default: return "bg-muted text-muted-foreground";
  }
}

export function OpportunityCard({ opportunity, index = 0 }: { opportunity: Opportunity; index?: number }) {
  const { toggleSave, isSaved } = useSaved();
  const { user } = useAuth();
  const { t, localPath } = useI18n();
  const navigate = useNavigate();
  const saved = isSaved(opportunity.id);
  const days = daysUntil(opportunity.deadline);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      navigate(localPath("/auth"));
      return;
    }
    toggleSave(opportunity.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
    >
      <div className="card-elevated group relative rounded-xl border bg-card p-5">
        <div className="absolute right-4 top-4 flex gap-1">
          <button
            onClick={(e) => {
              e.preventDefault();
              const url = `${window.location.origin}${localPath(`/opportunities/${opportunity.id}`)}`;
              navigator.clipboard.writeText(url);
              toast.success(t("linkCopied"));
            }}
            className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
            aria-label="Share"
          >
            <Share2 className="h-5 w-5" />
          </button>
          <button
            onClick={handleSave}
            className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
            aria-label={saved ? "Unsave" : "Save"}
          >
            {saved ? <BookmarkCheck className="h-5 w-5 text-primary" /> : <Bookmark className="h-5 w-5" />}
          </button>
        </div>

        <Link to={localPath(`/opportunities/${opportunity.id}`)} className="block">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {opportunity.opportunity_types.slice(0, 3).map((t) => (
              <Badge key={t} variant="secondary" className="text-xs font-medium">{t}</Badge>
            ))}
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${fundingColor(opportunity.funding_type)}`}>
              {opportunity.funding_type}
            </span>
          </div>

          <h3 className="mb-1 font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {opportunity.title}
          </h3>
          <p className="mb-3 text-sm text-muted-foreground">{opportunity.organization}</p>
          <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{opportunity.description}</p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />{opportunity.country}
            </span>
            {days !== null && (
              <span className={`flex items-center gap-1 ${days <= 14 ? "font-semibold text-destructive" : ""}`}>
                <Calendar className="h-3.5 w-3.5" />
                {days > 0 ? `${days} ${t("daysLeft")}` : t("expired")}
              </span>
            )}
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
