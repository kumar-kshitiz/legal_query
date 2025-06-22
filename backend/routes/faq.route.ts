import { Router } from "express";
import { getFAQs, getFAQById, createFAQ, updateFAQ, deleteFAQ } from "../controllers/faq/faq.controller";

const router = Router();

router.get("/", getFAQs);
router.get("/:id", getFAQById);
router.post("/", createFAQ);
router.put("/:id", updateFAQ);
router.delete("/:id", deleteFAQ);

export default router;