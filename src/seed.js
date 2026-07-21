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

  // Story - Fiction & Literature
  { title: "The Alchemist", author: "Paulo Coelho", description: "A mystical story about Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.", category: "Story", totalQuantity: 6, availableQuantity: 6, image_url: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop", isbn: "978-0062315007", publishedYear: 1988 },
  { title: "Pride and Prejudice", author: "Jane Austen", description: "A romantic novel that charts the emotional development of protagonist Elizabeth Bennet and Mr. Darcy.", category: "Story", totalQuantity: 5, availableQuantity: 5, image_url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop", isbn: "978-0141439518", publishedYear: 1813 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", description: "The story of Holden Caulfield, a teenage boy navigating adulthood and alienation in 1950s New York.", category: "Story", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop", isbn: "978-0316769488", publishedYear: 1951 },
  { title: "Brave New World", author: "Aldous Huxley", description: "A dystopian novel set in a futuristic World State, whose citizens are environmentally engineered into a hierarchy.", category: "Story", totalQuantity: 5, availableQuantity: 5, image_url: "https://images.unsplash.com/photo-1531928351158-2f736078e0a1?w=400&h=600&fit=crop", isbn: "978-0060850524", publishedYear: 1932 },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", description: "An epic high-fantasy novel following the quest to destroy the One Ring and save Middle-earth.", category: "Story", totalQuantity: 7, availableQuantity: 7, image_url: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop", isbn: "978-0618640157", publishedYear: 1954 },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky", description: "A psychological drama about a poor ex-student who plans to murder an unscrupulous pawnbroker.", category: "Story", totalQuantity: 3, availableQuantity: 3, image_url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop", isbn: "978-0143058144", publishedYear: 1866 },
  { title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", description: "The multi-generational story of the Buendía family, whose patriarch José Arcadio founded the fictitious town of Macondo.", category: "Story", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop", isbn: "978-0060883287", publishedYear: 1967 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", description: "Bilbo Baggins is hired as a burglar by a group of dwarves to reclaim their treasure from the dragon Smaug.", category: "Story", totalQuantity: 6, availableQuantity: 6, image_url: "https://images.unsplash.com/photo-1531928351158-2f736078e0a1?w=400&h=600&fit=crop", isbn: "978-0547928227", publishedYear: 1937 },

  // Tech - Programming & Technology
  { title: "Introduction to Algorithms", author: "Thomas H. Cormen", description: "A comprehensive textbook covering a broad range of algorithms in depth, yet makes their design and analysis accessible.", category: "Tech", totalQuantity: 3, availableQuantity: 3, image_url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=600&fit=crop", isbn: "978-0262046305", publishedYear: 2009 },
  { title: "The Art of Computer Programming", author: "Donald Knuth", description: "A comprehensive multi-volume work on the analysis of algorithms, considered one of the greatest scholarly works in CS.", category: "Tech", totalQuantity: 2, availableQuantity: 2, image_url: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=600&fit=crop", isbn: "978-0201896831", publishedYear: 1968 },
  { title: "Structure and Interpretation of Computer Programs", author: "Harold Abelson", description: "A classic MIT textbook that introduces students to computation through programming and recursive processes.", category: "Tech", totalQuantity: 3, availableQuantity: 3, image_url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=600&fit=crop", isbn: "978-0262510875", publishedYear: 1984 },
  { title: "Refactoring", author: "Martin Fowler", description: "A guide to improving the design of existing code through refactoring techniques and patterns.", category: "Tech", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=600&fit=crop", isbn: "978-0134757599", publishedYear: 2018 },
  { title: "You Don't Know JS", author: "Kyle Simpson", description: "A deep dive into the core mechanisms of the JavaScript language, covering scopes, closures, and prototypes.", category: "Tech", totalQuantity: 5, availableQuantity: 5, image_url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=600&fit=crop", isbn: "978-1491924464", publishedYear: 2015 },
  { title: "Head First Design Patterns", author: "Eric Freeman", description: "A brain-friendly guide to learning design patterns using a visually rich format for better retention.", category: "Tech", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=600&fit=crop", isbn: "978-1492078005", publishedYear: 2020 },
  { title: "The Mythical Man-Month", author: "Frederick P. Brooks Jr.", description: "Essays on software engineering that discuss project management and the complexities of large-scale software development.", category: "Tech", totalQuantity: 3, availableQuantity: 3, image_url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=600&fit=crop", isbn: "978-0201835953", publishedYear: 1975 },
  { title: "Domain-Driven Design", author: "Eric Evans", description: "A guide to software design that focuses on creating software models that reflect deep understanding of business domains.", category: "Tech", totalQuantity: 3, availableQuantity: 3, image_url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=600&fit=crop", isbn: "978-0321125217", publishedYear: 2003 },

  // Science - Scientific Discoveries
  { title: "The Elegant Universe", author: "Brian Greene", description: "A journey through string theory and the search for the fundamental theory of everything.", category: "Science", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop", isbn: "978-0375708114", publishedYear: 1999 },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", description: "A groundbreaking tour of the mind that explains the two systems that drive the way we think.", category: "Science", totalQuantity: 6, availableQuantity: 6, image_url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop", isbn: "978-0374533557", publishedYear: 2011 },
  { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", description: "A narrative of humanity's creation and evolution that explores how biology and history have defined our understanding.", category: "Science", totalQuantity: 5, availableQuantity: 5, image_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop", isbn: "978-0062316097", publishedYear: 2011 },
  { title: "The Gene: An Intimate History", author: "Siddhartha Mukherjee", description: "A riveting account of the history of the gene and an exploration of how genes work and their role in human identity.", category: "Science", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", isbn: "978-1476733500", publishedYear: 2016 },
  { title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson", description: "A quick tour of the universe with an astrophysicist, covering the biggest questions about space and time.", category: "Science", totalQuantity: 5, availableQuantity: 5, image_url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop", isbn: "978-0393609356", publishedYear: 2017 },
  { title: "The Structure of Scientific Revolutions", author: "Thomas S. Kuhn", description: "A landmark work that introduced the concept of paradigm shifts in the development of scientific knowledge.", category: "Science", totalQuantity: 3, availableQuantity: 3, image_url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop", isbn: "978-0226458120", publishedYear: 1962 },
  { title: "The Double Helix", author: "James Watson", description: "A personal account of the discovery of the structure of DNA, one of the most important scientific achievements.", category: "Science", totalQuantity: 4, availableQuantity: 4, image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop", isbn: "978-0743275057", publishedYear: 1968 },
  { title: "A Short History of Nearly Everything", author: "Bill Bryson", description: "A journey through science that covers cosmology, chemistry, paleontology, and geology in an entertaining way.", category: "Science", totalQuantity: 6, availableQuantity: 6, image_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop", isbn: "978-0767908184", publishedYear: 2003 },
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
