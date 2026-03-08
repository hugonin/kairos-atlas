import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, COUNTRIES, FIELDS_OF_STUDY, type OpportunityType, type FundingType, type EligibilityType } from "@/lib/data";
import { Filter, X } from "lucide-react";

export interface Filters {
  types: OpportunityType[];
  countries: string[];
  eligibility: EligibilityType[];
  fields: string[];
  funding: FundingType[];
}

export const emptyFilters: Filters = { types: [], countries: [], eligibility: [], fields: [], funding: [] };

function FilterSection({ title, options, selected, onToggle }: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (val: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? options : options.slice(0, 6);
  return (
    <div className="mb-5">
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h4>
      <div className="flex flex-wrap gap-1.5">
        {shown.map((o) => {
          const active = selected.includes(o);
          return (
            <button
              key={o}
              onClick={() => onToggle(o)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {options.length > 6 && (
        <button onClick={() => setExpanded(!expanded)} className="mt-1.5 text-xs text-primary hover:underline">
          {expanded ? "Show less" : `+${options.length - 6} more`}
        </button>
      )}
    </div>
  );
}

export function FilterPanel({ filters, onChange, className = "" }: {
  filters: Filters;
  onChange: (f: Filters) => void;
  className?: string;
}) {
  const toggle = <K extends keyof Filters>(key: K, val: Filters[K][number]) => {
    const arr = filters[key] as string[];
    onChange({
      ...filters,
      [key]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val],
    });
  };

  const activeCount = Object.values(filters).flat().length;

  return (
    <div className={className}>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <h3 className="font-display text-sm font-semibold">Filters</h3>
          {activeCount > 0 && (
            <Badge variant="secondary" className="text-xs">{activeCount}</Badge>
          )}
        </div>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => onChange(emptyFilters)}>
            <X className="mr-1 h-3 w-3" /> Clear
          </Button>
        )}
      </div>

      <FilterSection title="Opportunity Type" options={CATEGORIES.map(c => c.name)} selected={filters.types} onToggle={(v) => toggle("types", v as OpportunityType)} />
      <FilterSection title="Funding" options={["Fully Funded", "Partially Funded", "Paid", "Unpaid"]} selected={filters.funding} onToggle={(v) => toggle("funding", v as FundingType)} />
      <FilterSection title="Eligibility" options={["Students", "Graduates", "Professionals", "All"]} selected={filters.eligibility} onToggle={(v) => toggle("eligibility", v as EligibilityType)} />
      <FilterSection title="Country" options={COUNTRIES} selected={filters.countries} onToggle={(v) => toggle("countries", v)} />
      <FilterSection title="Field of Study" options={FIELDS_OF_STUDY} selected={filters.fields} onToggle={(v) => toggle("fields", v)} />
    </div>
  );
}
