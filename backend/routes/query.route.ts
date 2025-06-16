import express from 'express';  
import { postQuery  } from '../controllers/query/query.controller';
import { verifyToken } from '../middlewares/verifytoken';
import { upload } from '../middlewares/upload';
import nullChecks from '../middlewares/verifyquery';

const router=express.Router();

router.post("/",nullChecks,upload.single("document"),postQuery);

export default router;

