import { Router, type IRouter } from "express";
import { AppointmentModel, nextId } from "@workspace/db";
import {
  CreateAppointmentBody,
  GetAppointmentParams,
  UpdateAppointmentParams,
  UpdateAppointmentBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/appointments", async (_req, res): Promise<void> => {
  const docs = await AppointmentModel.find().sort({ createdAt: -1 });
  res.json(docs.map(toAppointmentResponse));
});

router.post("/appointments", async (req, res): Promise<void> => {
  const parsed = CreateAppointmentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const id = await nextId("appointments");
  const doc = await new AppointmentModel({
    _id: id,
    ...parsed.data,
    status: "pending",
  }).save();
  res.status(201).json(toAppointmentResponse(doc));
});

router.get("/appointments/:id", async (req, res): Promise<void> => {
  const params = GetAppointmentParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const doc = await AppointmentModel.findById(params.data.id);
  if (!doc) {
    res.status(404).json({ error: "Appointment not found" });
    return;
  }
  res.json(toAppointmentResponse(doc));
});

router.patch("/appointments/:id", async (req, res): Promise<void> => {
  const params = UpdateAppointmentParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateAppointmentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const doc = await AppointmentModel.findByIdAndUpdate(
    params.data.id,
    { $set: parsed.data },
    { new: true }
  );
  if (!doc) {
    res.status(404).json({ error: "Appointment not found" });
    return;
  }
  res.json(toAppointmentResponse(doc));
});

function toAppointmentResponse(doc: any) {
  return {
    id: doc._id,
    patientName: doc.patientName,
    patientEmail: doc.patientEmail,
    patientPhone: doc.patientPhone,
    patientAge: doc.patientAge ?? null,
    doctorId: doc.doctorId,
    serviceId: doc.serviceId,
    appointmentDate: doc.appointmentDate,
    appointmentTime: doc.appointmentTime,
    status: doc.status,
    notes: doc.notes ?? null,
    createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : doc.createdAt,
  };
}

export default router;
