# BookNest - Online Book Borrowing Platform

A full-stack web application that digitizes the traditional library experience. Users can browse, borrow, review, and manage books online. The project is split into a **React frontend** and **Node.js/Express backend** with **MongoDB**.

**Frontend:** https://github.com/hr747/book-nest-front
**Backend:** https://github.com/hr747/book-nest-back

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS, DaisyUI |
| **Backend** | Node.js, Express.js, Mongoose (MongoDB ODM) |
| **Database** | MongoDB Atlas |
| **Auth** | JWT (JSON Web Tokens), bcrypt |
| **UI Libraries** | SwiperJS, Lucide, react-hot-toast |
| **Data Fetching** | SWR |
| **Deployment** | Vercel (frontend), Render (backend) |

## Features

### Authentication
- Email/password registration and login
- JWT token-based session management
- Role-based access: **user** and **admin**

### Home Page
- Hero banner with gradient design
- Scrolling marquee with promotions
- Featured books (sorted by rating)
- New arrivals carousel (SwiperJS)
- Browse by category cards
- Live platform statistics

### Book Browsing & Search
- Full book catalog with pagination
- Real-time search by title
- Category filtering (Story, Tech, Science)

### Book Details
- Full book info (author, description, ISBN, year)
- Star rating display
- Available copies counter
- Borrow button (requires login)
- Add to reading list
- Reviews section (read + write)

### Borrow System
- Borrow books with automatic due date (14 days)
- Track active borrows
- Return books (updates inventory)
- View borrow history

### Reading List
- Add books to personal reading list
- Three statuses: Want to Read, Reading, Completed
- Move books between statuses

### Reviews & Ratings
- 1-star to 5-star rating system
- Written comments
- Auto-calculated average rating per book

### Admin Dashboard
- **Dashboard:** Total books, copies, active borrows stats
- **Books:** Full CRUD - Add, Edit, Delete books
- **Borrows:** View all user borrows across the platform
- **Users:** View all registered users and roles

## REST API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Get current user |
| GET | `/api/books` | No | List books (search, filter, paginate) |
| GET | `/api/books/featured` | No | Top-rated books |
| GET | `/api/books/new-arrivals` | No | Latest books |
| GET | `/api/books/stats` | No | Platform statistics |
| POST | `/api/books` | Admin | Add new book |
| PUT | `/api/books/:id` | Admin | Update book |
| DELETE | `/api/books/:id` | Admin | Delete book |
| POST | `/api/borrows` | Yes | Borrow a book |
| POST | `/api/borrows/return/:id` | Yes | Return a book |
| GET | `/api/borrows/my` | Yes | My borrow history |
| GET | `/api/borrows` | Admin | All borrows |
| POST | `/api/reviews` | Yes | Add/update review |
| GET | `/api/reviews/book/:id` | No | Get book reviews |
| GET | `/api/reading-list` | Yes | My reading list |
| POST | `/api/reading-list` | Yes | Add to reading list |
| PUT | `/api/reading-list/:id` | Yes | Update status |
| DELETE | `/api/reading-list/:id` | Yes | Remove from list |
| GET | `/api/users` | Admin | All users |
| PUT | `/api/users/profile` | Yes | Update profile |

## Project Structure

```
frontend/                  backend/
├── app/                   ├── src/
│   ├── page.tsx           │   ├── models/
│   ├── books/             │   │   ├── User.js
│   ├── admin/             │   │   ├── Book.js
│   ├── login/             │   │   ├── Borrow.js
│   ├── register/          │   │   ├── Review.js
│   ├── profile/           │   │   └── ReadingList.js
│   ├── my-borrows/        │   ├── routes/
│   └── reading-list/      │   │   ├── auth.js
├── components/            │   │   ├── books.js
│   ├── Navbar.tsx         │   │   ├── borrows.js
│   ├── Footer.tsx         │   │   ├── reviews.js
│   ├── BookCard.tsx       │   │   ├── users.js
│   ├── BookCarousel.tsx   │   │   └── readingList.js
│   └── SessionProvider.tsx│   ├── middleware/auth.js
├── lib/api.ts             │   ├── seed.js
└── package.json           │   └── index.js
                           └── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account

### Installation

```bash
# Clone the repos
git clone https://github.com/hr747/book-nest-front.git
git clone https://github.com/hr747/book-nest-back.git

# Install backend
cd book-nest-back
npm install

# Install frontend
cd ../book-nest-front
npm install
```

### Environment Variables

**Backend** (`.env`):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
```

**Frontend** (`.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Run Development

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Seed Database

```bash
cd backend
node src/seed.js
```

This creates 48 books and an admin user.

## Default Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@booknest.com | admin123 |

## Deployment

### Frontend (Vercel)
1. Push `book-nest-front` to GitHub
2. Import on Vercel
3. Add env var: `NEXT_PUBLIC_API_URL` = your Render backend URL
4. Deploy

### Backend (Render)
1. Push `book-nest-back` to GitHub
2. Create Web Service on Render
3. Build: `npm install` | Start: `node src/index.js`
4. Add env vars (MONGODB_URI, JWT_SECRET, CORS_ORIGIN)
5. Deploy

### After Deploy
Update `CORS_ORIGIN` on Render to your Vercel URL.

## License

Educational purposes - Programming Hero assignment.
