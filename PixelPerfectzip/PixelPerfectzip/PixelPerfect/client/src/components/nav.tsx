import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Nav() {
  const [location] = useLocation();

  const isLinkActive = (href: string) => {
    return location === href;
  };

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/50 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">Lumina</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="/" className={cn("hover:text-foreground transition-colors", isLinkActive("/") && "text-foreground")}>
            Product
          </Link>
          <Link href="/pricing" className={cn("hover:text-foreground transition-colors", isLinkActive("/pricing") && "text-foreground")}>
            Pricing
          </Link>
          <Link href="/api" className={cn("hover:text-foreground transition-colors", isLinkActive("/api") && "text-foreground")}>
            API
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/auth">
            <Button variant="ghost" className="hidden sm:flex hover:bg-white/5">
              Sign In
            </Button>
          </Link>
          <Link href="/auth">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_-5px_hsl(var(--primary))]">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
