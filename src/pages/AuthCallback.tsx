import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

/** Receives the redirect from Wix after Google sign-in and exchanges the code for member tokens. */
export default function AuthCallback() {
  const { completeOAuthLogin } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    completeOAuthLogin().then(({ error, returnTo }) => {
      if (error) setError(error.message);
      else navigate(returnTo, { replace: true });
    });
  }, [completeOAuthLogin, navigate]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      {error ? (
        <div className="text-center">
          <p className="mb-4 text-sm text-destructive">{error}</p>
          <Link to="/en/auth"><Button variant="outline">Back to sign in</Button></Link>
        </div>
      ) : (
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      )}
    </div>
  );
}
