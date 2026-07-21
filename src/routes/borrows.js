import { Router } from "express";
import Borrow from "../models/Borrow.js";
import Book from "../models/Book.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.post("/", authenticate, async (req, res) => {
  try {
    const { bookId, days = 14 } = req.body;
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });
    if (book.availableQuantity <= 0) return res.status(400).json({ error: "Book is not available" });

    const existing = await Borrow.findOne({ user: req.user._id, book: bookId, status: "borrowed" });
    if (existing) return res.status(409).json({ error: "You already have this book borrowed" });

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + days);

    const borrow = await Borrow.create({
      user: req.user._id, book: bookId, dueDate,
    });

    book.availableQuantity -= 1;
    await book.save();

    const populated = await borrow.populate("book");
    res.status(201).json({ borrow: populated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/return/:id", authenticate, async (req, res) => {
  try {
    const borrow = await Borrow.findOne({ _id: req.params.id, user: req.user._id });
    if (!borrow) return res.status(404).json({ error: "Borrow record not found" });
    if (borrow.status === "returned") return res.status(400).json({ error: "Already returned" });

    borrow.status = "returned";
    borrow.returnDate = new Date();
    await borrow.save();

    await Book.findByIdAndUpdate(borrow.book, { $inc: { availableQuantity: 1 } });

    const populated = await borrow.populate("book");
    res.json({ borrow: populated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/my", authenticate, async (req, res) => {
  try {
    const { status } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;

    const borrows = await Borrow.find(filter)
      .populate("book")
      .sort({ borrowDate: -1 });

    res.json({ borrows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", authenticate, async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const borrows = await Borrow.find(filter)
      .populate("user", "name email")
      .populate("book")
      .sort({ borrowDate: -1 });

    res.json({ borrows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
