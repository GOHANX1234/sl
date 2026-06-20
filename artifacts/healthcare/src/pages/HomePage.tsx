import { Link } from "wouter";
import { ArrowRight, Star, CheckCircle, Calendar, Shield, Award, Users, TrendingUp, ChevronRight, Heart, Activity, Brain, Droplets, Sun, Leaf, Zap, Apple, Moon, ClipboardCheck, Stethoscope, Pill, Bone, Eye, Wind, FlaskConical, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useHomeData } from "@/hooks/useHomeData";
import { LazyImage } from "@/components/LazyImage";
import PackageCTA from "@/components/PackageCTA";
import { PACKAGES } from "@/lib/packages";

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6 text-primary" />,
  Activity: <Activity className="w-6 h-6 text-primary" />,
  Brain: <Brain className="w-6 h-6 text-primary" />,
  Droplets: <Droplets className="w-6 h-6 text-primary" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-primary" />,
  Sun: <Sun className="w-6 h-6 text-primary" />,
  Leaf: <Leaf className="w-6 h-6 text-primary" />,
  Zap: <Zap className="w-6 h-6 text-primary" />,
  Shield: <Shield className="w-6 h-6 text-primary" />,
  Apple: <Apple className="w-6 h-6 text-primary" />,
  Moon: <Moon className="w-6 h-6 text-primary" />,
  ClipboardCheck: <ClipboardCheck className="w-6 h-6 text-primary" />,
  Stethoscope: <Stethoscope className="w-6 h-6 text-primary" />,
  Pill: <Pill className="w-6 h-6 text-primary" />,
  Bone: <Bone className="w-6 h-6 text-primary" />,
  Eye: <Eye className="w-6 h-6 text-primary" />,
  Wind: <Wind className="w-6 h-6 text-primary" />,
  FlaskConical: <FlaskConical className="w-6 h-6 text-primary" />,
};

