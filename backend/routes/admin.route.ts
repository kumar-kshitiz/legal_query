import { Router } from 'express';
import { getTotalUsers } from '../controllers/admin.controller';

const router = Router();

// Route: GET /api/admin/users/count
router.get('/count', getTotalUsers);

export default router;