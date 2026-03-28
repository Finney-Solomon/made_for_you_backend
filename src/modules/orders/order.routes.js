import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { requireRoles } from '../../middleware/role.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { checkoutSchema, updateOrderStatusSchema } from './order.validation.js';
import { checkoutController, myOrdersController, updateOrderStatusController } from './order.controller.js';

const router = Router();

router.get('/me', requireAuth, myOrdersController);
router.post('/checkout', requireAuth, validateRequest(checkoutSchema), checkoutController);
router.patch('/:id/status', requireAuth, requireRoles('creator', 'super_admin'), validateRequest(updateOrderStatusSchema), updateOrderStatusController);

export default router;
