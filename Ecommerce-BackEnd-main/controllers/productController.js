const Product = require("../models/Product");

exports.getAll = async (_req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
};

exports.getOne = async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: "Product not found" });
  res.json(p);
};

exports.create = async (req, res) => {
  const { name, price, description, category, countInStock } = req.body;
  const p = await Product.create({ name, price, description, category, countInStock });
  res.status(201).json(p);
};

exports.update = async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!p) return res.status(404).json({ message: "Product not found" });
  res.json(p);
};

exports.remove = async (req, res) => {
  const p = await Product.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Deleted" });
};
