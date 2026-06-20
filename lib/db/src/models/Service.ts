import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  _id: { type: Number },
  name: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  duration: { type: Number, default: 30 },
  category: { type: String, required: true },
  isPremium: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export const ServiceModel = mongoose.models["Service"] ?? mongoose.model("Service", serviceSchema);
