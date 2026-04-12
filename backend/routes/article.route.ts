import { Router } from "express";
import { getArticles, getArticleById, createArticle, updateArticle, deleteArticle } from "../controllers/article/article.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { requireAdmin } from "../middlewares/requireAdmin";

const router = Router();

router.get("/", getArticles);
router.get("/:id", getArticleById);
router.post("/", authenticate, requireAdmin, createArticle);
router.put("/:id", authenticate, requireAdmin, updateArticle);
router.delete("/:id", authenticate, requireAdmin, deleteArticle);

export default router;
