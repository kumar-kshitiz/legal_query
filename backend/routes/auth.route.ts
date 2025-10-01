import express from 'express';  
import { signin } from '../controllers/login/signin.controller';
import { signup } from '../controllers/login/signup.controller';
import { validateSignup } from '../middlewares/validateSignup';
import { validateSignin } from '../middlewares/validateSignin';

const router = express.Router();

router.post('/signup' , validateSignup, signup);
router.post('/signin', validateSignin, signin);

export default router;