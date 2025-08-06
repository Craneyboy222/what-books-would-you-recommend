import { seedDatabase } from '../utils/seeding';

(async () => {
  try {
    await seedDatabase();
    console.log('Database seeded successfully');
  } catch (err) {
    console.error('Error seeding database:', err);
  }
})();