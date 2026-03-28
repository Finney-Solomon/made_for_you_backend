import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js';
import { authRateLimiter } from './middleware/rateLimit.middleware.js';
import authRoutes from './modules/auth/auth.routes.js';
import storeRoutes from './modules/stores/store.routes.js';
import productRoutes from './modules/products/product.routes.js';
import marketplaceRoutes from './modules/marketplace/marketplace.routes.js';
import creatorRoutes from './modules/creator-onboarding/creator.routes.js';
import customRequestRoutes from './modules/custom-requests/custom-request.routes.js';
import cartRoutes from './modules/carts/cart.routes.js';
import orderRoutes from './modules/orders/order.routes.js';
import adminRoutes from './modules/admin/admin.routes.js';

const app = express();

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin(origin, callback) {
    console.log('Incoming Origin:', origin);
    console.log('Allowed Origins:', env.CORS_ORIGINS);

    if (!origin || env.CORS_ORIGINS.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS origin not allowed: ${origin}`));
  },
  credentials: true
}));

app.get('/health', (_req, res) => res.json({ success: true, service: 'api', status: 'ok' }));

app.use(`/api/v1/auth`, authRateLimiter, authRoutes);
app.use(`/api/v1/creator`, creatorRoutes);
app.use(`/api/v1/stores`, storeRoutes);
app.use(`/api/v1/products`, productRoutes);
app.use(`/api/v1/marketplace`, marketplaceRoutes);
app.use(`/api/v1/custom-requests`, customRequestRoutes);
app.use(`/api/v1/cart`, cartRoutes);
app.use(`/api/v1/orders`, orderRoutes);
app.use(`/api/v1/admin`, adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
