import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t bg-card/50 py-12">
      <div className="container">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
              <span className="text-sm font-bold text-primary-foreground">K</span>
            </div>
            <span className="font-display text-lg font-bold">Kairos Atlas</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to="/opportunities" className="hover:text-foreground transition-colors">Explore</Link>
            <Link to="/matcher" className="hover:text-foreground transition-colors">Matcher</Link>
            <Link to="/saved" className="hover:text-foreground transition-colors">Saved</Link>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Kairos Atlas. Connecting you to the right educational opportunities.
          </p>
        </div>
      </div>
    </footer>
  );
}
