/* Basic seed data */

import { seedUsers } from './seed/users';
import { seedQuestions } from './seed/questions';
import { seedAnswers } from './seed/answers';

async function main() {
  await seedUsers();
  await seedQuestions();
  await seedAnswers();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});