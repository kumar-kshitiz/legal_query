import { Router } from "express";
import { getAssistance, createAssistance, updateAssistance, deleteAssistance } from "../controllers/assistance/assistance.controller";

const router = Router();

router.get("/", getAssistance);
router.post("/", createAssistance);
router.put("/:id", updateAssistance);
router.delete("/:id", deleteAssistance);

export default router;