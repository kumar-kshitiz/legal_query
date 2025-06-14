import express from 'express';  
import { postQuery  } from '../controllers/query/query.controller';
import { verifyToken } from '../middlewares/verifytoken';
import { upload } from '../middlewares/upload';

const router=express.Router();

router.post("/",upload.single("document"),postQuery);

export default router;

