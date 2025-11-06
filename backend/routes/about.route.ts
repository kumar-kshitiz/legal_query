import express from "express";
import {
  getAbout,
  createAbout,
  updateAbout,
  deleteAbout,
} from "../controllers/about/about.controller";

const router = express.Router();

router.get("/", getAbout);              
router.post("/", createAbout);           // Create new About
router.put("/:id", updateAbout);         // Update About by ID
router.delete("/:id", deleteAbout);      // Delete About by ID

export default router;