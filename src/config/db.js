import mariadb from 'mariadb';

export const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,

  // 👇 QUAN TRỌNG
  initSql: `USE ${process.env.DB_NAME}`,
});
