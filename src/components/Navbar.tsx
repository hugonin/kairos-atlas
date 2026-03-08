import { Link, useLocation, useNavigate } from "react-router-dom";
import { Compass, BookmarkCheck, Bot, Menu, X, LogIn, LogOut, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useSaved } from "@/lib/saved-context";
import { useAuth } from "@/lib/auth-context";
import { useI18n } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { savedIds } = useSaved();
  const { user, signOut } = useAuth();
  const { t, localPath, lang } = useI18n();

  const navItems = [
    { path: "/opportunities", label: t("explore"), icon: Compass },
    { path: "/saved", label: t("saved"), icon: BookmarkCheck, requiresAuth: true },
    { path: "/matcher", label: t("matcher"), icon: Bot },
    { path: "/about", label: t("about"), icon: Info },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to={localPath("/")} className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
            <span className="text-lg font-bold text-primary-foreground">K</span>
          </div>
          <span className="font-display text-xl font-bold text-foreground">Kairos Atlas</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            if (item.requiresAuth && !user) return null;
            const active = location.pathname.includes(item.path);
            return (
              <Link key={item.path} to={localPath(item.path)}>
                <Button variant={active ? "secondary" : "ghost"} size="sm" className="gap-2">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                  {item.path === "/saved" && savedIds.size > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                      {savedIds.size}
                    </span>
                  )}
                </Button>
              </Link>
            );
          })}

          <LanguageSwitcher />

          {user ? (
            <Button variant="ghost" size="sm" className="gap-2 ml-2" onClick={async () => { await signOut(); navigate(localPath("/")); }}>
              <LogOut className="h-4 w-4" /> {t("signOut")}
            </Button>
          ) : (
            <Link to={localPath("/auth")}>
              <Button variant="default" size="sm" className="gap-2 ml-2">
                <LogIn className="h-4 w-4" /> {t("signIn")}
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-1 md:hidden">
          <LanguageSwitcher />
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t bg-card px-4 pb-4 pt-2 md:hidden">
          {navItems.map((item) => {
            if (item.requiresAuth && !user) return null;
            return (
              <Link key={item.path} to={localPath(item.path)} onClick={() => setMobileOpen(false)}>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
          {user ? (
            <Button variant="ghost" className="w-full justify-start gap-2" onClick={async () => { setMobileOpen(false); await signOut(); navigate(localPath("/")); }}>
              <LogOut className="h-4 w-4" /> {t("signOut")}
            </Button>
          ) : (
            <Link to={localPath("/auth")} onClick={() => setMobileOpen(false)}>
              <Button variant="ghost" className="w-full justify-start gap-2">
                <LogIn className="h-4 w-4" /> {t("signIn")}
              </Button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
