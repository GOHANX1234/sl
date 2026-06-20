import { useState, useEffect } from "react";
import { Link } from "wouter";
import { X, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingPricingBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const onScroll = () => {
      if (window.scrollY > 320) setVisible(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-primary shadow-2xl border-t border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
              <span className="text-white font-semibold text-sm">Choose your HealthCare Plus plan</span>
              <div className="hidden sm:flex items-center gap-3 text-xs text-primary-foreground/70">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/40 inline-block" />
                  Trial — Free
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
                  Premium — $149/mo
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary inline-block" />
                  Max — $299/mo
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link href="/pricing">
              <Button size="sm" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-xs">
                Compare Plans
              </Button>
            </Link>
            <Link href="/book-appointment">
              <Button size="sm" className="bg-white text-primary hover:bg-white/90 text-xs font-semibold">
                Start Free <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </Link>
            <button
              onClick={() => setDismissed(true)}
              className="ml-1 p-1 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
