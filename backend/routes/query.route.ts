import { Router } from "express";
import {
  getQueries,
  getQuery,
  createQuery,
  updateQuery,
  answerQuery,
  deleteQuery,
  getMyQueries,
  exportQueries,
} from "../controllers/query/query.controller";
// import {authMiddleware} from "../middlewares/auth"
// import { verifyToken } from "../middlewares/verifytoken";
import { requireAdmin } from "../middlewares/requireAdmin";

const router = Router();

router.get("/me",getMyQueries);
router.get("/export",requireAdmin,exportQueries);
router.get("/",requireAdmin,getQueries);
router.get("/:id", getQuery);


router.post("/", createQuery);
router.put("/:id", updateQuery);
router.post("/:id/answer", answerQuery);
router.delete("/:id",requireAdmin, deleteQuery);

export default router;