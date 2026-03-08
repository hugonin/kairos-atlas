import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, COUNTRIES, FIELDS_OF_STUDY, type OpportunityType } from "@/lib/data";
import { Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function SubmitOpportunity() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<OpportunityType[]>([]);

  const toggleType = (t: OpportunityType) => {
    setSelectedTypes((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
  };

  if (submitted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <CheckCircle2 className="h-8 w-8 text-success" />
          </div>
          <h2 className="mb-2 font-display text-2xl font-bold text-foreground">Submission Received!</h2>
          <p className="text-muted-foreground">Your opportunity will be reviewed by our team and published if approved.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-2xl">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-foreground">Submit an Opportunity</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Help the community by sharing an opportunity. Submissions are reviewed before publishing.
          </p>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="space-y-6 rounded-xl border bg-card p-6"
        >
          <Field label="Title" required>
            <Input placeholder="e.g. Google Summer of Code 2026" required />
          </Field>

          <Field label="Organization" required>
            <Input placeholder="e.g. Google" required />
          </Field>

          <Field label="Opportunity Type" required>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => toggleType(c.name)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    selectedTypes.includes(c.name)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {c.icon} {c.name}
                </button>
              ))}
            </div>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Country" required>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background" required>
                <option value="">Select country</option>
                {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Location">
              <Input placeholder="e.g. Remote, London, UK" />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Funding Type" required>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" required>
                <option value="">Select</option>
                <option>Fully Funded</option>
                <option>Partially Funded</option>
                <option>Paid</option>
                <option>Unpaid</option>
              </select>
            </Field>
            <Field label="Deadline" required>
              <Input type="date" required />
            </Field>
          </div>

          <Field label="Application URL" required>
            <Input type="url" placeholder="https://..." required />
          </Field>

          <Field label="Description" required>
            <Textarea placeholder="Describe the opportunity in detail..." rows={5} required />
          </Field>

          <Button type="submit" className="w-full gap-2">
            <Send className="h-4 w-4" /> Submit for Review
          </Button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 text-sm font-medium">
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
    </div>
  );
}
