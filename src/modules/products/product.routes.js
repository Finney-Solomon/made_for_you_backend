import { Router } from 'express';
import { createProductController, deleteProductController, getProductController, listProductsController, updateProductController } from './product.controller.js';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { requireRoles } from '../../middleware/role.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { createProductSchema, updateProductSchema } from './product.validation.js';

const router = Router();

router.get('/', listProductsController);
router.get('/:id', getProductController);
router.post('/', requireAuth, requireRoles('creator', 'super_admin'), validateRequest(createProductSchema), createProductController);
router.patch('/:id', requireAuth, requireRoles('creator', 'super_admin'), validateRequest(updateProductSchema), updateProductController);
router.delete('/:id', requireAuth, requireRoles('creator', 'super_admin'), deleteProductController);

export default router;
