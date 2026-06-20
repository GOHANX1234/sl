import { Link } from "wouter";
import { Check, X, ArrowRight, Sparkles, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PACKAGES } from "@/lib/packages";

const ALL_FEATURES = [
  { label: "Annual Wellness Exam", trial: true, premium: true, max: true },
  { label: "Blood Pressure & Cholesterol", trial: true, premium: true, max: true },
  { label: "Mental Wellness Consultation", trial: true, premium: true, max: true },
  { label: "Cardiac Risk Assessment", trial: false, premium: true, max: true },
  { label: "Diabetes Management", trial: false, premium: true, max: true },
  { label: "Joint & Bone Health", trial: false, premium: true, max: true },
  { label: "Hormone & Thyroid Testing", trial: false, premium: true, max: true },
  { label: "Preventive Health Coaching", trial: false, premium: true, max: true },
  { label: "Cognitive Health Screening", trial: false, premium: false, max: true },
  { label: "Colonoscopy & GI Screening", trial: false, premium: false, max: true },
  { label: "All Specialist Services", trial: false, premium: false, max: true },
];

const PLAN_FEATURES = [
  { label: "Specialist consultations per quarter", trial: "1", premium: "Unlimited", max: "Unlimited" },
  { label: "Appointment scheduling", trial: "Standard", premium: "Priority", max: "Same-day" },
  { label: "Doctor access", trial: "Select doctors", premium: "40+ specialists", max: "40+ specialists" },
  { label: "Health dashboard", trial: "Basic", premium: "Advanced", max: "Advanced" },
  { label: "Health reports", trial: "—", premium: "Quarterly", max: "Monthly + Annual" },
  { label: "Care coordinator", trial: "—", premium: "—", max: "Dedicated" },
  { label: "Support", trial: "Email", premium: "Phone & Chat", max: "24/7 Concierge" },
  { label: "Family discounts", trial: "—", premium: "—", max: "20% off" },
  { label: "Home visits", trial: "—", premium: "—", max: "Available" },
];

const FAQS = [
  { q: "Can I switch plans at any time?", a: "Yes — you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle." },
  { q: "Is there a contract or commitment?", a: "No long-term contracts. Premium and Premium Max are billed monthly and can be cancelled anytime. Your Trial plan is free forever." },
  { q: "What does the free Trial include?", a: "The Trial gives you full access to 3 core wellness services, 1 specialist consultation per quarter, and our health article library — no credit card required." },
  { q: "Are lab tests included?", a: "Basic lab work is included in Premium and Premium Max plans. Specialized testing may have additional costs, which your care team will discuss with you upfront." },
  { q: "Does insurance cover my membership?", a: "We accept most major insurance plans. Your membership fee may be partially or fully covered depending on your provider. Contact us for a benefits check." },
  { q: "How do I get started?", a: "Click 'Start Free Trial' to create your account. Your first wellness appointment can typically be scheduled within the same week." },
];

