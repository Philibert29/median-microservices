import { PrismaClient } from '@prisma/client-auth'; // 1. L'import

const prisma = new PrismaClient(); // 2. L'initialisation (C'est ça qui manquait !)

async function main() {
  const user = await prisma.user.upsert({ 
    where: { email: 'admin@test.com' },
    update: {},
    create: {
      email: 'admin@test.com',
      password: 'password-hashé-ici',
    },
  });
}