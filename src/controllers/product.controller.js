import { products, generateId } from "../data/products.js";

function isValidProductData({ name, price, category, stock }) {
  if (!name || typeof name !== "string" || !name.trim()) return false;
  if (!category || typeof category !== "string" || !category.trim()) return false;
  if (typeof price !== "number" || Number.isNaN(price) || price < 0) return false;
  if (stock !== undefined && (typeof stock !== "number" || Number.isNaN(stock) || stock < 0)) {
    return false;
  }
  return true;
}

// GET /api/products?keyword=thun&category=Thời trang
export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const kw = keyword.toLowerCase();
  const result = products.filter(
    (p) => p.name.toLowerCase().includes(kw) && (!category || p.category === category)
  );
  res.json(result);
}

// GET /api/categories
export function getCategories(req, res) {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json(categories);
}

// GET /api/products/:id
export function getById(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

// POST /api/products
export function create(req, res) {
  const { name, price, category, stock = 0 } = req.body;
  if (!isValidProductData({ name, price, category, stock })) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  const product = { id: generateId(), name: name.trim(), price, category: category.trim(), stock };
  products.push(product);
  res.status(201).json(product); // 201 Created
}

// PUT /api/products/:id
export function update(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  const updated = { ...products[index], ...req.body, id: products[index].id };
  if (!isValidProductData(updated)) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  products[index] = updated;
  res.json(products[index]);
}

// PATCH /api/products/:id/stock
export function updateStock(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  const { stock } = req.body;
  if (typeof stock !== "number" || Number.isNaN(stock) || stock < 0) {
    return res.status(400).json({ message: "stock phải là số không âm" });
  }
  products[index] = { ...products[index], stock };
  res.json(products[index]);
}

// DELETE /api/products/:id
export function remove(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  products.splice(index, 1);
  res.status(204).end(); // 204 No Content
}
