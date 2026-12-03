import { wix, COLLECTIONS } from "@/lib/wix";

/**
 * Same shape as the former Supabase row type, so components stay unchanged.
 */
export type Opportunity = {
  id: string;
  title: string;
  organization: string;
  description: string | null;
  country: string;
  location: string | null;
  deadline: string | null;
  funding_type: string;
  opportunity_types: string[];
  eligibility: string[];
  field_of_study: string[];
  benefits: string[] | null;
  requirements: string[] | null;
  application_steps: string[] | null;
  application_url: string | null;
  featured: boolean;
  popularity: number;
  created_at: string;
  updated_at: string;
};

type WixDateValue = string | Date | { $date: string } | null | undefined;

function toIso(value: WixDateValue): string | null {
  if (value == null) return null;
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object" && "$date" in value) return value.$date;
  return String(value);
}

function toDateOnly(value: WixDateValue): string | null {
  const iso = toIso(value);
  return iso ? iso.slice(0, 10) : null;
}

const arr = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);
const arrOrNull = (v: unknown): string[] | null => (Array.isArray(v) ? v.map(String) : null);

/** Maps a Wix CMS item (camelCase keys) to the Opportunity shape used by the UI. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function toOpportunity(item: Record<string, any>): Opportunity {
  return {
    id: item._id,
    title: item.title ?? "",
    organization: item.organization ?? "",
    description: item.description ?? null,
    country: item.country ?? "",
    location: item.location ?? null,
    deadline: toDateOnly(item.deadline),
    funding_type: item.fundingType ?? "",
    opportunity_types: arr(item.opportunityTypes),
    eligibility: arr(item.eligibility),
    field_of_study: arr(item.fieldOfStudy),
    benefits: arrOrNull(item.benefits),
    requirements: arrOrNull(item.requirements),
    application_steps: arrOrNull(item.applicationSteps),
    application_url: item.applicationUrl ?? null,
    featured: item.featured === true,
    popularity: typeof item.popularity === "number" ? item.popularity : Number(item.popularity ?? 0),
    created_at: toIso(item.publishedAt) ?? toIso(item._createdDate) ?? new Date(0).toISOString(),
    updated_at: toIso(item._updatedDate) ?? toIso(item._createdDate) ?? new Date(0).toISOString(),
  };
}

const MAX_ITEMS = 1000;

export async function fetchAllOpportunities(): Promise<Opportunity[]> {
  const res = await wix.items.query(COLLECTIONS.opportunities).limit(MAX_ITEMS).find();
  return res.items.map(toOpportunity);
}

export async function fetchFeaturedOpportunities(limit = 6): Promise<Opportunity[]> {
  const res = await wix.items.query(COLLECTIONS.opportunities).eq("featured", true).limit(limit).find();
  return res.items.map(toOpportunity);
}

export async function fetchLatestOpportunities(limit = 4): Promise<Opportunity[]> {
  const res = await wix.items.query(COLLECTIONS.opportunities).descending("publishedAt").limit(limit).find();
  return res.items.map(toOpportunity);
}

export async function fetchOpportunity(id: string): Promise<Opportunity | null> {
  const item = await wix.items.get(COLLECTIONS.opportunities, id);
  return item ? toOpportunity(item) : null;
}

export async function fetchOpportunitiesByIds(ids: string[]): Promise<Opportunity[]> {
  if (ids.length === 0) return [];
  const res = await wix.items.query(COLLECTIONS.opportunities).hasSome("_id", ids).limit(MAX_ITEMS).find();
  return res.items.map(toOpportunity);
}

/** Same country or same funding type, ranked by field-of-study overlap. */
export async function fetchRelatedOpportunities(opp: Opportunity, limit = 3): Promise<Opportunity[]> {
  const all = await fetchAllOpportunities();
  const fields = new Set(opp.field_of_study);
  return all
    .filter((c) => c.id !== opp.id && (c.country === opp.country || c.funding_type === opp.funding_type))
    .map((c) => ({ c, score: c.field_of_study.filter((f) => fields.has(f)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ c }) => c);
}
