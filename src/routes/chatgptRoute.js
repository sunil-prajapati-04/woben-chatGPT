import express from 'express';
import { searchTextContent } from '../controller/chatgptController.js';
import { apiLimit } from '../middleware/limiter.js';

const router = express.Router();

router.post('/search',apiLimit,searchTextContent);


export default router;

