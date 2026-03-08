import { useSaved } from "@/lib/saved-context";
import { mockOpportunities } from "@/lib/data";
import { OpportunityCard } from "@/components/OpportunityCard";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bookmark, ArrowRight } from "lucide-react";

export default function SavedOpportunities() {
  const { savedIds } = useSaved();
  const saved = mockOpportunities.filter((o) => savedIds.has(o.id));

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Bookmark className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Saved Opportunities</h1>
            <p className="text-sm text-muted-foreground">{saved.length} saved</p>
          </div>
        </div>

        {saved.length === 0 ? (
          <div className="rounded-xl border bg-card p-16 text-center">
            <Bookmark className="mx-auto mb-4 h-12 w-12 text-muted-foreground/30" />
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">No saved opportunities yet</h2>
            <p className="mb-6 text-sm text-muted-foreground">Explore opportunities and save the ones you're interested in.</p>
            <Link to="/opportunities">
              <Button className="gap-2">
                Explore Opportunities <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((opp, i) => (
              <OpportunityCard key={opp.id} opportunity={opp} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
