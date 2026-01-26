import { pool } from '../../config/db.js';

export const productController = {
  async getAll(req, res) {
    let conn;
    try {
      conn = await pool.getConnection();

      const rows = await conn.query(`
        SELECT 
          p.id,
          p.price,
          p.quantity
        FROM product p
      `);

      res.json(rows);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Query failed' });
    } finally {
      if (conn) conn.release();
    }
  },

  async getById(req, res) {
    let conn;
    try {
      const { id } = req.params;
      conn = await pool.getConnection();

      const rows = await conn.query(
        `
        SELECT 
          p.id,
          p.price,
          p.quantity
        FROM product p
        WHERE p.id = ?
        `,
        [id]
      );

      if (!rows.length) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.json(rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Query failed' });
    } finally {
      if (conn) conn.release();
    }
  },

  async create(req, res) {
    let conn;
    try {
      const { price, quantity, category_id, name } = req.body;

      conn = await pool.getConnection();

      const result = await conn.query(
        `
        INSERT INTO product (price, quantity, category_id, name)
        VALUES (?, ?, ?, ?)
        `,
        [price, quantity, category_id, name]
      );

      res.status(201).json({
        id: result.insertId,
        price,
        quantity,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Insert failed' });
    } finally {
      if (conn) conn.release();
    }
  },

  async update(req, res) {
    let conn;
    try {
      const { id } = req.params;
      const { price, quantity } = req.body;

      conn = await pool.getConnection();

      const result = await conn.query(
        `
        UPDATE product
        SET price = ?, quantity = ?
        WHERE id = ?
        `,
        [price, quantity, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.json({ id, price, quantity });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Update failed' });
    } finally {
      if (conn) conn.release();
    }
  },

  async delete(req, res) {
    let conn;
    try {
      const { id } = req.params;

      conn = await pool.getConnection();

      const result = await conn.query(
        `DELETE FROM product WHERE id = ?`,
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.status(204).send();
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Delete failed' });
    } finally {
      if (conn) conn.release();
    }
  },
};
