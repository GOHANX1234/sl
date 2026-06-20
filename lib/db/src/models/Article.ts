import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  _id: { type: Number },
  title: { type: String, required: true },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String, required: true },
  author: { type: String, required: true },
  publishedAt: { type: Date, default: Date.now },
  featured: { type: Boolean, default: false },
  readingMinutes: { type: Number, default: 5 },
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

export const ArticleModel = mongoose.models["Article"] ?? mongoose.model("Article", articleSchema);
