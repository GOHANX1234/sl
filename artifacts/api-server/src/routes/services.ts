import { Router, type IRouter } from "express";
import { ServiceModel } from "@workspace/db";

const router: IRouter = Router();

router.get("/services", async (_req, res): Promise<void> => {
  const docs = await ServiceModel.find().sort({ name: 1 });
  res.json(docs.map(toServiceResponse));
});

function toServiceResponse(doc: any) {
  return {
    id: doc._id,
    name: doc.name,
    description: doc.description,
    icon: doc.icon,
    duration: doc.duration,
    category: doc.category,
    isPremium: doc.isPremium,
  };
}

export default router;
