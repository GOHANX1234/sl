import { Router, type IRouter } from "express";
import { TestimonialModel } from "@workspace/db";

const router: IRouter = Router();

router.get("/testimonials", async (_req, res): Promise<void> => {
  const docs = await TestimonialModel.find().sort({ _id: 1 });
  res.json(docs.map(toTestimonialResponse));
});

function toTestimonialResponse(doc: any) {
  return {
    id: doc._id,
    patientName: doc.patientName,
    age: doc.age,
    rating: doc.rating,
    comment: doc.comment,
    condition: doc.condition,
    date: doc.date,
    avatarUrl: doc.avatarUrl ?? null,
  };
}

export default router;
