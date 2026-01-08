import { Router } from "express";
import {
  getQueries,
  getQuery,
  createQuery,
  updateQuery,
  answerQuery,
  deleteQuery,
} from "../controllers/query/query.controller";
import {authMiddleware} from "../middlewares/auth"
// import { verifyToken } from "../middlewares/verifytoken";
const router = Router();

router.get("/", getQueries);
router.get("/:id", getQuery);
router.post("/", authMiddleware, createQuery);
router.put("/:id", updateQuery);
router.post("/:id/answer", answerQuery);
router.delete("/:id", deleteQuery);

export default router;