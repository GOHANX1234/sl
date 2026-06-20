import { Router, type IRouter } from "express";
import { AppointmentModel, DoctorModel } from "@workspace/db";

const router: IRouter = Router();

router.get("/stats/overview", async (_req, res): Promise<void> => {
  const [doctorCount, appointmentCount] = await Promise.all([
    DoctorModel.countDocuments(),
    AppointmentModel.countDocuments(),
  ]);
  res.json({
    totalPatients: 12847,
    totalDoctors: doctorCount,
    yearsOfExperience: 25,
    satisfactionRate: 98.5,
    totalAppointments: appointmentCount,
  });
});

export default router;
