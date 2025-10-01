import { Router } from "express";
import { getContactUs, createContactUs, updateContactUs, deleteContactUs } from "../controllers/contactUs/contactUs.controller";

const router = Router();

router.get("/", getContactUs);
router.post("/", createContactUs);
router.put("/:id", updateContactUs);
router.delete("/:id", deleteContactUs);

export default router;