import 'dotenv/config';
import app from './app.js';
import { pool } from './config/db.js';

const PORT = 3000;

(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅ Connected to MariaDB');
    conn.release();
  } catch (err) {
    console.error('❌ DB connection failed:', err);
  }
})();

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
