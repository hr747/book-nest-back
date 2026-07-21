import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "./models/Book.js";
import User from "./models/User.js";

dotenv.config();

const books = [
  { title: "The Midnight Library", author: "Matt Haig", description: "A dazzling novel about all the choices that go into a life well lived. Between life and death there is a library, and within that library, the shelves go on forever.", category: "Story", totalQuantity: 5, availableQuantity: 5, image_url: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop", isbn: "978-0525559474", publishedYear: 2020 },
  { title: "Clean Code", author: "Robert C. Martin", description: "A handbook of agile software craftsmanship that teaches you how to write clean, maintainable code.", category: "Tech", totalQuantity: 3, availableQuantity: 3, image_url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=600&fit=crop", isbn: "978-0132350884", publishedYear: 2008 },
  { title: "A Brief History of Time", author: "Stephen Hawking", description: "A landmark volume in science writing that explores the mysteries of the universe, from the Big Bang to black holes.", category: "Science", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", isbn: "978-0553380163", publishedYear: 1998 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", description: "A portrait of the Jazz Age in all of its decadence and excess, exploring themes of wealth, love, and the American Dream.", category: "Story", totalQuantity: 6, availableQuantity: 6, image_url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop", isbn: "978-0743273565", publishedYear: 1925 },
  { title: "JavaScript: The Good Parts", author: "Douglas Crockford", description: "An in-depth look at JavaScript that separates the good parts from the bad, helping you write more effective code.", category: "Tech", totalQuantity: 2, availableQuantity: 2, image_url: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=600&fit=crop", isbn: "978-0596517748", publishedYear: 2008 },
  { title: "The Selfish Gene", author: "Richard Dawkins", description: "A groundbreaking exploration of evolution from the gene's perspective, revolutionizing our understanding of natural selection.", category: "Science", totalQuantity: 7, availableQuantity: 7, image_url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop", isbn: "978-0198788607", publishedYear: 1976 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", description: "A gripping tale of racial injustice and childhood innocence in the American South during the 1930s.", category: "Story", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop", isbn: "978-0061120084", publishedYear: 1960 },
  { title: "Design Patterns", author: "Erich Gamma", description: "Capturing a wealth of experience in software design, this book presents 23 patterns that solve common design problems.", category: "Tech", totalQuantity: 3, availableQuantity: 3, image_url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=600&fit=crop", isbn: "978-0201633610", publishedYear: 1994 },
  { title: "Cosmos", author: "Carl Sagan", description: "Explores the fifteen billion years of cosmic evolution that have brought us to where we are.", category: "Science", totalQuantity: 5, availableQuantity: 5, image_url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop", isbn: "978-0345539434", publishedYear: 1980 },
  { title: "1984", author: "George Orwell", description: "A dystopian social science fiction novel that explores the consequences of totalitarianism and mass surveillance.", category: "Story", totalQuantity: 8, availableQuantity: 8, image_url: "https://images.unsplash.com/photo-1531928351158-2f736078e0a1?w=400&h=600&fit=crop", isbn: "978-0451524935", publishedYear: 1949 },
  { title: "The Pragmatic Programmer", author: "Andrew Hunt", description: "A guide to creating working, maintainable code that delights users.", category: "Tech", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=600&fit=crop", isbn: "978-0135957059", publishedYear: 2019 },
  { title: "The Origin of Species", author: "Charles Darwin", description: "Darwin's groundbreaking work on evolutionary biology that introduced the scientific theory of natural selection.", category: "Science", totalQuantity: 2, availableQuantity: 2, image_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop", isbn: "978-0451529060", publishedYear: 1859 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    await Book.deleteMany({});
    await User.deleteMany({});
    await Book.insertMany(books);
    console.log(`Seeded ${books.length} books`);

    await User.create({
      name: "Admin User",
      email: "admin@booknest.com",
      password: "admin123",
      role: "admin",
      image: "",
    });
    console.log("Created admin user (admin@booknest.com / admin123)");

    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
