import { Router } from 'express';
import { loginController, logoutController, sessionController, signupController } from './auth.controller.js';
import { validateRequest } from '../../middleware/validate.middleware.js';
import { loginSchema, signupSchema } from './auth.validation.js';
import { requireAuth } from '../../middleware/auth.middleware.js';

const router = Router();

router.post('/signup', validateRequest(signupSchema), signupController);
router.post('/login', validateRequest(loginSchema), loginController);
router.post('/logout', logoutController);
router.get('/session', requireAuth, sessionController);

export default router;
