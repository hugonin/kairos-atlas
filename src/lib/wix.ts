import { createClient, OAuthStrategy } from "@wix/sdk";
import { items } from "@wix/data";
import { members } from "@wix/members";

export const TOKENS_KEY = "wix_tokens";
export const OAUTH_DATA_KEY = "wix_oauth_data";

function readStoredTokens() {
  try {
    const raw = localStorage.getItem(TOKENS_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

export const wix = createClient({
  modules: { items, members },
  auth: OAuthStrategy({
    clientId: import.meta.env.VITE_WIX_CLIENT_ID,
    tokens: readStoredTokens(),
  }),
});

export const persistTokens = () => {
  try {
    localStorage.setItem(TOKENS_KEY, JSON.stringify(wix.auth.getTokens()));
  } catch {
    /* storage unavailable: session lasts for this page only */
  }
};

export const clearTokens = () => {
  try {
    localStorage.removeItem(TOKENS_KEY);
  } catch {
    /* ignore */
  }
};

/** Wix CMS collection IDs (must match the IDs in the Wix dashboard exactly). */
export const COLLECTIONS = {
  opportunities: "Opportunities",
  saved: "SavedOpportunities",
} as const;

/** Route that receives the OAuth redirect (Google sign-in). Must be an allowed redirect URI in Headless Settings. */
export const AUTH_CALLBACK_PATH = "/auth/callback";
