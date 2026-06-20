import { useState } from "react";
import { Link } from "wouter";
import {
  Clock,
  Heart, Activity, Brain, Droplets, TrendingUp, Sun, Leaf, Zap, Shield, Apple, Moon, ClipboardCheck,
  Stethoscope, Pill, Bone, Eye, Wind, FlaskConical,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useListServices } from "@workspace/api-client-react";
import PackageCTA from "@/components/PackageCTA";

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

export default function ServicesPage() {
  const { data: services, isLoading } = useListServices();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(services?.map((s) => s.category) ?? []))];
  const filtered = selectedCategory === "all" ? (services ?? []) : (services ?? []).filter((s) => s.category === selectedCategory);

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">Our Services</Badge>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-white mb-4">Comprehensive Healthcare Services</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl">From routine wellness checks to advanced specialist care — all under one trusted practice.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              data-testid={`filter-category-${cat}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service) => (
              <Card key={service.id} data-testid={`card-service-${service.id}`} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/8 flex items-center justify-center">
                    {iconMap[service.icon] ?? <Heart className="w-6 h-6 text-primary" />}
                  </div>
                  {service.isPremium && (
                    <Badge className="bg-secondary/15 text-secondary border-secondary/20">Premium</Badge>
                  )}
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{service.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    {service.duration} minutes
                  </div>
                  <span className="text-xs capitalize text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{service.category}</span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <PackageCTA
        title="Services unlock based on your plan"
        subtitle="Start free with 3 core services, or upgrade to Premium / Max to access all specialist care."
      />
    </div>
  );
}
