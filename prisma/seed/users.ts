/* User seed data */

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function seedUsers() {
  await prisma.user.createMany({
    data: [
      { username: 'john_doe', password_hash: 'hashedpassword1', email: 'john@example.com', region: 'US' },
      { username: 'jane_doe', password_hash: 'hashedpassword2', email: 'jane@example.com', region: 'EU' },
    ],
  });
}