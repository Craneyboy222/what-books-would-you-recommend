import { Sequelize } from 'sequelize';
import { DB_URL } from './env';

const sequelize = new Sequelize(DB_URL, {
  dialect: 'postgres',
  logging: false
});

export default sequelize;