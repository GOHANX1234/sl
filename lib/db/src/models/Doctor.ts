import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  _id: { type: Number },
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  bio: { type: String, required: true },
  imageUrl: { type: String, required: true },
  yearsExperience: { type: Number, default: 0 },
  rating: { type: Number, default: 4.5 },
  qualifications: [String],
  availableDays: [String],
  createdAt: { type: Date, default: Date.now },
});

export const DoctorModel = mongoose.models["Doctor"] ?? mongoose.model("Doctor", doctorSchema);
