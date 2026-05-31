# EbookHub - Full Stack MERN Application

A complete Book Management Platform built with **MongoDB, Express.js, React, Node.js, and Tailwind CSS**.

## 📁 Project Structure

```
Ebook platform/
├── ebook app/              # Backend (Node.js + Express)
│   ├── src/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── book/           # Book routes, controller, model
│   │   ├── user/           # User routes, controller, model
│   │   ├── config/         # Database & config
│   │   └── middlewares/    # Auth & error handling
│   └── package.json
│
└── ebook-frontend/         # Frontend (React + Tailwind)
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── pages/          # Page components
    │   ├── context/        # Auth context
    │   ├── utils/          # API utilities
    │   ├── types/          # TypeScript types
    │   └── App.tsx
    └── package.json
```

## 🚀 Features

### Backend

- ✅ User Authentication (Register/Login with JWT)
- ✅ Book Management (CRUD operations)
- ✅ File Upload (Cover images & Book files via Cloudinary)
- ✅ Protected Routes (Authentication middleware)
- ✅ Error Handling
- ✅ Database: MongoDB

### Frontend

- ✅ Responsive Design with Tailwind CSS
- ✅ User Authentication (Login/Register)
- ✅ Browse All Books
- ✅ Search & Filter Books by Genre
- ✅ View Book Details
- ✅ Upload/Create Books (Authenticated Users)
- ✅ Edit & Delete Books (Authors Only)
- ✅ Download Books
- ✅ User Dashboard (My Books)
- ✅ Protected Routes
- ✅ Dark-themed Header with Navigation

## 📋 Prerequisites

- Node.js (v16+)
- npm or yarn
- MongoDB
- Git

## 🔧 Backend Setup

### 1. Navigate to Backend Directory

```bash
cd "Ebook platform/ebook app"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
DB_URI=mongodb://localhost:27017/ebook-platform
JWT_SECRET=your_jwt_secret_key_here
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
FRONTEND_DOMAIN=http://localhost:5173
NODE_ENV=development
```

### 4. Start MongoDB

```bash
# If using local MongoDB
mongod
```

### 5. Run Backend Server

```bash
npm run dev
```

The backend will start on `http://localhost:5000`

## 🎨 Frontend Setup

### 1. Navigate to Frontend Directory

```bash
cd "Ebook platform/ebook-frontend"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

The `.env.local` file is already created with:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Update if your backend runs on a different URL.

### 4. Run Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📚 API Endpoints

### Authentication

- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Books

- `GET /api/books` - Get all books
- `GET /api/books/:bookId` - Get single book
- `POST /api/books` - Create book (Authenticated, file upload)
- `PATCH /api/books/:bookId` - Update book (Authenticated)
- `DELETE /api/books/:bookId` - Delete book (Authenticated)

## 🔑 Authentication

The app uses JWT (JSON Web Tokens) for authentication:

1. User registers/logs in
2. Backend returns JWT token
3. Token is stored in localStorage
4. Token is automatically added to protected API requests
5. Protected routes redirect to login if no valid token exists

## 📝 Usage Guide

### 1. Register an Account

- Click "Register" in the header
- Fill in name, email, and password
- You'll be logged in automatically

### 2. Browse Books

- Home page shows all available books
- Use search bar to find books by title/author
- Filter by genre using the dropdown

### 3. Upload a Book

- Click "Upload Book" in the header (must be logged in)
- Fill in title and genre
- Upload cover image (optional) and book file
- Click "Upload Book"

### 4. View Book Details

- Click "View" on any book card
- See all book information
- Download the book (if not authenticated user's book)
- Edit or delete if you're the author

### 5. Manage Your Books

- Click "My Books" to see your uploaded books
- Edit or delete your books from the table

## 🛠️ Development

### Frontend Structure

```
src/
├── App.tsx              # Main app with routing
├── main.tsx             # React entry point
├── main.css             # Tailwind styles
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── BookCard.tsx     # Book display card
│   └── ProtectedRoute.tsx # Auth wrapper
├── pages/
│   ├── Home.tsx         # Book listing
│   ├── Login.tsx        # Login page
│   ├── Register.tsx     # Registration page
│   ├── BookDetail.tsx   # Single book view
│   ├── MyBooks.tsx      # User's books
│   ├── UploadBook.tsx   # Create book
│   └── EditBook.tsx     # Update book
├── context/
│   └── AuthContext.tsx  # Auth state management
├── utils/
│   └── api.ts           # Axios API client
└── types/
    └── index.ts         # TypeScript definitions
```

### Build for Production

**Backend:**

```bash
npm run build
npm start
```

**Frontend:**

```bash
npm run build
npm preview
```

## 🐛 Troubleshooting

### Frontend can't connect to backend

- Ensure backend is running on port 5000
- Check `VITE_API_BASE_URL` in `.env.local`
- Check CORS settings in backend `config.ts`

### File uploads not working

- Verify Cloudinary credentials in backend `.env`
- Check upload file size limits (10MB max)

### MongoDB connection error

- Ensure MongoDB is running
- Check `DB_URI` in `.env`
- Verify MongoDB is accessible

### Port conflicts

- Backend: Change PORT in `.env`
- Frontend: Change port in `vite.config.ts`

## 📦 Dependencies

### Backend

- Express.js - Web framework
- MongoDB/Mongoose - Database
- JWT - Authentication
- Multer - File uploads
- Cloudinary - Cloud storage
- Dotenv - Environment variables

### Frontend

- React 18 - UI library
- React Router DOM - Navigation
- Axios - HTTP client
- Tailwind CSS - Styling
- Lucide React - Icons
- Vite - Build tool
- TypeScript - Type safety

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements!

---

**Happy coding! 📚✨**
