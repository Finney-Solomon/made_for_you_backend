import app from './app.js';
import { connectDb } from './config/db.js';
import { env } from './config/env.js';

const start = async () => {
  try {
    console.log('⏳ Initializing MadeForYou API...');

    await connectDb();
    console.log('✅ Database connected successfully');

    app.listen(env.PORT, () => {
      console.log(`
===========================================
🚀 MADE FOR YOU API STARTED
===========================================
🌐 Server: http://localhost:${env.PORT}
📦 Environment: ${env.NODE_ENV}
🔗 API Base: http://localhost:${env.PORT}/api/v1
🍪 Cookie Domain: ${env.COOKIE_DOMAIN}
===========================================
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start API:', error.message);
    process.exit(1);
  }
};

start();