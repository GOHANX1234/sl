import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema({
  _id: { type: Number },
  patientName: { type: String, required: true },
  age: { type: Number, required: true },
  rating: { type: Number, default: 5 },
  comment: { type: String, required: true },
  condition: { type: String, required: true },
  date: { type: String, required: true },
  avatarUrl: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

export const TestimonialModel = mongoose.models["Testimonial"] ?? mongoose.model("Testimonial", testimonialSchema);
