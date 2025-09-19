import { Router } from "express";
import {
  getQueries,
  getQuery,
  createQuery,
  updateQuery,
  answerQuery,
  deleteQuery,
} from "../controllers/query/query.controller";

const router = Router();

router.get("/", getQueries);
router.get("/:id", getQuery);
router.post("/", createQuery);
router.put("/:id", updateQuery);
router.post("/:id/answer", answerQuery);
router.delete("/:id", deleteQuery);

export default router;