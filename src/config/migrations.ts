import { Umzug, SequelizeStorage } from 'umzug';
import sequelize from './database';

const umzug = new Umzug({
  migrations: { glob: 'migrations/*.js' },
  storage: new SequelizeStorage({ sequelize }),
  context: sequelize.getQueryInterface(),
  logger: console
});

export const runMigrations = async () => {
  await umzug.up();
};