const db = require("../db/queries");

exports.index = async (req, res) => {
  const products = await db.getAllProducts();
  res.render("products/index", { products });
};

exports.show = async (req, res) => {
  const product = await db.getProductById(req.params.id);
  res.render("products/show", { product });
};

exports.createForm = async (req, res) => {
  const categories = await db.getAllCategories();
  res.render("products/form", { product: null, categories });
};

exports.create = async (req, res) => {
  const { name, description, price, quantity, category_id } = req.body;
  await db.insertProduct(name, description, price, quantity, category_id);
  res.redirect("/products");
};

exports.editForm = async (req, res) => {
  const product = await db.getProductById(req.params.id);
  const categories = await db.getAllCategories();
  res.render("products/form", { product, categories });
};

exports.update = async (req, res) => {
  const { name, description, price, quantity, category_id } = req.body;
  await db.updateProduct(
    req.params.id,
    name,
    description,
    price,
    quantity,
    category_id,
  );
  res.redirect(`/products/${req.params.id}`);
};

exports.destroy = async (req, res) => {
  await db.deleteProduct(req.params.id);
  res.redirect("/products");
};
