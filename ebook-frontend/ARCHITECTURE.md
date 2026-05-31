# Frontend Architecture & Features

## 🏗️ Architecture Overview

### Technology Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite (lightning-fast)
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **State Management:** React Context API (Authentication)

## 📦 Project Structure Explained

```
src/
├── App.tsx                    # Main app component with routing
├── main.tsx                   # React entry point
├── main.css                   # Tailwind CSS imports
│
├── components/
│   ├── Header.tsx             # Navigation bar
│   ├── BookCard.tsx           # Book listing card
│   └── ProtectedRoute.tsx     # Authentication wrapper for routes
│
├── pages/
│   ├── Home.tsx               # Book listing & search
│   ├── Login.tsx              # User login form
│   ├── Register.tsx           # User registration form
│   ├── BookDetail.tsx         # Single book details page
│   ├── MyBooks.tsx            # User's uploaded books dashboard
│   ├── UploadBook.tsx         # Create new book form
│   └── EditBook.tsx           # Edit existing book form
│
├── context/
│   └── AuthContext.tsx        # Authentication state & methods
│
├── utils/
│   └── api.ts                 # Axios client & API methods
│
└── types/
    └── index.ts               # TypeScript interfaces
```

## 🔐 Authentication Flow

```
1. User clicks Register/Login
   ↓
2. Form submitted to backend API
   ↓
3. Backend returns JWT token + user data
   ↓
4. Token & user stored in localStorage
   ↓
5. Token included in all protected requests
   ↓
6. Protected pages check for token
   ↓
7. If no token → redirect to login
```

## 📄 Component Details

### Header Component (`Header.tsx`)

- Navigation with app logo
- Conditional rendering based on authentication status
- Links to Home, Upload Book, My Books
- User greeting with logout button
- Login/Register buttons for guests

### BookCard Component (`BookCard.tsx`)

- Displays book cover (or placeholder)
- Shows title, author, and genre
- "View" button to navigate to details
- Responsive grid layout

### ProtectedRoute Component (`ProtectedRoute.tsx`)

- Wrapper for routes requiring authentication
- Redirects unauthenticated users to login
- Used for: Upload, Edit, My Books pages

## 📄 Page Details

### Home Page (`Home.tsx`)

- Displays all books in responsive grid
- Search functionality (title + author)
- Filter by genre dropdown
- Loading and error states
- Shows "no results" message when appropriate

### Login Page (`Login.tsx`)

- Email & password form
- Error display
- Link to registration page
- Stores token in localStorage on success

### Register Page (`Register.tsx`)

- Name, email, password fields
- Password confirmation validation
- Error handling
- Automatic login after registration

### BookDetail Page (`BookDetail.tsx`)

- Full book information
- Download button for users
- Edit button for book author
- Delete button for book author
- Related book metadata (publish date, author)

### MyBooks Page (`MyBooks.tsx`)

- Table of user's uploaded books
- Edit button for each book
- Delete button with confirmation
- Link to upload new book if no books exist

### UploadBook Page (`UploadBook.tsx`)

- Book title input
- Genre dropdown selection
- Cover image upload (optional)
- Book file upload (required)
- Drag-and-drop file upload UX
- File size limits (10MB)

### EditBook Page (`EditBook.tsx`)

- Loads existing book data
- Update title and genre
- Optional cover image replacement
- Optional book file replacement
- Shows current cover preview
- Current file name display

## 🔌 API Integration (`api.ts`)

### API Client Configuration

```typescript
- Base URL from environment variable
- Automatic JWT token injection
- Error handling
```

### API Methods

```typescript
authAPI.register(); // POST /api/users/register
authAPI.login(); // POST /api/users/login

bookAPI.getBooks(); // GET /api/books
bookAPI.getBook(id); // GET /api/books/:id
bookAPI.createBook(); // POST /api/books (multipart)
bookAPI.updateBook(); // PATCH /api/books/:id (multipart)
bookAPI.deleteBook(); // DELETE /api/books/:id
```

## 🎨 Styling System

### Tailwind CSS Customization

- Located in `tailwind.config.js`
- Custom colors: primary (blue-600) & secondary (blue-700)
- Responsive breakpoints: sm, md, lg
- Transitions applied globally

### Color Scheme

- **Primary:** Blue (#2563eb)
- **Secondary:** Dark Blue (#1e40af)
- **Background:** Light Gray (#f9fafb)
- **Text:** Dark Gray on white backgrounds

### Responsive Design

- Mobile-first approach
- Adapts to: sm (640px), md (768px), lg (1024px)
- Navigation adjusts for mobile
- Grid layouts are responsive

## 🔄 State Management

### AuthContext

```typescript
- user: Current logged-in user
- token: JWT authentication token
- isLoading: Loading state during auth operations
- login(): Login user
- register(): Register new user
- logout(): Clear auth data
```

### Local Persistence

- Token stored in localStorage
- User data stored in localStorage
- Auto-recovery on page refresh
- Clear on logout

## 🚀 Performance Optimizations

- ✅ Code splitting with React Router
- ✅ Lazy loading of images
- ✅ Vite's fast build system
- ✅ Minified production builds
- ✅ CSS purging with Tailwind
- ✅ No unnecessary re-renders with React.memo (where needed)

## 🔄 Form Handling

All forms include:

- Controlled components with useState
- Input validation
- Error messages
- Loading states during submission
- Success navigation after submission
- Field-level error clearing on change

## 📱 Responsive Breakpoints

```css
Mobile:  < 640px   (single column)
Tablet:  640-1024px (2-3 columns)
Desktop: > 1024px  (4+ columns for books)
```

## 🛡️ Error Handling

- Try-catch blocks in all async operations
- User-friendly error messages
- Error state in components
- API error message extraction from backend
- Loading states during operations

## 🔗 Routing Structure

```
/                    → Home (book listing)
/login               → Login page
/register            → Register page
/book/:bookId        → Book details (public)
/my-books            → User's books (protected)
/upload-book         → Upload new book (protected)
/edit-book/:bookId   → Edit book (protected)
/*                   → Redirect to home
```

## 🎯 Features Implementation

### Search

- Real-time search across title and author
- Case-insensitive matching

### Filter

- Genre dropdown filter
- Combined with search results

### File Upload

- Multipart form data
- Cover image optional (JPG, PNG, GIF)
- Book file required (PDF, EPUB, TXT)
- 10MB file size limit
- Progress indication during upload

### User Experience

- Loading skeletons/spinners
- Hover effects on interactive elements
- Smooth transitions
- Confirmation dialogs for destructive actions
- Success/error notifications

---

**Frontend Development Complete! 🎉**
