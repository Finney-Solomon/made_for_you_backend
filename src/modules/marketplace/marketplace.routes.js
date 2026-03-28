import { Router } from 'express';
import { creatorsController, featuredController, productsController } from './marketplace.controller.js';

const router = Router();

router.get('/featured', featuredController);
router.get('/creators', creatorsController);
router.get('/products', productsController);

export default router;
