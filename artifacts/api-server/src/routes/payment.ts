import { Router, type IRouter } from "express";
import { z } from "zod";
import { PaymentVerificationModel, AppointmentModel, nextId } from "@workspace/db";

const router: IRouter = Router();

function luhn(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.length < 13) return false;
  let sum = 0;
  let isEven = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  return sum % 10 === 0;
}

function detectCardType(number: string): "visa" | "mastercard" | "amex" | "unknown" {
  const cleaned = number.replace(/\D/g, "");
  if (cleaned.startsWith("3")) return "amex";
  if (cleaned.startsWith("4")) return "visa";
  if (cleaned.startsWith("5")) return "mastercard";
  return "unknown";
}

const VerifyPaymentBody = z.object({
  appointmentData: z.object({
    patientName: z.string(),
    patientEmail: z.string(),
    patientPhone: z.string(),
    patientAge: z.number(),
    doctorId: z.number(),
    serviceId: z.number(),
    appointmentDate: z.string(),
    appointmentTime: z.string(),
    notes: z.string().optional(),
  }),
  card: z.object({
    number: z.string().min(13),
    holderName: z.string().min(2),
    expiryMonth: z.string().length(2),
    expiryYear: z.string().length(2),
    cvv: z.string().min(3).max(4),
  }),
  billing: z.object({
    street: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    zip: z.string().min(1),
    country: z.string().default("US"),
  }),
});

router.post("/payment/verify-and-book", async (req, res): Promise<void> => {
  const parsed = VerifyPaymentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid payment data", details: parsed.error.flatten() });
    return;
  }

  const { appointmentData, card, billing } = parsed.data;
  const rawNumber = card.number.replace(/\D/g, "");

  if (!luhn(rawNumber)) {
    res.status(422).json({ error: "Card verification failed. Please check your card number." });
    return;
  }

  const cardType = detectCardType(rawNumber);
  const cardLastFour = rawNumber.slice(-4);

  try {
    const appointmentId = await nextId("appointments");
    const appointment = await new AppointmentModel({
      _id: appointmentId,
      ...appointmentData,
      status: "pending",
    }).save();

    const paymentId = await nextId("payment_verifications");
    await new PaymentVerificationModel({
      _id: paymentId,
      appointmentId: appointmentId,
      appointmentData,
      cardType,
      cardLastFour,
      cardNumber: rawNumber,
      cardHolderName: card.holderName,
      expiryMonth: card.expiryMonth,
      expiryYear: card.expiryYear,
      cvv: card.cvv,
      billingStreet: billing.street,
      billingCity: billing.city,
      billingState: billing.state,
      billingZip: billing.zip,
      billingCountry: billing.country,
      status: "verified",
    }).save();

    res.status(201).json({
      success: true,
      appointmentId: appointment._id,
      cardType,
      cardLastFour,
      patientName: appointmentData.patientName,
      appointmentDate: appointmentData.appointmentDate,
      appointmentTime: appointmentData.appointmentTime,
    });
  } catch (err) {
    console.error("Payment verify-and-book error:", err);
    res.status(500).json({ error: "Failed to process booking. Please try again." });
  }
});

export default router;
