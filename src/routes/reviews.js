import { Router } from "express";
import Review from "../models/Review.js";
import Book from "../models/Book.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.get("/book/:bookId", async (req, res) => {
  try {
    const reviews = await Review.find({ book: req.params.bookId })
      .populate("user", "name image")
      .sort({ createdAt: -1 });
    res.json({ reviews });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", authenticate, async (req, res) => {
  try {
    const { bookId, rating, comment } = req.body;
    if (!bookId || !rating) {
      return res.status(400).json({ error: "Book ID and rating are required" });
    }

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });

    const existing = await Review.findOne({ user: req.user._id, book: bookId });
    if (existing) {
      existing.rating = rating;
      existing.comment = comment || "";
      await existing.save();

      const allReviews = await Review.find({ book: bookId });
      book.averageRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
      await book.save();

      return res.json({ review: existing });
    }

    const review = await Review.create({
      user: req.user._id, book: bookId, rating, comment: comment || "",
    });

    const allReviews = await Review.find({ book: bookId });
    book.averageRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    book.reviewCount = allReviews.length;
    await book.save();

    const populated = await review.populate("user", "name image");
    res.status(201).json({ review: populated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", authenticate, async (req, res) => {
  try {
    const review = await Review.findOne({ _id: req.params.id, user: req.user._id });
    if (!review) return res.status(404).json({ error: "Review not found" });

    await Review.findByIdAndDelete(req.params.id);

    const book = await Book.findById(review.book);
    if (book) {
      const allReviews = await Review.find({ book: review.book });
      book.averageRating = allReviews.length > 0
        ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
        : 0;
      book.reviewCount = allReviews.length;
      await book.save();
    }

    res.json({ message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
