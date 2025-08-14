import express from 'express';
import { suggestionBox } from '../controller/sugges.controller.js';
import { isAuth } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/suggest',isAuth,suggestionBox);

export default router;

