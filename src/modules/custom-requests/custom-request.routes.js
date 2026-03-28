import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { requireRoles } from '../../middleware/role.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { createCustomRequestSchema, quoteCustomRequestSchema, statusCustomRequestSchema } from './custom-request.validation.js';
import { createCustomRequestController, listMyCustomRequestsController, quoteCustomRequestController, updateCustomRequestStatusController } from './custom-request.controller.js';

const router = Router();

router.get('/me', requireAuth, listMyCustomRequestsController);
router.post('/', requireAuth, requireRoles('customer', 'creator', 'super_admin'), validateRequest(createCustomRequestSchema), createCustomRequestController);
router.patch('/:id/quote', requireAuth, requireRoles('creator', 'super_admin'), validateRequest(quoteCustomRequestSchema), quoteCustomRequestController);
router.patch('/:id/status', requireAuth, validateRequest(statusCustomRequestSchema), updateCustomRequestStatusController);

export default router;
