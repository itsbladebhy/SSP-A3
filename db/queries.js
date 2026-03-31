const pool = require("./pool");

// Categories
exports.getAllCategories = async () => {
  const { rows } = await pool.query(
    `SELECT c.*, COUNT(p.id)::int AS product_count
     FROM categories c
     LEFT JOIN products p ON p.category_id = c.id
     GROUP BY c.id
     ORDER BY c.name`,
  );
  return rows;
};

exports.getCategoryById = async (id) => {
  const { rows } = await pool.query("SELECT * FROM categories WHERE id = $1", [
    id,
  ]);
  return rows[0];
};

exports.getCategoryProducts = async (categoryId) => {
  const { rows } = await pool.query(
    "SELECT * FROM products WHERE category_id = $1 ORDER BY name",
    [categoryId],
  );
  return rows;
};

exports.insertCategory = async (name, description) => {
  const { rows } = await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *",
    [name, description],
  );
  return rows[0];
};

exports.updateCategory = async (id, name, description) => {
  const { rows } = await pool.query(
    "UPDATE categories SET name = $1, description = $2 WHERE id = $3 RETURNING *",
    [name, description, id],
  );
  return rows[0];
};

exports.deleteCategory = async (id) => {
  await pool.query("DELETE FROM categories WHERE id = $1", [id]);
  return rows[0];
};

// Products
exports.getAllProducts = async () => {
  const { rows } = await pool.query(
    `SELECT p.*, c.name AS category_name
     FROM products p
     JOIN categories c ON c.id = p.category_id
     ORDER BY p.name`,
  );
  return rows;
};

exports.getProductById = async (id) => {
  const { rows } = await pool.query(
    `SELECT p.*, c.name AS category_name
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.id = $1`,
    [id],
  );
  return rows[0];
};

exports.insertProduct = async (
  name,
  description,
  price,
  quantity,
  categoryId,
) => {
  const { rows } = await pool.query(
    `INSERT INTO products (name, description, price, quantity, category_id)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [name, description, price, quantity, categoryId],
  );
  return rows[0];
};

exports.updateProduct = async (
  id,
  name,
  description,
  price,
  quantity,
  categoryId,
) => {
  const { rows } = await pool.query(
    `UPDATE products SET name=$1, description=$2, price=$3, quantity=$4, category_id=$5
     WHERE id=$6 RETURNING *`,
    [name, description, price, quantity, categoryId, id],
  );
  return rows[0];
};

exports.deleteProduct = async (id) => {
  await pool.query("DELETE FROM products WHERE id = $1", [id]);
};
