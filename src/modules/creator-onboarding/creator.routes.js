import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { creatorApplySchema } from './creator.validation.js';
import { applyCreatorController, myCreatorApplicationController } from './creator.controller.js';

const router = Router();

router.post('/apply', requireAuth, validateRequest(creatorApplySchema), applyCreatorController);
router.get('/application/me', requireAuth, myCreatorApplicationController);

export default router;
