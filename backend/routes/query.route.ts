import express from 'express';  
import { postQuery  } from '../controllers/query/query.controller';
import { getQueries } from '../controllers/query/getqueries.controller';
import { verifyToken } from '../middlewares/verifytoken';
import { upload } from '../middlewares/upload';
import nullChecks from '../middlewares/verifyquery';

const router=express.Router();

router.post("/queries",nullChecks,upload.single("document"),postQuery);
router.get("/admin/queries",getQueries);

export default router;