export default function PricingPage() {
  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      {/* Hero */}
      <div className="bg-primary py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">Membership Plans</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">
            Invest in Your Health. <span className="text-secondary">Choose Your Plan.</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            From our free trial to full concierge care — every plan includes access to our board-certified specialists and same-week appointments.
          </p>
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-primary-foreground/70">
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-secondary" /> No contracts</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-secondary" /> Cancel anytime</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-secondary" /> Insurance accepted</span>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((pkg) => (
            <Card
              key={pkg.id}
              className={`relative flex flex-col p-8 ${
                pkg.highlight
                  ? "border-2 border-primary shadow-xl shadow-primary/10 scale-[1.02]"
                  : pkg.id === "premium-max"
                  ? "border-2 border-secondary/40"
                  : "border border-border"
              }`}
            >
              {pkg.badge && (
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2`}>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${pkg.highlight ? "bg-primary text-white" : "bg-secondary text-white"}`}>
                    {pkg.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-1">{pkg.name}</h2>
                <p className="text-sm text-muted-foreground mb-4">{pkg.tagline}</p>
                <div className="flex items-end gap-1">
                  <span className="font-serif text-4xl font-bold text-foreground">{pkg.priceLabel}</span>
                  {pkg.period && <span className="text-muted-foreground pb-1">{pkg.period}</span>}
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Services Included</p>
                <ul className="space-y-2">
                  {pkg.services.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-foreground/80">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.highlight ? "text-primary" : pkg.id === "premium-max" ? "text-secondary" : "text-green-600"}`} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">What's Included</p>
                <ul className="space-y-2">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.highlight ? "text-primary" : pkg.id === "premium-max" ? "text-secondary" : "text-green-600"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Link href={pkg.href}>
                <Button
                  className={`w-full ${
                    pkg.highlight
                      ? "bg-primary hover:bg-primary/90 text-white"
                      : pkg.id === "premium-max"
                      ? "bg-secondary hover:bg-secondary/90 text-white"
                      : "bg-muted text-foreground hover:bg-muted/70"
                  }`}
                >
                  {pkg.cta} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          All prices in USD. Billed monthly. No setup fees. Insurance benefits may reduce your out-of-pocket cost.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="bg-muted/30 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground text-center mb-10">Full Plan Comparison</h2>

          {/* Services comparison */}
          <div className="bg-white rounded-2xl border border-border overflow-hidden mb-6">
            <div className="grid grid-cols-4 bg-muted/50 border-b border-border">
              <div className="p-4 text-sm font-semibold text-foreground">Medical Services</div>
              <div className="p-4 text-center text-sm font-semibold text-foreground">Trial</div>
              <div className="p-4 text-center text-sm font-semibold text-primary">Premium</div>
              <div className="p-4 text-center text-sm font-semibold text-secondary">Max</div>
            </div>
            {ALL_FEATURES.map((row, i) => (
              <div key={row.label} className={`grid grid-cols-4 border-b border-border last:border-0 ${i % 2 === 0 ? "" : "bg-muted/20"}`}>
                <div className="p-4 text-sm text-foreground/80">{row.label}</div>
                <div className="p-4 flex justify-center">{row.trial ? <Check className="w-5 h-5 text-green-600" /> : <X className="w-5 h-5 text-muted-foreground/40" />}</div>
                <div className="p-4 flex justify-center">{row.premium ? <Check className="w-5 h-5 text-primary" /> : <X className="w-5 h-5 text-muted-foreground/40" />}</div>
                <div className="p-4 flex justify-center">{row.max ? <Check className="w-5 h-5 text-secondary" /> : <X className="w-5 h-5 text-muted-foreground/40" />}</div>
              </div>
            ))}
          </div>

          {/* Features comparison */}
          <div className="bg-white rounded-2xl border border-border overflow-hidden">
            <div className="grid grid-cols-4 bg-muted/50 border-b border-border">
              <div className="p-4 text-sm font-semibold text-foreground">Plan Features</div>
              <div className="p-4 text-center text-sm font-semibold text-foreground">Trial</div>
              <div className="p-4 text-center text-sm font-semibold text-primary">Premium</div>
              <div className="p-4 text-center text-sm font-semibold text-secondary">Max</div>
            </div>
            {PLAN_FEATURES.map((row, i) => (
              <div key={row.label} className={`grid grid-cols-4 border-b border-border last:border-0 ${i % 2 === 0 ? "" : "bg-muted/20"}`}>
                <div className="p-4 text-sm text-foreground/80">{row.label}</div>
                <div className="p-4 text-center text-sm text-muted-foreground">{row.trial}</div>
                <div className="p-4 text-center text-sm font-medium text-primary">{row.premium}</div>
                <div className="p-4 text-center text-sm font-medium text-secondary">{row.max}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-center mb-10">What Our Members Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { quote: "Upgrading to Premium Max was the best health decision I've made. My care coordinator is phenomenal.", name: "Susan K., 58", plan: "Premium Max", rating: 5 },
            { quote: "The Premium plan covers everything I need. Priority scheduling means I never wait more than a day.", name: "David R., 52", plan: "Premium", rating: 5 },
            { quote: "I started with the free trial and was so impressed I upgraded within a month. Worth every penny.", name: "Nancy T., 61", plan: "Premium", rating: 5 },
          ].map((t) => (
            <Card key={t.name} className="p-6">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-sm text-foreground/80 italic mb-4">"{t.quote}"</p>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.plan} Member</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-muted/30 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-primary py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-8 h-8 text-secondary mx-auto mb-4" />
          <h2 className="font-serif text-3xl font-semibold text-white mb-4">Ready to get started?</h2>
          <p className="text-primary-foreground/80 mb-8">Start your free trial today — no credit card needed. Upgrade when you're ready.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/book-appointment">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                Start Free Trial <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a href="tel:+18005551234">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <Phone className="w-4 h-4 mr-2" /> Call Us
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
