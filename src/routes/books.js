import { Router } from "express";
import Book from "../models/Book.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { search, category, sort, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (search) filter.$text = { $search: search };

    const sortOption = sort === "rating" ? { averageRating: -1 } : sort === "newest" ? { createdAt: -1 } : { createdAt: -1 };

    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ books, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/stats", async (_req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const totalCopies = await Book.aggregate([
      { $group: { _id: null, total: { $sum: "$totalQuantity" }, available: { $sum: "$availableQuantity" } } },
    ]);
    const categories = await Book.distinct("category");
    res.json({
      totalBooks,
      totalCopies: totalCopies[0]?.total || 0,
      availableCopies: totalCopies[0]?.available || 0,
      categories: categories.length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/featured", async (_req, res) => {
  try {
    const books = await Book.find().sort({ averageRating: -1 }).limit(4);
    res.json({ books });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/new-arrivals", async (_req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 }).limit(8);
    res.json({ books });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json({ book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", authenticate, authorize("admin"), async (req, res) => {
  try {
    const { title, author, description, category, totalQuantity, image_url, isbn, publishedYear } = req.body;
    if (!title || !author || !description || !category || totalQuantity == null || !image_url) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const book = await Book.create({
      title, author, description, category,
      totalQuantity, availableQuantity: totalQuantity,
      image_url, isbn: isbn || "", publishedYear: publishedYear || null,
    });
    res.status(201).json({ book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", authenticate, authorize("admin"), async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json({ book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", authenticate, authorize("admin"), async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
