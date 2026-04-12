import { Router } from "express";
import { getMedia, getMediaById, createMedia, deleteMedia } from "../controllers/media/media.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { requireAdmin } from "../middlewares/requireAdmin";

const router = Router();

router.get("/", getMedia);
router.get("/:id", getMediaById);
router.post("/", authenticate, requireAdmin, createMedia);
router.delete("/:id", authenticate, requireAdmin, deleteMedia);

export default router;
