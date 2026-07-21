import { Router } from "express";
import ReadingList from "../models/ReadingList.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.get("/", authenticate, async (req, res) => {
  try {
    const items = await ReadingList.find({ user: req.user._id })
      .populate("book")
      .sort({ createdAt: -1 });
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", authenticate, async (req, res) => {
  try {
    const { bookId, status } = req.body;
    if (!bookId) return res.status(400).json({ error: "Book ID is required" });

    const existing = await ReadingList.findOne({ user: req.user._id, book: bookId });
    if (existing) {
      existing.status = status || existing.status;
      await existing.save();
      return res.json({ item: existing });
    }

    const item = await ReadingList.create({
      user: req.user._id, book: bookId, status: status || "want_to_read",
    });
    const populated = await item.populate("book");
    res.status(201).json({ item: populated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", authenticate, async (req, res) => {
  try {
    const { status } = req.body;
    const item = await ReadingList.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status },
      { new: true }
    );
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json({ item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", authenticate, async (req, res) => {
  try {
    const item = await ReadingList.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json({ message: "Removed from reading list" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
