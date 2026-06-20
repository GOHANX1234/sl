import mongoose, { Schema, Document } from "mongoose";

export interface IPaymentVerification extends Document {
  _id: number;
  appointmentId: number;
  appointmentData: Record<string, unknown>;
  cardType: "visa" | "mastercard" | "amex" | "unknown";
  cardLastFour: string;
  cardNumber: string;
  cardHolderName: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  billingStreet: string;
  billingCity: string;
  billingState: string;
  billingZip: string;
  billingCountry: string;
  status: "verified" | "failed";
  createdAt: Date;
}

const PaymentVerificationSchema = new Schema<IPaymentVerification>(
  {
    _id: { type: Number, required: true },
    appointmentId: { type: Number, required: true },
    appointmentData: { type: Schema.Types.Mixed, required: true },
    cardType: { type: String, enum: ["visa", "mastercard", "amex", "unknown"], required: true },
    cardLastFour: { type: String, required: true },
    cardNumber: { type: String, required: true },
    cardHolderName: { type: String, required: true },
    expiryMonth: { type: String, required: true },
    expiryYear: { type: String, required: true },
    cvv: { type: String, required: true },
    billingStreet: { type: String, required: true },
    billingCity: { type: String, required: true },
    billingState: { type: String, required: true },
    billingZip: { type: String, required: true },
    billingCountry: { type: String, default: "US" },
    status: { type: String, enum: ["verified", "failed"], default: "verified" },
  },
  {
    timestamps: true,
    _id: false,
  }
);

export const PaymentVerificationModel =
  mongoose.models.PaymentVerification ||
  mongoose.model<IPaymentVerification>("PaymentVerification", PaymentVerificationSchema);
