import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OpportunityCard } from "@/components/OpportunityCard";
import { CATEGORIES, COUNTRIES, FIELDS_OF_STUDY } from "@/lib/data";
import { ArrowRight, Search, Sparkles, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const stats = [
  { icon: Globe, label: "Countries", value: "50+" },
  { icon: Sparkles, label: "Opportunities", value: "1,200+" },
];

function HeroFilters() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [type, setType] = useState("");
  const [country, setCountry] = useState("");
  const [eligibility, setEligibility] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (keyword) params.set("q", keyword);
    if (type) params.set("type", type);
    if (country) params.set("country", country);
    if (eligibility) params.set("eligibility", eligibility);
    navigate(`/opportunities?${params.toString()}`);
  };

  return (
    <div className="mx-auto max-w-2xl rounded-2xl bg-primary-foreground/10 p-4 backdrop-blur-md border border-primary-foreground/10">
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="relative sm:col-span-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-foreground/60" />
          <Input
            placeholder="Search by keyword..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="h-10 rounded-lg border-0 bg-primary-foreground/10 pl-9 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-0"
          />
        </div>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="h-10 rounded-lg border-0 bg-primary-foreground/10 px-3 text-sm text-primary-foreground focus:outline-none"
        >
          <option value="" className="text-foreground">All Types</option>
          {CATEGORIES.map((c) => <option key={c.name} value={c.name} className="text-foreground">{c.icon} {c.name}</option>)}
        </select>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="h-10 rounded-lg border-0 bg-primary-foreground/10 px-3 text-sm text-primary-foreground focus:outline-none"
        >
          <option value="" className="text-foreground">All Countries</option>
          {COUNTRIES.map((c) => <option key={c} value={c} className="text-foreground">{c}</option>)}
        </select>
        <select
          value={eligibility}
          onChange={(e) => setEligibility(e.target.value)}
          className="h-10 rounded-lg border-0 bg-primary-foreground/10 px-3 text-sm text-primary-foreground focus:outline-none"
        >
          <option value="" className="text-foreground">All Profiles</option>
          <option value="Students" className="text-foreground">🎓 Students</option>
          <option value="Graduates" className="text-foreground">🎓 Graduates</option>
          <option value="Professionals" className="text-foreground">💼 Professionals</option>
        </select>
      </div>
      <Button onClick={handleSearch} className="mt-3 w-full h-10 rounded-lg bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2">
        <Search className="h-4 w-4" /> Find Opportunities
      </Button>
    </div>
  );
}

export default function Index() {
  const { data: featured = [] } = useQuery({
    queryKey: ["opportunities", "featured"],
    queryFn: async () => {
      const { data } = await supabase.from("opportunities").select("*").eq("featured", true).limit(6);
      return data ?? [];
    },
  });

  const { data: latest = [] } = useQuery({
    queryKey: ["opportunities", "latest"],
    queryFn: async () => {
      const { data } = await supabase.from("opportunities").select("*").order("created_at", { ascending: false }).limit(4);
      return data ?? [];
    },
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero px-4 py-20 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsla(280,70%,65%,0.3),_transparent_60%)]" />
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="mx-auto mb-6 max-w-3xl font-display text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl">
              Connecting You to the Right{" "}
              <span className="bg-gradient-to-r from-primary-foreground/80 to-primary-foreground bg-clip-text">
                Educational Opportunities
              </span>
            </h1>
            <p className="mx-auto mb-10 max-w-xl text-lg text-primary-foreground/80">
              Scholarships, internships, competitions, fellowships and more — all in one place. Your gateway to global opportunities.
            </p>
            <HeroFilters />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-card">
        <div className="container grid grid-cols-2 gap-6 py-10">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="text-center">
              <s.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Browse by Category</h2>
              <p className="mt-1 text-sm text-muted-foreground">Find the perfect opportunity for you</p>
            </div>
            <Link to="/opportunities">
              <Button variant="ghost" size="sm" className="gap-1">View all <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {CATEGORIES.map((cat, i) => (
              <motion.div key={cat.name} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + i * 0.03 }}>
                <Link to={`/opportunities?type=${encodeURIComponent(cat.name)}`} className="card-elevated flex flex-col items-center gap-2 rounded-xl border bg-card p-4 text-center transition-colors hover:border-primary/30">
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-xs font-medium text-foreground">{cat.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="bg-muted/50 py-16">
          <div className="container">
            <div className="mb-8">
              <h2 className="font-display text-2xl font-bold text-foreground">⭐ Featured Opportunities</h2>
              <p className="mt-1 text-sm text-muted-foreground">Hand-picked opportunities you shouldn't miss</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((opp, i) => (
                <OpportunityCard key={opp.id} opportunity={opp} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest */}
      {latest.length > 0 && (
        <section className="py-16">
          <div className="container">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">🕐 Latest Opportunities</h2>
                <p className="mt-1 text-sm text-muted-foreground">Fresh opportunities added recently</p>
              </div>
              <Link to="/opportunities">
                <Button variant="outline" size="sm" className="gap-1">See all <ArrowRight className="h-4 w-4" /></Button>
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {latest.map((opp, i) => (
                <OpportunityCard key={opp.id} opportunity={opp} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="gradient-hero py-16">
        <div className="container text-center">
          <h2 className="mb-3 font-display text-2xl font-bold text-primary-foreground">Never Miss an Opportunity</h2>
          <p className="mb-6 text-primary-foreground/80">Get weekly curated opportunities delivered to your inbox.</p>
          <div className="mx-auto flex max-w-md gap-2">
            <Input placeholder="Enter your email" className="h-11 rounded-full border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-primary-foreground/30" />
            <Button className="h-11 rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-6">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
