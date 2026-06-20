import mongoose from "mongoose";

const MONGODB_URI = "mongodb+srv://bayef85829_db_user:B19PExYFETX7O7lU@cluster0.bazlqbd.mongodb.net/cl_db?retryWrites=true&w=majority&appName=Cluster0";

let isConnected = false;

export async function connectDB(): Promise<void> {
  if (isConnected) return;
  await mongoose.connect(MONGODB_URI);
  isConnected = true;
  console.log("MongoDB connected");
}

export { DoctorModel } from "./models/Doctor";
export { ServiceModel } from "./models/Service";
export { ArticleModel } from "./models/Article";
export { AppointmentModel } from "./models/Appointment";
export { TestimonialModel } from "./models/Testimonial";
export { Counter, nextId } from "./models/Counter";
export { PaymentVerificationModel } from "./models/PaymentVerification";
