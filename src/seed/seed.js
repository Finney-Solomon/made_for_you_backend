import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDb } from '../config/db.js';
import User from '../models/User.js';
import Store from '../models/Store.js';
import Product from '../models/Product.js';

const run = async () => {
  await connectDb();
  await Promise.all([
    User.deleteMany({}),
    Store.deleteMany({}),
    Product.deleteMany({})
  ]);

  const passwordHash = await bcrypt.hash('StrongPass@123', 12);

  const [admin, creator, customer] = await User.create([
    {
      name: 'Super Admin',
      email: 'admin@madeforyou.local',
      passwordHash,
      roles: ['super_admin']
    },
    {
      name: 'Creator Demo',
      email: 'creator@madeforyou.local',
      passwordHash,
      roles: ['customer', 'creator'],
      creatorProfile: { isOnboarded: true, approvalStatus: 'approved' }
    },
    {
      name: 'Customer Demo',
      email: 'customer@madeforyou.local',
      passwordHash,
      roles: ['customer']
    }
  ]);

  const store = await Store.create({
    ownerId: creator._id,
    name: 'Handmade By Creator',
    slug: 'handmade-by-creator',
    category: 'gifts',
    description: 'Personalized gifts, frames, and custom boxes.',
    status: 'active'
  });

  await Product.create([
    {
      storeId: store._id,
      creatorId: creator._id,
      title: 'Custom Name Frame',
      slug: 'custom-name-frame',
      description: 'A handcrafted wooden frame with custom naming.',
      price: 1499,
      stock: 20,
      category: 'decor',
      images: ['https://picsum.photos/600/400?1'],
      customizationEnabled: true
    },
    {
      storeId: store._id,
      creatorId: creator._id,
      title: 'Premium Gift Box',
      slug: 'premium-gift-box',
      description: 'A ready-made premium gift box for special occasions.',
      price: 2299,
      stock: 10,
      category: 'gifts',
      images: ['https://picsum.photos/600/400?2'],
      customizationEnabled: false
    }
  ]);

  console.log('Seed complete');
  console.log({
    admin: admin.email,
    creator: creator.email,
    customer: customer.email,
    password: 'StrongPass@123'
  });

  await mongoose.connection.close();
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
