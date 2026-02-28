import express from 'express';
import { Router } from 'express';
import { login } from '../controllers/auth';
import { register } from '../controllers/auth';
const authRouter = Router();

authRouter.post('/login' , login);
authRouter.post('/register' , register);

export default authRouter;
// authRouter.post('/register')