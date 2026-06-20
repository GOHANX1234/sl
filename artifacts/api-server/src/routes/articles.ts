import { Router, type IRouter } from "express";
import { ArticleModel } from "@workspace/db";
import { ListArticlesQueryParams, CreateArticleBody, GetArticleParams } from "@workspace/api-zod";
import { nextId } from "@workspace/db";

const router: IRouter = Router();

router.get("/articles", async (req, res): Promise<void> => {
  const query = ListArticlesQueryParams.safeParse(req.query);
  let docs = await ArticleModel.find().sort({ publishedAt: -1 });
  if (query.success && query.data.category) {
    docs = docs.filter((a) => a.category === query.data.category);
  }
  if (query.success && query.data.limit) {
    docs = docs.slice(0, query.data.limit);
  }
  res.json(docs.map(toArticleResponse));
});

router.get("/articles/featured", async (_req, res): Promise<void> => {
  const docs = await ArticleModel.find({ featured: true }).sort({ publishedAt: -1 });
  res.json(docs.map(toArticleResponse));
});

router.post("/articles", async (req, res): Promise<void> => {
  const parsed = CreateArticleBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const id = await nextId("articles");
  const doc = await new ArticleModel({
    _id: id,
    ...parsed.data,
    featured: parsed.data.featured ?? false,
    tags: parsed.data.tags ?? [],
  }).save();
  res.status(201).json(toArticleResponse(doc));
});

router.get("/articles/:id", async (req, res): Promise<void> => {
  const params = GetArticleParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const doc = await ArticleModel.findById(params.data.id);
  if (!doc) {
    res.status(404).json({ error: "Article not found" });
    return;
  }
  res.json(toArticleResponse(doc));
});

function toArticleResponse(doc: any) {
  return {
    id: doc._id,
    title: doc.title,
    summary: doc.summary,
    content: doc.content,
    category: doc.category,
    imageUrl: doc.imageUrl,
    author: doc.author,
    publishedAt: doc.publishedAt instanceof Date ? doc.publishedAt.toISOString() : doc.publishedAt,
    featured: doc.featured,
    readingMinutes: doc.readingMinutes,
    tags: doc.tags ?? [],
  };
}

export default router;
