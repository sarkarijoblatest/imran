const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  const user1 = await prisma.user.create({
    data: {
      email: 'amit@example.com',
      password: password,
      name: 'Amit Kumar',
      age: 28,
      gender: 'Male',
      bio: 'Software engineer from Delhi.',
      location: 'Delhi, India',
      religion: 'Hindu',
      caste: 'Brahmin',
      interests: ['coding', 'cricket', 'movies'],
      language: ['Hindi', 'English'],
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'priya@example.com',
      password: password,
      name: 'Priya Sharma',
      age: 25,
      gender: 'Female',
      bio: 'Doctor from Mumbai.',
      location: 'Mumbai, India',
      religion: 'Hindu',
      caste: 'Kshatriya',
      interests: ['dancing', 'traveling', 'reading'],
      language: ['Hindi', 'Marathi', 'English'],
    },
  });

  console.log({ user1, user2 });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
