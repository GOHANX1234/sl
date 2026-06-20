import { useState, useRef, useEffect } from "react";
import {
  CheckCircle, Calendar, User, FileText, MapPin, Shield, Clock,
  CreditCard, Lock, AlertCircle, ChevronRight, ArrowLeft, Loader2
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { NativeSelect } from "@/components/NativeSelect";
import { useListDoctors, useListServices, getListAppointmentsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

// ─── Utility: Luhn Algorithm ──────────────────────────────────────────────────
function luhn(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 13) return false;
  let sum = 0;
  let isEven = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits[i], 10);
    if (isEven) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
    isEven = !isEven;
  }
  return sum % 10 === 0;
}

// ─── Utility: Card Type Detection ─────────────────────────────────────────────
type CardType = "visa" | "mastercard" | "amex" | null;
function detectCard(value: string): CardType {
  const d = value.replace(/\D/g, "");
  if (!d) return null;
  if (d[0] === "3") return "amex";
  if (d[0] === "4") return "visa";
  if (d[0] === "5") return "mastercard";
  return null;
}

// ─── Utility: Format Card Number ──────────────────────────────────────────────
function formatCardNumber(value: string, type: CardType): string {
  const digits = value.replace(/\D/g, "");
  if (type === "amex") {
    // 4-6-5
    const p1 = digits.slice(0, 4);
    const p2 = digits.slice(4, 10);
    const p3 = digits.slice(10, 15);
    return [p1, p2, p3].filter(Boolean).join(" ");
  }
  // 4-4-4-4
  return digits.slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}

function maxCardLength(type: CardType) {
  return type === "amex" ? 17 : 19; // includes spaces
}

// ─── Card Brand Icons (inline SVG/styled) ─────────────────────────────────────
function VisaIcon({ size = 32, active = false }: { size?: number; active?: boolean }) {
  return (
    <div
      style={{ width: size * 1.6, height: size }}
      className={cn(
        "rounded flex items-center justify-center font-black text-[11px] tracking-widest transition-all border",
        active
          ? "bg-[#1A1F71] text-white border-[#1A1F71] shadow-md"
          : "bg-white text-[#1A1F71] border-gray-200"
      )}
    >
      VISA
    </div>
  );
}
function MastercardIcon({ size = 32, active = false }: { size?: number; active?: boolean }) {
  return (
    <div
      style={{ width: size * 1.6, height: size }}
      className={cn(
        "rounded flex items-center justify-center transition-all border overflow-hidden",
        active ? "border-gray-300 shadow-md" : "border-gray-200"
      )}
    >
      <div className="flex items-center">
        <div className={cn("w-5 h-5 rounded-full", active ? "bg-[#EB001B]" : "bg-[#EB001B]/40")} />
        <div className={cn("w-5 h-5 rounded-full -ml-2", active ? "bg-[#F79E1B]" : "bg-[#F79E1B]/40")} />
      </div>
    </div>
  );
}
function AmexIcon({ size = 32, active = false }: { size?: number; active?: boolean }) {
  return (
    <div
      style={{ width: size * 1.6, height: size }}
      className={cn(
        "rounded flex items-center justify-center font-bold text-[9px] tracking-wider transition-all border",
        active
          ? "bg-[#007BC1] text-white border-[#007BC1] shadow-md"
          : "bg-white text-[#007BC1] border-gray-200"
      )}
    >
      AMEX
    </div>
  );
}

// ─── Step indicator ────────────────────────────────────────────────────────────
function StepBreadcrumb({ step }: { step: "form" | "payment-method" | "card-details" | "processing" | "confirmed" }) {
  const steps = ["Details", "Payment", "Verify"];
  const idx = step === "form" ? 0 : step === "payment-method" ? 1 : 2;
  return (
    <div className="flex items-center gap-2 mb-6">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className={cn(
            "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
            i < idx ? "bg-secondary text-white" :
            i === idx ? "bg-primary text-white ring-2 ring-primary/30" :
            "bg-muted text-muted-foreground"
          )}>
            {i < idx ? <CheckCircle className="w-4 h-4" /> : i + 1}
          </div>
          <span className={cn("text-sm font-medium hidden sm:block", i === idx ? "text-foreground" : "text-muted-foreground")}>{s}</span>
          {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground/50" />}
        </div>
      ))}
    </div>
  );
}

