import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from "react";
import { wix, COLLECTIONS } from "@/lib/wix";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

interface SavedContextType {
  savedIds: Set<string>;
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
  loading: boolean;
}

const SavedContext = createContext<SavedContextType | null>(null);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function referencedId(value: any): string | null {
  if (!value) return null;
  if (typeof value === "string") return value;
  return value._id ?? null;
}

export function SavedProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  // opportunity id -> SavedOpportunities item id (needed to remove a favourite)
  const savedItemIds = useRef<Map<string, string>>(new Map());

  // Load the member's favourites. Collection permissions only return the member's own items.
  useEffect(() => {
    if (!user) {
      setSavedIds(new Set());
      savedItemIds.current = new Map();
      return;
    }

    let cancelled = false;
    setLoading(true);
    wix.items
      .query(COLLECTIONS.saved)
      .limit(1000)
      .find()
      .then((res) => {
        if (cancelled) return;
        const map = new Map<string, string>();
        for (const item of res.items) {
          const oppId = referencedId(item.opportunity);
          if (oppId && item._id) map.set(oppId, item._id);
        }
        savedItemIds.current = map;
        setSavedIds(new Set(map.keys()));
      })
      .catch(() => {
        if (!cancelled) toast.error("Failed to load saved opportunities");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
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
        const itemId = savedItemIds.current.get(id);
        try {
          if (itemId) await wix.items.remove(COLLECTIONS.saved, itemId);
          savedItemIds.current.delete(id);
        } catch {
          setSavedIds((prev) => new Set([...prev, id]));
          toast.error("Failed to unsave");
        }
      } else {
        try {
          const inserted = await wix.items.insert(COLLECTIONS.saved, { title: id, opportunity: id });
          if (inserted?._id) savedItemIds.current.set(id, inserted._id);
        } catch {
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
