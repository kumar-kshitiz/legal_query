import { Router } from "express";
import { getMedia, getMediaById, createMedia, deleteMedia } from "../controllers/media/media.controller";
// Add multer middleware for file uploads as needed

const router = Router();

router.get("/", getMedia);
router.get("/:id", getMediaById);
router.post("/", createMedia); // Should handle file upload
router.delete("/:id", deleteMedia);

export default router;