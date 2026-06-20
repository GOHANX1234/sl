import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  _id: { type: Number },
  patientName: { type: String, required: true },
  patientEmail: { type: String, required: true },
  patientPhone: { type: String, required: true },
  patientAge: { type: Number, default: null },
  doctorId: { type: Number, required: true },
  serviceId: { type: Number, required: true },
  appointmentDate: { type: String, required: true },
  appointmentTime: { type: String, required: true },
  status: { type: String, default: "pending" },
  notes: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

export const AppointmentModel = mongoose.models["Appointment"] ?? mongoose.model("Appointment", appointmentSchema);
