import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { LoginState } from "@wix/sdk";
import { wix, persistTokens, clearTokens, OAUTH_DATA_KEY, AUTH_CALLBACK_PATH } from "@/lib/wix";

export interface AuthUser {
  id: string;
  email: string | null;
  name: string | null;
}

interface AuthResult {
  error: Error | null;
  /** Set when Wix rejected the attempt because a reCAPTCHA token was missing or invalid. */
  captchaRequired?: boolean;
}

/** reCAPTCHA tokens: invisible (default) and visible checkbox (when Wix requires it). */
export interface CaptchaTokens {
  invisible?: string | null;
  visible?: string | null;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signUp: (email: string, password: string, name?: string, captcha?: CaptchaTokens) => Promise<AuthResult>;
  signIn: (email: string, password: string, captcha?: CaptchaTokens) => Promise<AuthResult>;
  /** Wix site keys for the reCAPTCHA required by email/password sign-up and login. */
  captchaSiteKey: string;
  captchaVisibleSiteKey: string;
  signInWithGoogle: (returnPath?: string) => Promise<AuthResult>;
  completeOAuthLogin: () => Promise<{ error: Error | null; returnTo: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

async function loadCurrentMember(): Promise<AuthUser | null> {
  if (!wix.auth.loggedIn()) return null;
  try {
    const { member } = await wix.members.getCurrentMember();
    if (!member?._id) return null;
    return {
      id: member._id,
      email: member.loginEmail ?? null,
      name: member.profile?.nickname ?? null,
    };
  } catch {
    return null;
  }
}

/** SDK errors arrive as a JSON string in `message`; keep only the readable part. */
function toError(e: unknown): Error {
  const raw = e instanceof Error ? e.message : String(e);
  try {
    const parsed = JSON.parse(raw);
    const msg: string = parsed?.message ?? raw;
    if (/captcha/i.test(msg)) return new Error("Security check failed. Please try again.");
    return new Error(msg);
  } catch {
    return e instanceof Error ? e : new Error(raw);
  }
}

const captchaTokens = (c?: CaptchaTokens) =>
  c && (c.invisible || c.visible)
    ? {
        ...(c.invisible ? { invisibleRecaptchaToken: c.invisible } : {}),
        ...(c.visible ? { recaptchaToken: c.visible } : {}),
      }
    : undefined;

/** Readable text from a Wix error string that may be a JSON payload. */
function cleanMessage(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed?.message ?? fallback;
  } catch {
    return raw;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toResult(state: any): AuthResult {
  if (state.errorCode === "missingCaptchaToken" || state.errorCode === "invalidCaptchaToken") {
    return { error: new Error("Please confirm you're not a robot, then try again."), captchaRequired: true };
  }
  if (state.loginState === LoginState.USER_CAPTCHA_REQUIRED || state.loginState === LoginState.SILENT_CAPTCHA_REQUIRED) {
    return { error: new Error("Please confirm you're not a robot, then try again."), captchaRequired: true };
  }
  return { error: stateToError(state) };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function stateToError(state: any): Error {
  switch (state.loginState) {
    case LoginState.FAILURE:
      return new Error(cleanMessage(state.error, "Sign-in failed"));
    case LoginState.EMAIL_VERIFICATION_REQUIRED:
      return new Error("Please verify your email address before signing in.");
    case LoginState.OWNER_APPROVAL_REQUIRED:
      return new Error("Your account is waiting for approval by the site owner.");
    case LoginState.USER_CAPTCHA_REQUIRED:
    case LoginState.SILENT_CAPTCHA_REQUIRED:
      return new Error("Additional verification is required. Please try again later.");
    default:
      return new Error("Sign-in failed");
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const current = await loadCurrentMember();
    if (current) persistTokens();
    setUser(current);
    return current;
  }, []);

  useEffect(() => {
    refreshUser().finally(() => setLoading(false));
  }, [refreshUser]);

  const finishDirectLogin = useCallback(
    async (sessionToken: string) => {
      const tokens = await wix.auth.getMemberTokensForDirectLogin(sessionToken);
      wix.auth.setTokens(tokens);
      persistTokens();
      await refreshUser();
    },
    [refreshUser]
  );

  const signIn = useCallback(
    async (email: string, password: string, captcha?: CaptchaTokens): Promise<AuthResult> => {
      try {
        const state = await wix.auth.login({ email, password, captchaTokens: captchaTokens(captcha) });
        if (state.loginState !== LoginState.SUCCESS) return toResult(state);
        await finishDirectLogin(state.data.sessionToken);
        return { error: null };
      } catch (e) {
        return { error: toError(e) };
      }
    },
    [finishDirectLogin]
  );

  const signUp = useCallback(
    async (email: string, password: string, name?: string, captcha?: CaptchaTokens): Promise<AuthResult> => {
      try {
        const state = await wix.auth.register({
          email,
          password,
          profile: name ? { nickname: name } : undefined,
          captchaTokens: captchaTokens(captcha),
        });
        if (state.loginState !== LoginState.SUCCESS) return toResult(state);
        await finishDirectLogin(state.data.sessionToken);
        return { error: null };
      } catch (e) {
        return { error: toError(e) };
      }
    },
    [finishDirectLogin]
  );

  const signInWithGoogle = useCallback(async (returnPath = "/"): Promise<AuthResult> => {
    try {
      const origin = window.location.origin;
      const oauthData = wix.auth.generateOAuthData(`${origin}${AUTH_CALLBACK_PATH}`, `${origin}${returnPath}`);
      sessionStorage.setItem(OAUTH_DATA_KEY, JSON.stringify(oauthData));
      const { authUrl } = await wix.auth.getAuthUrl(oauthData, { idp: "google" });
      window.location.href = authUrl;
      return { error: null };
    } catch (e) {
      return { error: e instanceof Error ? e : new Error(String(e)) };
    }
  }, []);

  const completeOAuthLogin = useCallback(async () => {
    const fallback = "/";
    try {
      const raw = sessionStorage.getItem(OAUTH_DATA_KEY);
      if (!raw) return { error: new Error("Missing login data. Please try again."), returnTo: fallback };
      const oauthData = JSON.parse(raw);
      sessionStorage.removeItem(OAUTH_DATA_KEY);
      const returnTo = new URL(oauthData.originalUri, window.location.origin).pathname || fallback;
      const parsed = wix.auth.parseFromUrl();
      if (parsed.error) return { error: new Error(parsed.errorDescription || parsed.error), returnTo };
      const tokens = await wix.auth.getMemberTokens(parsed.code, parsed.state, oauthData);
      wix.auth.setTokens(tokens);
      persistTokens();
      await refreshUser();
      return { error: null, returnTo };
    } catch (e) {
      return { error: e instanceof Error ? e : new Error(String(e)), returnTo: fallback };
    }
  }, [refreshUser]);

  const signOut = useCallback(async () => {
    let logoutUrl: string | null = null;
    try {
      ({ logoutUrl } = await wix.auth.logout(window.location.origin));
    } catch {
      /* fall back to a local sign-out */
    }
    clearTokens();
    setUser(null);
    if (logoutUrl) window.location.href = logoutUrl;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signUp,
        signIn,
        captchaSiteKey: wix.auth.captchaInvisibleSiteKey,
        captchaVisibleSiteKey: wix.auth.captchaVisibleSiteKey,
        signInWithGoogle,
        completeOAuthLogin,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
