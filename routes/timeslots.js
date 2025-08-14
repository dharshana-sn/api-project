import express from 'express';
import { createSlots, getSlots } from '../contoller/getDetails.js';
const router = express.Router();

router.post('/', createSlots);
router.get('/slots', getSlots);

export default router;