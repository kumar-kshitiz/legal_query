import { Router } from "express";
import { getHomeContent, createHomeContent, updateHomeContent, deleteHomeContent } from "../controllers/home/home.controller";

const router = Router();

router.get("/", getHomeContent);
router.post("/", createHomeContent);
router.put("/:id", updateHomeContent);
router.delete("/:id", deleteHomeContent);

export default router;