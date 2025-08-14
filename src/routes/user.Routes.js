import express from 'express';
import {googleCallbackUrl ,signup, login, myProfile, logout } from '../controller/auth.contoller.js';
import passport from 'passport';
import { isAuth } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/google',passport.authenticate('google',{scope:["profile","email"]}));
router.get('/google/callback', passport.authenticate('google', {session:true}),googleCallbackUrl);

router.post('/signup',signup);
router.post('/login',login);
router.get('/profile',isAuth,myProfile);
router.post('/logout',isAuth,logout);

export default router;