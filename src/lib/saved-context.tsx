import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

interface SavedContextType {
  savedIds: Set<string>;
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
  loading: boolean;
}

const SavedContext = createContext<SavedContextType | null>(null);

export function SavedProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  // Load saved from DB when user logs in
  useEffect(() => {
    if (!user) {
      setSavedIds(new Set());
      return;
    }

    setLoading(true);
    supabase
      .from("saved_opportunities")
      .select("opportunity_id")
      .eq("user_id", user.id)
      .then(({ data, error }) => {
        if (!error && data) {
          setSavedIds(new Set(data.map((d) => d.opportunity_id)));
        }
        setLoading(false);
      });
  }, [user]);

  const toggleSave = useCallback(
    async (id: string) => {
      if (!user) {
        toast.error("Please sign in to save opportunities");
        return;
      }

      const currentlySaved = savedIds.has(id);

      // Optimistic update
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (currentlySaved) next.delete(id);
        else next.add(id);
        return next;
      });

      if (currentlySaved) {
        const { error } = await supabase
          .from("saved_opportunities")
          .delete()
          .eq("user_id", user.id)
          .eq("opportunity_id", id);
        if (error) {
          // Revert
          setSavedIds((prev) => new Set([...prev, id]));
          toast.error("Failed to unsave");
        }
      } else {
        const { error } = await supabase
          .from("saved_opportunities")
          .insert({ user_id: user.id, opportunity_id: id });
        if (error) {
          setSavedIds((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
          });
          toast.error("Failed to save");
        }
      }
    },
    [user, savedIds]
  );

  const isSaved = useCallback((id: string) => savedIds.has(id), [savedIds]);

  return (
    <SavedContext.Provider value={{ savedIds, toggleSave, isSaved, loading }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error("useSaved must be used within SavedProvider");
  return ctx;
}
