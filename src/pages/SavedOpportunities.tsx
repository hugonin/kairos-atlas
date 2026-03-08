import { useSaved } from "@/lib/saved-context";
import { useAuth } from "@/lib/auth-context";
import { OpportunityCard } from "@/components/OpportunityCard";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bookmark, ArrowRight, Loader2, LogIn } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export default function SavedOpportunities() {
  const { savedIds, loading: savedLoading } = useSaved();
  const { user } = useAuth();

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
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Sign in to save opportunities</h2>
          <p className="mb-6 text-sm text-muted-foreground">Create an account to save and track your favorite opportunities.</p>
          <Link to="/auth">
            <Button className="gap-2"><LogIn className="h-4 w-4" /> Sign In</Button>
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
            <h1 className="font-display text-2xl font-bold text-foreground">Saved Opportunities</h1>
            <p className="text-sm text-muted-foreground">{opportunities.length} saved</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
        ) : opportunities.length === 0 ? (
          <div className="rounded-xl border bg-card p-16 text-center">
            <Bookmark className="mx-auto mb-4 h-12 w-12 text-muted-foreground/30" />
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">No saved opportunities yet</h2>
            <p className="mb-6 text-sm text-muted-foreground">Explore opportunities and save the ones you're interested in.</p>
            <Link to="/opportunities">
              <Button className="gap-2">Explore Opportunities <ArrowRight className="h-4 w-4" /></Button>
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
