import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { addCartItemSchema } from './cart.validation.js';
import { addCartItemController, clearCartController, getCartController, removeCartItemController } from './cart.controller.js';

const router = Router();

router.get('/', requireAuth, getCartController);
router.post('/items', requireAuth, validateRequest(addCartItemSchema), addCartItemController);
router.delete('/items/:productId', requireAuth, removeCartItemController);
router.delete('/clear', requireAuth, clearCartController);

export default router;
