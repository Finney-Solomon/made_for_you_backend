import { Router } from 'express';
import { getMyStoreController, getStoreBySlugController, listStoresController, updateMyStoreController } from './store.controller.js';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { requireRoles } from '../../middleware/role.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { updateStoreSchema } from './store.validation.js';

const router = Router();

router.get('/', listStoresController);
router.get('/me/current', requireAuth, requireRoles('creator', 'super_admin'), getMyStoreController);
router.patch('/me/current', requireAuth, requireRoles('creator', 'super_admin'), validateRequest(updateStoreSchema), updateMyStoreController);
router.get('/:slug', getStoreBySlugController);

export default router;
