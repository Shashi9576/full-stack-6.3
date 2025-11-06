import express from 'express';
import { createUsers, transferAmount } from '../controllers/userController.js';

const router = express.Router();

router.post('/create-users', createUsers);
router.post('/transfer', transferAmount);

export default router;