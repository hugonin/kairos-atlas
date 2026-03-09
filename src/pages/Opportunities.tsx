import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OpportunityCard } from "@/components/OpportunityCard";
import { FilterPanel, emptyFilters, type Filters } from "@/components/FilterPanel";
import { Search, SlidersHorizontal, X, Loader2 } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/lib/i18n";

type SortOption = "newest" | "deadline" | "popular";

export default function Opportunities() {
  const [searchParams] = useSearchParams();
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const initialType = searchParams.get("type");
  const initialCountry = searchParams.get("country");
  const initialEligibility = searchParams.get("eligibility");
  const initialQ = searchParams.get("q");

  const [search, setSearch] = useState(initialQ ?? "");
  const [sort, setSort] = useState<SortOption>("newest");
  const [filters, setFilters] = useState<Filters>(() => {
    const f = { ...emptyFilters };
    if (initialType) f.types = [initialType as any];
    if (initialCountry) f.countries = [initialCountry];
    if (initialEligibility) f.eligibility = [initialEligibility as any];
    return f;
  });
  const [showFilters, setShowFilters] = useState(false);

  const { data: allOpportunities = [], isLoading } = useQuery({
    queryKey: ["opportunities"],
    queryFn: async () => {
      const { data } = await supabase.from("opportunities").select("*");
      return data ?? [];
    },
  });

  // Realtime subscription — invalidates query whenever a row is inserted, updated or deleted
  useEffect(() => {
    const channel = supabase
      .channel("opportunities-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "opportunities" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["opportunities"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const results = useMemo(() => {
    let items = [...allOpportunities];

    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (o) =>
          o.title.toLowerCase().includes(q) ||
          o.organization.toLowerCase().includes(q) ||
          (o.description?.toLowerCase().includes(q) ?? false)
      );
    }

    if (filters.types.length)
      items = items.filter((o) => o.opportunity_types.some((t) => filters.types.includes(t as any)));
    if (filters.countries.length)
      items = items.filter((o) => filters.countries.includes(o.country));
    if (filters.eligibility.length)
      items = items.filter((o) => o.eligibility.some((e) => filters.eligibility.includes(e as any)));
    if (filters.fields.length)
      items = items.filter((o) => o.field_of_study.some((f) => filters.fields.includes(f)));
    if (filters.funding.length)
      items = items.filter((o) => filters.funding.includes(o.funding_type as any));

    switch (sort) {
      case "newest":
        items.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case "deadline":
        items.sort((a, b) => new Date(a.deadline ?? "9999").getTime() - new Date(b.deadline ?? "9999").getTime());
        break;
      case "popular":
        items.sort((a, b) => b.popularity - a.popularity);
        break;
    }

    return items;
  }, [search, sort, filters, allOpportunities]);

  const sortLabels: Record<SortOption, string> = {
    newest: t("sortNewest"),
    deadline: t("sortDeadline"),
    popular: t("sortPopular"),
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card px-4 py-6">
        <div className="container">
          <h1 className="mb-4 font-display text-2xl font-bold text-foreground">{t("exploreTitle")}</h1>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder={t("searchOpportunities")} className="h-10 pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-2">
              {(["newest", "deadline", "popular"] as SortOption[]).map((s) => (
                <Button key={s} variant={sort === s ? "secondary" : "ghost"} size="sm" onClick={() => setSort(s)}>
                  {sortLabels[s]}
                </Button>
              ))}
              <Button variant="outline" size="sm" className="gap-1.5 md:hidden" onClick={() => setShowFilters(!showFilters)}>
                <SlidersHorizontal className="h-4 w-4" /> {t("filters")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container flex gap-8 py-6">
        <FilterPanel filters={filters} onChange={setFilters} className="hidden w-64 shrink-0 md:block" />

        {showFilters && (
          <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden">
            <div className="absolute inset-y-0 left-0 w-80 overflow-y-auto border-r bg-card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display font-semibold">{t("filters")}</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <FilterPanel filters={filters} onChange={setFilters} />
              <Button className="mt-4 w-full" onClick={() => setShowFilters(false)}>{t("filters")}</Button>
            </div>
          </div>
        )}

        <div className="flex-1">
          <p className="mb-4 text-sm text-muted-foreground">
            {isLoading ? "..." : `${results.length} ${t("opportunities").toLowerCase()}`}
          </p>
          {isLoading ? (
            <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
          ) : results.length === 0 ? (
            <div className="rounded-xl border bg-card p-12 text-center">
              <p className="text-lg font-medium text-foreground">{t("noResults")}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t("tryAdjusting")}</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearch(""); setFilters(emptyFilters); }}>{t("clearFilters")}</Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((opp, i) => (
                <OpportunityCard key={opp.id} opportunity={opp} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
