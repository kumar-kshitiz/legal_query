import { Router } from "express";
import { getSocialLinks, createSocialLinks, updateSocialLinks, deleteSocialLinks } from "../controllers/links/links.controller";

const router = Router();

router.get("/", getSocialLinks);
router.post("/", createSocialLinks);
router.put("/:id", updateSocialLinks);
router.delete("/:id", deleteSocialLinks);

export default router;