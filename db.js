import { Sequelize } from 'sequelize';
import mysql from 'mysql2/promise';

const DB_NAME = 'library';
const DB_USER = 'root';
const DB_PASS = 'rootpassword';
const DB_HOST = 'localhost';

// Ensure the database exists (creates it if missing)
await (async () => {
  try {
    const connection = await mysql.createConnection({ host: DB_HOST, user: DB_USER, password: DB_PASS });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await connection.end();
    console.log(`✅ Ensured database ${DB_NAME} exists`);
  } catch (e) {
    console.error('❌ Failed to ensure database exists:', e);
  }
})();

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: 'mysql',
});

sequelize
  .authenticate()
  .then(() => console.log('✅ Database connected!'))
  .catch(err => console.error('❌ Database connection error:', err));

export default sequelize;
