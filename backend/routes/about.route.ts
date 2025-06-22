import express from "express";
import {
  getAbouts,
  getAboutById,
  createAbout,
  updateAbout,
  deleteAbout,
} from "../controllers/about/about.controller";

const router = express.Router();

router.get("/", getAbouts);              // Get all About sections
router.get("/:id", getAboutById);        // Get About by ID
router.post("/", createAbout);           // Create new About
router.put("/:id", updateAbout);         // Update About by ID
router.delete("/:id", deleteAbout);      // Delete About by ID

export default router;