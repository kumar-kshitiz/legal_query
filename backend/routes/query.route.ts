import express from 'express';  
import { postQuery  } from '../controllers/query/query.controller';
import { getQueries } from '../controllers/query/getqueries.controller';
import adminonly from '../middlewares/adminonly';
import { upload } from '../middlewares/upload';
import nullChecks from '../middlewares/verifyquery';

const router=express.Router();

router.post("/queries",nullChecks,upload.single("document"),postQuery);
router.get("/admin/queries",adminonly,getQueries);

export default router;