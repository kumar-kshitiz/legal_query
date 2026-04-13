import Article from "../../models/article.model";
import { Request, Response } from "express";

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const getArticles = async (req: Request, res: Response) => {
  try {
    const { status, search } = req.query;
    let filter: any = {};
    if (status && status !== "all") filter.status = status;
    if (search) filter.title = { $regex: escapeRegex(search as string), $options: "i" };
    const articles = await Article.find(filter);
    res.json(articles);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch articles" });
  }
};

export const getArticleById = async (req: Request, res: Response): Promise<void> => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) { res.status(404).json({ message: "Not found" }); return; }
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch article" });
  }
};

export const createArticle = async (req: Request, res: Response) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ message: "Failed to create article" });
  }
};

export const updateArticle = async (req: Request, res: Response) => {
  try {
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!article) return res.status(404).json({ message: "Not found" });
    res.json(article);
  } catch (err) {
    res.status(400).json({ message: "Failed to update article" });
  }
};

export const deleteArticle = async (req: Request, res: Response) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete article" });
  }
};