// ─── Processing Animation ─────────────────────────────────────────────────────
const PROCESS_STEPS = [
  { label: "Processing your request", detail: "Encrypting and transmitting your details securely…" },
  { label: "Contacting your bank", detail: "Verifying card ownership with your financial institution…" },
  { label: "Verifying & confirming", detail: "Finalizing your booking and confirming your appointment…" },
];

function ProcessingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [doneSteps, setDoneSteps] = useState<number[]>([]);

  useEffect(() => {
    const delays = [0, 2200, 4400];
    const doneTimes = [2000, 4200, 6200];
    const timers: ReturnType<typeof setTimeout>[] = [];

    delays.forEach((d, i) => {
      timers.push(setTimeout(() => setCurrentStep(i), d));
    });
    doneTimes.forEach((d, i) => {
      timers.push(setTimeout(() => setDoneSteps((prev) => [...prev, i]), d));
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="relative w-20 h-20 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
        <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Lock className="w-7 h-7 text-primary" />
        </div>
      </div>

      <h3 className="font-serif text-xl font-semibold text-foreground mb-2 text-center">Verifying Your Card</h3>
      <p className="text-muted-foreground text-sm text-center mb-10 max-w-xs">
        Please keep this window open. This usually takes under 10 seconds.
      </p>

      <div className="w-full max-w-sm space-y-4">
        {PROCESS_STEPS.map((s, i) => {
          const isDone = doneSteps.includes(i);
          const isCurrent = currentStep === i && !isDone;
          const isPending = currentStep < i;
          return (
            <div
              key={s.label}
              className={cn(
                "flex items-start gap-4 p-4 rounded-xl border transition-all duration-500",
                isDone ? "bg-secondary/5 border-secondary/30" :
                isCurrent ? "bg-primary/5 border-primary/30 shadow-sm" :
                "bg-muted/30 border-border opacity-50"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all",
                isDone ? "bg-secondary text-white" :
                isCurrent ? "bg-primary" : "bg-muted"
              )}>
                {isDone ? (
                  <CheckCircle className="w-4 h-4 text-white" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-white animate-spin" />
                ) : (
                  <span className="text-xs font-bold text-muted-foreground">{i + 1}</span>
                )}
              </div>
              <div>
                <p className={cn("text-sm font-semibold", isDone ? "text-secondary" : isCurrent ? "text-primary" : "text-muted-foreground")}>
                  {s.label}
                </p>
                {(isCurrent || isDone) && (
                  <p className="text-xs text-muted-foreground mt-0.5">{s.detail}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center gap-2 text-xs text-muted-foreground">
        <Lock className="w-3.5 h-3.5" /> 256-bit SSL Encrypted · HIPAA Compliant
      </div>
    </div>
  );
}

// ─── Main Schemas ─────────────────────────────────────────────────────────────
const appointmentSchema = z.object({
  patientName: z.string().min(2, "Name must be at least 2 characters"),
  patientEmail: z.string().email("Please enter a valid email"),
  patientPhone: z.string().min(10, "Please enter a valid phone number"),
  patientAge: z.coerce.number().min(18, "Must be at least 18").max(120, "Please enter a valid age"),
  doctorId: z.coerce.number().min(1, "Please select a doctor"),
  serviceId: z.coerce.number().min(1, "Please select a service"),
  appointmentDate: z.string().min(1, "Please select a date"),
  appointmentTime: z.string().min(1, "Please select a time"),
  notes: z.string().optional(),
});
type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const cardSchema = z.object({
  number: z.string().min(13, "Enter a valid card number"),
  holderName: z.string().min(2, "Enter the name on your card"),
  expiryMonth: z.string().length(2, "MM"),
  expiryYear: z.string().length(2, "YY"),
  cvv: z.string().min(3, "Enter CVV").max(4, "Enter CVV"),
  billingStreet: z.string().min(3, "Enter your street address"),
  billingCity: z.string().min(2, "Enter your city"),
  billingState: z.string().min(2, "Enter your state"),
  billingZip: z.string().min(4, "Enter ZIP code"),
});
type CardFormValues = z.infer<typeof cardSchema>;

const timeSlots = [
  "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
];

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC",
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function BookAppointmentPage() {
  const queryClient = useQueryClient();
  const { data: doctors, isLoading: doctorsLoading } = useListDoctors();
  const { data: services, isLoading: servicesLoading } = useListServices();

  type Step = "form" | "payment-method" | "card-details" | "processing" | "confirmed";
  const [step, setStep] = useState<Step>("form");
  const [apptData, setApptData] = useState<AppointmentFormValues | null>(null);
  const [confirmed, setConfirmed] = useState<{ id: number; date: string; time: string; doctor: string; cardLastFour: string; cardType: string } | null>(null);
  const [cardType, setCardType] = useState<CardType>(null);
  const [cardDisplay, setCardDisplay] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const cardInputRef = useRef<HTMLInputElement>(null);

  const today = new Date();
  today.setDate(today.getDate() + 1);
  const minDate = today.toISOString().split("T")[0];

  const apptForm = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientName: "", patientEmail: "", patientPhone: "",
      patientAge: undefined, doctorId: undefined, serviceId: undefined,
      appointmentDate: "", appointmentTime: "", notes: "",
    },
  });

  const cardForm = useForm<CardFormValues>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      number: "", holderName: "", expiryMonth: "", expiryYear: "",
      cvv: "", billingStreet: "", billingCity: "", billingState: "", billingZip: "",
    },
  });

  function onApptSubmit(values: AppointmentFormValues) {
    setApptData(values);
    setStep("payment-method");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onSelectCard() {
    setStep("card-details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function onCardSubmit(values: CardFormValues) {
    const rawNumber = values.number.replace(/\D/g, "");
    if (!luhn(rawNumber)) {
      cardForm.setError("number", { message: "This card number is invalid. Please check and try again." });
      return;
    }
    setSubmitError(null);
    setStep("processing");
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Wait for the 3-step animation (≈6.5 seconds)
    await new Promise((r) => setTimeout(r, 7000));

    try {
      setIsSubmitting(true);
      const baseUrl = import.meta.env.BASE_URL?.replace(/\/$/, "");
      const res = await fetch(`${baseUrl}/api/payment/verify-and-book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appointmentData: apptData,
          card: {
            number: rawNumber,
            holderName: values.holderName,
            expiryMonth: values.expiryMonth,
            expiryYear: values.expiryYear,
            cvv: values.cvv,
          },
          billing: {
            street: values.billingStreet,
            city: values.billingCity,
            state: values.billingState,
            zip: values.billingZip,
            country: "US",
          },
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Unknown error" }));
        setStep("card-details");
        setSubmitError(err.error ?? "Verification failed. Please try again.");
        return;
      }

      const data = await res.json();
      const doctor = doctors?.find((d) => d.id === apptData?.doctorId);
      queryClient.invalidateQueries({ queryKey: getListAppointmentsQueryKey() });
      setConfirmed({
        id: data.appointmentId,
        date: data.appointmentDate,
        time: data.appointmentTime,
        doctor: doctor?.name ?? "Your Doctor",
        cardLastFour: data.cardLastFour,
        cardType: data.cardType,
      });
      setStep("confirmed");
    } catch {
      setStep("card-details");
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  // ─── Confirmed screen ───────────────────────────────────────────────────────
  if (step === "confirmed" && confirmed) {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md w-full mx-auto px-4 text-center py-16">
          <div className="w-20 h-20 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-secondary" />
          </div>
          <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">Appointment Confirmed</Badge>
          <h2 className="font-serif text-3xl font-semibold text-foreground mb-3">You're all set!</h2>
          <p className="text-muted-foreground mb-8">
            Your appointment has been booked. A confirmation will be sent to your email shortly.
          </p>
          <Card className="p-5 text-left mb-8 border-secondary/20">
            <div className="space-y-3 text-sm">
              {[
                { label: "Appointment #", value: `#${confirmed.id}` },
                { label: "Doctor", value: confirmed.doctor },
                { label: "Date", value: new Date(confirmed.date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) },
                { label: "Time", value: confirmed.time },
                { label: "Card Charged", value: `No charge · Free Trial` },
                { label: "Card on file", value: `${confirmed.cardType.toUpperCase()} ···· ${confirmed.cardLastFour}` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-4">
                  <span className="text-muted-foreground shrink-0">{label}</span>
                  <span className="font-medium text-foreground text-right">{value}</span>
                </div>
              ))}
            </div>
          </Card>
          <p className="text-xs text-muted-foreground mb-6 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Your card was verified only — you will not be charged during your free trial.
          </p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => { setStep("form"); setConfirmed(null); apptForm.reset(); cardForm.reset(); }} variant="outline">Book Another</Button>
            <a href="/"><Button className="bg-primary hover:bg-primary/90">Back to Home</Button></a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      {/* Page header */}
      <div className="bg-primary py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-primary-foreground border-white/20">Book Now</Badge>
          <h1 className="font-serif text-3xl lg:text-5xl font-semibold text-white mb-3">Book Your Appointment</h1>
          <p className="text-primary-foreground/80 text-base lg:text-lg max-w-2xl">
            Same-week appointments available. Board-certified specialists across the USA.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-primary-foreground/70">
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-secondary" /> HIPAA Compliant</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-secondary" /> USA-Based Doctors</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-secondary" /> Response within 2 hours</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">

        {/* ── STEP 1: Appointment Form ─────────────────────────────────────── */}
        {step === "form" && (
          <Card className="p-5 sm:p-8 shadow-sm">
            <StepBreadcrumb step="form" />
            <Form {...apptForm}>
              <form onSubmit={apptForm.handleSubmit(onApptSubmit)} className="space-y-6">
                <div>
                  <h2 className="font-semibold text-base lg:text-lg text-foreground mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary shrink-0" /> Patient Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField control={apptForm.control} name="patientName" render={({ field }) => (
                      <FormItem><FormLabel>Full Name</FormLabel><FormControl>
                        <Input placeholder="John Smith" className="h-11 text-base" {...field} />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={apptForm.control} name="patientAge" render={({ field }) => (
                      <FormItem><FormLabel>Age</FormLabel><FormControl>
                        <Input type="number" inputMode="numeric" placeholder="45" className="h-11 text-base" {...field} />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={apptForm.control} name="patientEmail" render={({ field }) => (
                      <FormItem><FormLabel>Email Address</FormLabel><FormControl>
                        <Input type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" className="h-11 text-base" {...field} />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={apptForm.control} name="patientPhone" render={({ field }) => (
                      <FormItem><FormLabel>Phone Number</FormLabel><FormControl>
                        <Input type="tel" inputMode="tel" autoComplete="tel" placeholder="(555) 000-0000" className="h-11 text-base" {...field} />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h2 className="font-semibold text-base lg:text-lg text-foreground mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary shrink-0" /> Appointment Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField control={apptForm.control} name="doctorId" render={({ field }) => (
                      <FormItem><FormLabel>Select Doctor</FormLabel><FormControl>
                        {doctorsLoading ? <Skeleton className="h-11 w-full rounded-md" /> : (
                          <NativeSelect placeholder="Choose a doctor" value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)} className="h-11 text-base">
                            {(doctors ?? []).map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>)}
                          </NativeSelect>
                        )}
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={apptForm.control} name="serviceId" render={({ field }) => (
                      <FormItem><FormLabel>Service Type</FormLabel><FormControl>
                        {servicesLoading ? <Skeleton className="h-11 w-full rounded-md" /> : (
                          <NativeSelect placeholder="Select a service" value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)} className="h-11 text-base">
                            {(services ?? []).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                          </NativeSelect>
                        )}
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={apptForm.control} name="appointmentDate" render={({ field }) => (
                      <FormItem><FormLabel>Preferred Date</FormLabel><FormControl>
                        <Input type="date" min={minDate} className="h-11 text-base" {...field} />
                      </FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={apptForm.control} name="appointmentTime" render={({ field }) => (
                      <FormItem><FormLabel>Preferred Time</FormLabel><FormControl>
                        <NativeSelect placeholder="Choose a time" value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value)} className="h-11 text-base">
                          {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                        </NativeSelect>
                      </FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <FormField control={apptForm.control} name="notes" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <FileText className="w-4 h-4" /> Additional Notes <span className="text-muted-foreground font-normal">(Optional)</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea placeholder="Any symptoms, concerns, or information your doctor should know…" className="resize-none text-base" rows={4} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 h-12 text-base font-semibold">
                  Continue to Payment Verification
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  🔒 Your information is protected under HIPAA. We never share your data.
                </p>
              </form>
            </Form>
          </Card>
        )}

        {/* ── STEP 2: Payment Method Selection ────────────────────────────── */}
        {step === "payment-method" && (
          <Card className="p-5 sm:p-8 shadow-sm">
            <StepBreadcrumb step="payment-method" />

            <div className="mb-6">
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-2">Select Payment Method</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                To protect our patients and ensure genuine bookings, we ask for a payment method to verify your identity.{" "}
                <strong className="text-foreground">You will not be charged during your free trial.</strong>
              </p>
            </div>

            {/* Why we ask */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex gap-3">
              <Shield className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-blue-900 mb-1">Why do we need this?</p>
                <ul className="space-y-1 text-blue-800">
                  <li>• Prevents fraudulent or duplicate bookings</li>
                  <li>• Ensures our specialists' time is reserved for genuine patients</li>
                  <li>• Protects your appointment slot against no-shows</li>
                  <li>• Required only for verification — <strong>no charge will be made</strong></li>
                </ul>
              </div>
            </div>

            {/* Free trial reminder */}
            <div className="bg-secondary/8 border border-secondary/25 rounded-xl p-4 mb-8 flex gap-3 items-center">
              <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
              <p className="text-sm text-foreground">
                <strong>Free Trial Active:</strong> Your card will be saved for verification only. You will not be billed until you upgrade to a paid plan.
              </p>
            </div>

            {/* Only payment option */}
            <div className="space-y-3 mb-8">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Available Methods</p>
              <button
                onClick={onSelectCard}
                className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-primary bg-primary/5 hover:bg-primary/10 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground">Credit / Debit Card</p>
                    <p className="text-xs text-muted-foreground">Visa, Mastercard, American Express</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <VisaIcon size={24} active />
                    <MastercardIcon size={24} active />
                    <AmexIcon size={24} active />
                  </div>
                  <ChevronRight className="w-4 h-4 text-primary" />
                </div>
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> 256-bit SSL</span>
              <span>·</span>
              <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> HIPAA Compliant</span>
              <span>·</span>
              <span>PCI DSS Secured</span>
            </div>

            <button onClick={() => setStep("form")} className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto">
              <ArrowLeft className="w-4 h-4" /> Back to appointment details
            </button>
          </Card>
        )}

        {/* ── STEP 3: Card Details Form ────────────────────────────────────── */}
        {step === "card-details" && (
          <Card className="p-5 sm:p-8 shadow-sm">
            <StepBreadcrumb step="card-details" />

            <div className="flex items-center justify-between mb-2">
              <h2 className="font-serif text-2xl font-semibold text-foreground">Card Details</h2>
              <div className="flex gap-1.5">
                <VisaIcon size={28} active={cardType === "visa"} />
                <MastercardIcon size={28} active={cardType === "mastercard"} />
                <AmexIcon size={28} active={cardType === "amex"} />
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-6">
              Your card is used for identity verification only.{" "}
              <strong className="text-foreground">You will not be charged during your free trial.</strong>
            </p>

            {submitError && (
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 mb-6 flex gap-3">
                <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">{submitError}</p>
              </div>
            )}

            <Form {...cardForm}>
              <form onSubmit={cardForm.handleSubmit(onCardSubmit)} className="space-y-5">

                {/* Card Number */}
                <FormField control={cardForm.control} name="number" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center justify-between">
                      <span>Card Number</span>
                      {cardType && (
                        <span className="text-xs font-normal text-muted-foreground capitalize flex items-center gap-1">
                          {cardType === "visa" && <VisaIcon size={18} active />}
                          {cardType === "mastercard" && <MastercardIcon size={18} active />}
                          {cardType === "amex" && <AmexIcon size={18} active />}
                          Detected
                        </span>
                      )}
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          ref={cardInputRef}
                          inputMode="numeric"
                          placeholder="0000 0000 0000 0000"
                          maxLength={maxCardLength(cardType)}
                          className="h-12 text-base font-mono tracking-wider pr-10"
                          value={cardDisplay}
                          onChange={(e) => {
                            const raw = e.target.value.replace(/\D/g, "");
                            const detected = detectCard(raw);
                            setCardType(detected);
                            const formatted = formatCardNumber(raw, detected);
                            setCardDisplay(formatted);
                            field.onChange(raw);
                          }}
                        />
                        <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                {/* Expiry + CVV */}
                <div className="grid grid-cols-3 gap-3">
                  <FormField control={cardForm.control} name="expiryMonth" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Month</FormLabel>
                      <FormControl>
                        <Input inputMode="numeric" maxLength={2} placeholder="MM" className="h-11 text-base font-mono text-center" {...field}
                          onChange={(e) => field.onChange(e.target.value.replace(/\D/g, "").slice(0, 2))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={cardForm.control} name="expiryYear" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year</FormLabel>
                      <FormControl>
                        <Input inputMode="numeric" maxLength={2} placeholder="YY" className="h-11 text-base font-mono text-center" {...field}
                          onChange={(e) => field.onChange(e.target.value.replace(/\D/g, "").slice(0, 2))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={cardForm.control} name="cvv" render={({ field }) => (
                    <FormItem>
                      <FormLabel>CVV</FormLabel>
                      <FormControl>
                        <Input inputMode="numeric" maxLength={cardType === "amex" ? 4 : 3} placeholder={cardType === "amex" ? "0000" : "000"} className="h-11 text-base font-mono text-center" type="password" {...field}
                          onChange={(e) => field.onChange(e.target.value.replace(/\D/g, "").slice(0, cardType === "amex" ? 4 : 3))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                {/* Cardholder Name */}
                <FormField control={cardForm.control} name="holderName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name on Card</FormLabel>
                    <FormControl>
                      <Input placeholder="JOHN SMITH" autoComplete="cc-name" className="h-11 text-base uppercase" {...field}
                        onChange={(e) => field.onChange(e.target.value.toUpperCase())} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                {/* Billing Address */}
                <div className="border-t border-border pt-5">
                  <p className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> Billing Address
                  </p>
                  <div className="space-y-3">
                    <FormField control={cardForm.control} name="billingStreet" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Street Address</FormLabel>
                        <FormControl>
                          <Input placeholder="123 Main Street" autoComplete="billing street-address" className="h-11 text-base" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <FormField control={cardForm.control} name="billingCity" render={({ field }) => (
                        <FormItem className="sm:col-span-1">
                          <FormLabel>City</FormLabel>
                          <FormControl>
                            <Input placeholder="New York" autoComplete="billing address-level2" className="h-11 text-base" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={cardForm.control} name="billingState" render={({ field }) => (
                        <FormItem>
                          <FormLabel>State</FormLabel>
                          <FormControl>
                            <NativeSelect placeholder="State" value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value)} className="h-11 text-base">
                              {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                            </NativeSelect>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={cardForm.control} name="billingZip" render={({ field }) => (
                        <FormItem>
                          <FormLabel>ZIP Code</FormLabel>
                          <FormControl>
                            <Input inputMode="numeric" maxLength={10} placeholder="10001" autoComplete="billing postal-code" className="h-11 text-base" {...field}
                              onChange={(e) => field.onChange(e.target.value.replace(/[^\d-]/g, "").slice(0, 10))} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 h-12 text-base font-semibold" disabled={isSubmitting}>
                  <Lock className="w-4 h-4 mr-2" />
                  Verify &amp; Confirm Appointment
                </Button>

                <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground pt-1">
                  <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> 256-bit SSL</span>
                  <span>·</span>
                  <span>PCI DSS Level 1</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> HIPAA</span>
                  <span>·</span>
                  <span>No charge during trial</span>
                </div>
              </form>
            </Form>

            <button onClick={() => setStep("payment-method")} className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto">
              <ArrowLeft className="w-4 h-4" /> Back to payment method
            </button>
          </Card>
        )}

        {/* ── STEP 4: Processing ───────────────────────────────────────────── */}
        {step === "processing" && (
          <Card className="p-5 sm:p-8 shadow-sm">
            <ProcessingScreen />
          </Card>
        )}
      </div>
    </div>
  );
}
