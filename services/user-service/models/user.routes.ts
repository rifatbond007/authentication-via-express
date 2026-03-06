import { Router } from 'express';
import { getMe, updateMe } from './user.controller';
import { protect } from '../user.middleware';

const router = Router();

router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);

export default router;
