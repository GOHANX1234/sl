import { Link } from "wouter";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PackageCTAProps {
  variant?: "banner" | "strip";
  title?: string;
  subtitle?: string;
}

export default function PackageCTA({
  variant = "banner",
  title = "Choose the plan that fits your health goals",
  subtitle = "From our free trial to full concierge care — get the right level of support.",
}: PackageCTAProps) {
  if (variant === "strip") {
    return (
      <div className="bg-primary/5 border-y border-primary/10 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-primary shrink-0" />
            <p className="text-sm font-medium text-foreground">
              Start free — upgrade anytime.{" "}
              <span className="text-muted-foreground font-normal">Trial · Premium $149/mo · Max $299/mo</span>
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/pricing">
              <Button size="sm" variant="outline" className="border-primary/40 text-primary hover:bg-primary/5">
                View Plans
              </Button>
            </Link>
            <Link href="/book-appointment">
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Start Free <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-y border-primary/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Membership Plans
        </div>
        <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mb-3">{title}</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">{subtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
          {[
            { name: "Trial", price: "Free", color: "bg-muted/60 border-border", textColor: "text-foreground", desc: "3 core services" },
            { name: "Premium", price: "$149/mo", color: "bg-primary border-primary", textColor: "text-white", desc: "8 services + priority care" },
            { name: "Premium Max", price: "$299/mo", color: "bg-secondary/10 border-secondary/30", textColor: "text-foreground", desc: "All services + concierge" },
          ].map((plan) => (
            <div key={plan.name} className={`rounded-xl border p-4 ${plan.color}`}>
              <div className={`font-semibold text-sm mb-1 ${plan.textColor}`}>{plan.name}</div>
              <div className={`font-bold text-lg ${plan.textColor}`}>{plan.price}</div>
              <div className={`text-xs mt-1 ${plan.name === "Premium" ? "text-white/70" : "text-muted-foreground"}`}>{plan.desc}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/pricing">
            <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary/5">
              Compare All Plans
            </Button>
          </Link>
          <Link href="/book-appointment">
            <Button className="bg-primary hover:bg-primary/90">
              Start Free Trial <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
