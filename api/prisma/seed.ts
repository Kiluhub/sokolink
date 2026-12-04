
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  // Create or update the administrator account.
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      role: 'ADMIN',
    },
    create: {
      name: 'SokoLink Administrator',
      email: adminEmail,
      passwordHash,
      role: 'ADMIN',
    },
  });

  // Create initial produce categories.
  const categories = [
    'Maize',
    'Beans',
    'Tomatoes',
    'Potatoes',
    'Onions',
    'Rice',
    'Vegetables',
    'Fruits',
  ];

  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Create initial markets if they do not already exist.
  const markets = [
    { name: 'Wakulima Market', location: 'Nairobi, Kenya' },
    { name: 'Kongowea Market', location: 'Mombasa, Kenya' },
    { name: 'Kitui Main Market', location: 'Kitui, Kenya' },
  ];

  for (const market of markets) {
    const existing = await prisma.market.findFirst({
      where: {
        name: market.name,
        location: market.location,
      },
    });

    if (!existing) {
      await prisma.market.create({
        data: market,
      });
    }
  }

  console.log('SokoLink database seeded successfully.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
