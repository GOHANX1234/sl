import { Router, type IRouter } from "express";
import { ArticleModel, DoctorModel, ServiceModel, TestimonialModel, AppointmentModel } from "@workspace/db";

const router: IRouter = Router();

router.get("/home-data", async (_req, res): Promise<void> => {
  const [featured, services, doctors, testimonials, appointmentCount, doctorCount] = await Promise.all([
    ArticleModel.find({ featured: true }).sort({ publishedAt: -1 }).limit(3),
    ServiceModel.find().sort({ name: 1 }).limit(6),
    DoctorModel.find().sort({ name: 1 }).limit(3),
    TestimonialModel.find().sort({ _id: 1 }).limit(3),
    AppointmentModel.countDocuments(),
    DoctorModel.countDocuments(),
  ]);

  res.json({
    stats: {
      totalPatients: 12847,
      totalDoctors: doctorCount,
      yearsOfExperience: 25,
      satisfactionRate: 98.5,
      totalAppointments: appointmentCount,
    },
    featuredArticles: featured.map((a) => ({
      id: a._id,
      title: a.title,
      summary: a.summary,
      content: a.content,
      category: a.category,
      imageUrl: a.imageUrl,
      author: a.author,
      publishedAt: a.publishedAt instanceof Date ? a.publishedAt.toISOString() : a.publishedAt,
      featured: a.featured,
      readingMinutes: a.readingMinutes,
      tags: a.tags ?? [],
    })),
    services: services.map((s) => ({
      id: s._id,
      name: s.name,
      description: s.description,
      icon: s.icon,
      duration: s.duration,
      category: s.category,
      isPremium: s.isPremium,
    })),
    doctors: doctors.map((d) => ({
      id: d._id,
      name: d.name,
      specialty: d.specialty,
      bio: d.bio,
      imageUrl: d.imageUrl,
      yearsExperience: d.yearsExperience,
      rating: d.rating,
      qualifications: d.qualifications ?? [],
      availableDays: d.availableDays ?? [],
    })),
    testimonials: testimonials.map((t) => ({
      id: t._id,
      patientName: t.patientName,
      age: t.age,
      rating: t.rating,
      comment: t.comment,
      condition: t.condition,
      date: t.date,
      avatarUrl: t.avatarUrl ?? null,
    })),
  });
});

export default router;
