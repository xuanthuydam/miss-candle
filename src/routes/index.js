import { Router } from 'express';
import userRoutes from '../modules/user/user.route.js';
import productRoutes from '../modules/product/product.route.js';

const router = Router();

router.use('/user', userRoutes);
router.use('/product', productRoutes);

export default router;
