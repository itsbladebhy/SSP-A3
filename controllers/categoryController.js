const db = require("../db/queries");

exports.index = async (req, res) => {
  const categories = await db.getAllCategories();
  res.render("categories/index", { categories });
};

exports.show = async (req, res) => {
  const category = await db.getCategoryById(req.params.id);
  const products = await db.getCategoryProducts(req.params.id);

  res.render("categories/show", { category, products });
};

exports.createForm = async (req, res) => {
  res.render("categories/form", { category: null });
};

exports.create = async (req, res) => {
  const { name, description } = req.body;
  await db.insertCategory(name, description);
  res.redirect("/categories");
};

exports.editForm = async (req, res) => {
  const category = await db.getCategoryById(req.params.id);
  res.render("categories/form", { category });
};

exports.update = async (req, res) => {
  const { name, description } = req.body;
  await db.updateCategory(req.params.id, name, description);
  res.redirect(`/categories/${req.params.id}`);
};

exports.destroy = async (req, res) => {
  await db.deleteCategory(req.params.id);
  res.redirect("/categories");
};
