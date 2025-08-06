import { Seeder } from 'sequelize-typescript';
import sequelize from './database';

export const seedDatabase = async () => {
  const seeder = new Seeder({ sequelize });
  await seeder.seedAll({
    seeds: ['seeds/*.ts'],
    logging: console.log
  });
};