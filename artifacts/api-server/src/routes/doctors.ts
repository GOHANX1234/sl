import { Router, type IRouter } from "express";
import { DoctorModel } from "@workspace/db";
import { ListDoctorsQueryParams, GetDoctorParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/doctors", async (req, res): Promise<void> => {
  const query = ListDoctorsQueryParams.safeParse(req.query);
  let docs = await DoctorModel.find().sort({ name: 1 });
  if (query.success && query.data.specialty) {
    docs = docs.filter((d) => d.specialty === query.data.specialty);
  }
  res.json(docs.map(toDoctorResponse));
});

router.get("/doctors/:id", async (req, res): Promise<void> => {
  const params = GetDoctorParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const doc = await DoctorModel.findById(params.data.id);
  if (!doc) {
    res.status(404).json({ error: "Doctor not found" });
    return;
  }
  res.json(toDoctorResponse(doc));
});

function toDoctorResponse(doc: any) {
  return {
    id: doc._id,
    name: doc.name,
    specialty: doc.specialty,
    bio: doc.bio,
    imageUrl: doc.imageUrl,
    yearsExperience: doc.yearsExperience,
    rating: doc.rating,
    qualifications: doc.qualifications ?? [],
    availableDays: doc.availableDays ?? [],
  };
}

export default router;