export default function HomePage() {
  const { data, isLoading } = useHomeData();

  const stats = data?.stats;
  const articles = data?.featuredArticles ?? [];
  const services = data?.services ?? [];
  const doctors = data?.doctors ?? [];
  const testimonials = data?.testimonials ?? [];

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="relative bg-primary overflow-hidden">
        {/* Background grid pattern */}
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "48px 48px"}} />
        </div>
        {/* Gradient orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-secondary/20 blur-3xl -translate-y-1/4 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-white/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left — Main copy */}
            <div>
              {/* USA trust badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
                <span className="text-lg leading-none">🇺🇸</span>
                <span className="text-xs font-semibold text-primary-foreground tracking-wide uppercase">USA-Based Premium Healthcare</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] mb-6">
                America's Most Trusted Care <span className="text-secondary">for Adults 40+</span>
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8 max-w-xl">
                Board-certified U.S. specialists, same-week appointments, and a care plan built entirely around you — not your insurance form.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link href="/book-appointment">
                  <Button data-testid="button-hero-book" size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold w-full sm:w-auto shadow-lg shadow-black/20">
                    Book Your Appointment
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button data-testid="button-hero-plans" size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 w-full sm:w-auto">
                    <Sparkles className="w-4 h-4 mr-2" /> View Plans — Free Trial
                  </Button>
                </Link>
              </div>

              {/* Trust signals row */}
              <div className="flex flex-wrap gap-x-5 gap-y-2.5">
                {[
                  { icon: <Shield className="w-4 h-4" />, text: "HIPAA Compliant" },
                  { icon: <CheckCircle className="w-4 h-4" />, text: "Board-Certified MDs" },
                  { icon: <Calendar className="w-4 h-4" />, text: "Same-Week Appointments" },
                  { icon: <Award className="w-4 h-4" />, text: "Insurance Accepted" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-1.5 text-primary-foreground/75 text-sm">
                    <span className="text-secondary">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Social proof card */}
            <div className="hidden lg:flex flex-col gap-4">
              {/* Rating card */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Star className="w-5 h-5 text-secondary fill-secondary" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg leading-none">4.9 / 5.0</p>
                    <p className="text-primary-foreground/60 text-xs">Average patient rating</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-2">
                  {Array.from({length: 5}).map((_,i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-primary-foreground/80 text-sm italic">
                  "HealthCare Plus changed how I think about my health. My care coordinator calls me monthly — I've never experienced anything like this in the US."
                </p>
                <p className="text-primary-foreground/50 text-xs mt-2">— Patricia L., Premium Max Member, New York</p>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "40+", label: "US Specialists", sub: "Board-certified MDs" },
                  { value: "12k+", label: "Patients Served", sub: "Across all 50 states" },
                  { value: "98%", label: "Satisfaction Rate", sub: "Verified reviews" },
                  { value: "<48h", label: "Avg. Wait Time", sub: "From booking to visit" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/8 border border-white/15 rounded-xl p-4">
                    <p className="font-serif text-2xl font-bold text-white">{s.value}</p>
                    <p className="text-sm font-medium text-primary-foreground/90">{s.label}</p>
                    <p className="text-xs text-primary-foreground/50 mt-0.5">{s.sub}</p>
                  </div>
                ))}
              </div>

              {/* USA coverage badge */}
              <div className="bg-secondary/20 border border-secondary/30 rounded-xl p-4 flex items-center gap-3">
                <span className="text-2xl">🇺🇸</span>
                <div>
                  <p className="text-white font-semibold text-sm">Serving patients nationwide</p>
                  <p className="text-primary-foreground/60 text-xs">New York · Los Angeles · Chicago · Houston · Phoenix · and all 50 states</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoading && !stats ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="text-center space-y-2">
                  <Skeleton className="h-10 w-24 mx-auto" />
                  <Skeleton className="h-4 w-32 mx-auto" />
                </div>
              ))
            ) : (
              [
                { value: `${(((stats?.totalPatients ?? 0)) / 1000).toFixed(0)}k+`, label: "Patients Served", icon: <Users className="w-5 h-5" /> },
                { value: `${stats?.totalDoctors ?? 0}+`, label: "Specialist Doctors", icon: <Award className="w-5 h-5" /> },
                { value: `${stats?.yearsOfExperience ?? 0}+`, label: "Years of Excellence", icon: <TrendingUp className="w-5 h-5" /> },
                { value: `${stats?.satisfactionRate ?? 0}%`, label: "Patient Satisfaction", icon: <Star className="w-5 h-5" /> },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="flex justify-center mb-2 text-secondary">{stat.icon}</div>
                  <div className="font-serif text-4xl font-semibold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/5">Our Services</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">Comprehensive Care for Every Need</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">From preventive screenings to specialized treatment — everything under one trusted roof.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading && services.length === 0
              ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)
              : services.map((service) => (
                  <Card key={service.id} className="p-6 hover:shadow-md transition-shadow group">
                    <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-4 group-hover:bg-primary/12 transition-colors">
                      {iconMap[service.icon] ?? <Heart className="w-6 h-6 text-primary" />}
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{service.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{service.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="bg-muted px-2 py-0.5 rounded-full">{service.duration} min</span>
                      {service.isPremium && <span className="bg-secondary/15 text-secondary px-2 py-0.5 rounded-full font-medium">Premium</span>}
                    </div>
                  </Card>
                ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                View All Services <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/5">Our Team</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">Meet Our Specialists</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Board-certified physicians with decades of experience in adult medicine.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {isLoading && doctors.length === 0
              ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)
              : doctors.map((doctor) => (
                  <Card key={doctor.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
                    <div className="aspect-[4/3] overflow-hidden">
                      <LazyImage
                        src={doctor.imageUrl}
                        alt={doctor.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        fallback={`https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=1a3a5c&color=fff&size=400`}
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-lg text-foreground">{doctor.name}</h3>
                      <p className="text-secondary text-sm font-medium mb-2">{doctor.specialty}</p>
                      <div className="flex items-center gap-1 mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < Math.round(doctor.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">{doctor.rating.toFixed(1)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{doctor.yearsExperience} years experience</p>
                    </div>
                  </Card>
                ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/doctors">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                View All Doctors <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-primary/5">Health Education</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">Latest Health Insights</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Evidence-based health tips and medical insights from our team of specialists.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {isLoading && articles.length === 0
              ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)
              : articles.map((article) => (
                  <Link key={article.id} href={`/articles/${article.id}`}>
                    <Card className="overflow-hidden group hover:shadow-lg transition-shadow h-full">
                      <div className="aspect-video overflow-hidden">
                        <LazyImage
                          src={article.imageUrl}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          fallback="https://placehold.co/600x400/1a3a5c/ffffff?text=Health+Article"
                        />
                      </div>
                      <div className="p-5">
                        <Badge variant="secondary" className="mb-3 text-xs">{article.category}</Badge>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">{article.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{article.summary}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{article.author}</span>
                          <span>{article.readingMinutes} min read</span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/articles">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                View All Articles <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Membership Plans
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">Healthcare Built Around You</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Start free or go all-in — every plan gives you access to our world-class medical team.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl border-2 p-7 flex flex-col relative ${
                  pkg.highlight
                    ? "border-primary bg-primary text-white shadow-xl shadow-primary/20"
                    : pkg.id === "premium-max"
                    ? "border-secondary/30 bg-secondary/5"
                    : "border-border bg-muted/30"
                }`}
              >
                {pkg.badge && (
                  <span className={`absolute -top-3 left-6 text-xs font-bold px-3 py-1 rounded-full ${pkg.highlight ? "bg-secondary text-white" : "bg-secondary text-white"}`}>
                    {pkg.badge}
                  </span>
                )}
                <div className="mb-5">
                  <h3 className={`font-serif text-xl font-semibold mb-1 ${pkg.highlight ? "text-white" : "text-foreground"}`}>{pkg.name}</h3>
                  <div className="flex items-end gap-1 mb-2">
                    <span className={`font-serif text-3xl font-bold ${pkg.highlight ? "text-white" : "text-foreground"}`}>{pkg.priceLabel}</span>
                    {pkg.period && <span className={`pb-0.5 text-sm ${pkg.highlight ? "text-white/70" : "text-muted-foreground"}`}>{pkg.period}</span>}
                  </div>
                  <p className={`text-sm ${pkg.highlight ? "text-white/80" : "text-muted-foreground"}`}>{pkg.tagline}</p>
                </div>
                <ul className="space-y-2 mb-7 flex-1">
                  {pkg.features.slice(0, 5).map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-sm ${pkg.highlight ? "text-white/90" : "text-foreground/80"}`}>
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.highlight ? "text-secondary" : pkg.id === "premium-max" ? "text-secondary" : "text-green-600"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={pkg.href}>
                  <Button className={`w-full ${
                    pkg.highlight
                      ? "bg-white text-primary hover:bg-white/90"
                      : pkg.id === "premium-max"
                      ? "bg-secondary hover:bg-secondary/90 text-white"
                      : "bg-primary hover:bg-primary/90 text-white"
                  }`}>
                    {pkg.cta} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/pricing">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                Compare All Plans in Detail <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-3 text-primary border-primary/30 bg-white">Patient Stories</Badge>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-foreground mb-4">What Our Patients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {isLoading && testimonials.length === 0
              ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)
              : testimonials.map((t) => (
                  <Card key={t.id} className="p-6 bg-white">
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.round(t.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                      ))}
                    </div>
                    <p className="text-foreground/80 text-sm leading-relaxed mb-5 italic">"{t.comment}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                        {t.patientName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{t.patientName}, {t.age}</div>
                        <div className="text-xs text-muted-foreground">{t.condition}</div>
                      </div>
                    </div>
                  </Card>
                ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-white mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join thousands of patients who trust HealthCare Plus. Start with our free trial — no credit card required.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/book-appointment">
              <Button size="lg" className="bg-white text-secondary hover:bg-white/90 font-semibold">
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
                <Sparkles className="w-4 h-4 mr-2" /> View All Plans
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
