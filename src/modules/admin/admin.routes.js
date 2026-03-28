import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { requireRoles } from '../../middleware/role.middleware.js';
import { adminApproveStoreController, adminListStoresController, adminListUsersController, adminOverviewController, adminRejectStoreController } from './admin.controller.js';

const router = Router();

router.use(requireAuth, requireRoles('super_admin'));

router.get('/overview', adminOverviewController);
router.get('/users', adminListUsersController);
router.get('/stores', adminListStoresController);
router.patch('/stores/:id/approve', adminApproveStoreController);
router.patch('/stores/:id/reject', adminRejectStoreController);

export default router;
