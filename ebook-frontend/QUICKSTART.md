# 🚀 Quick Start Guide for EbookHub

This guide will help you get the full MERN stack application running in 5 minutes.

## Prerequisites

- ✅ Node.js installed (download from nodejs.org)
- ✅ MongoDB running (local or cloud)
- ✅ Port 5000 & 5173 are free

## Step-by-Step Setup

### Terminal 1: Start Backend

```bash
# Navigate to backend
cd "Ebook platform/ebook app"

# Install dependencies
npm install

# Create .env file (already provided in backend)
# Edit the .env file with your MongoDB URI and other configs if needed

# Start the server
npm run dev
```

**Expected output:**

```
Server is running on http://localhost:5000
```

### Terminal 2: Start Frontend

```bash
# Navigate to frontend
cd "Ebook platform/ebook-frontend"

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected output:**

```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

## 🎉 You're Ready!

Open your browser and go to: **http://localhost:5173**

## 📚 First Steps in the App

1. **Register** - Create a new account
2. **Browse** - Check out all available books
3. **Upload** - Add your own book (title + file required)
4. **Download** - Download any book from the platform
5. **Manage** - Edit or delete your uploaded books

## 🔧 Common Commands

### Backend

```bash
npm run dev        # Start development server
npm run build      # Build TypeScript
npm start          # Start production server
```

### Frontend

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

## 📝 Default Test Account (If You Have Sample Data)

If you've already created test data:

- **Email:** test@example.com
- **Password:** password123

Otherwise, simply register a new account.

## 🚨 Troubleshooting

### I see "Cannot GET /"

- ❌ Backend is not running
- ✅ Start backend on Terminal 1

### Frontend shows "API Error"

- ❌ Backend not accessible
- ✅ Verify backend is running on http://localhost:5000
- ✅ Check `.env.local` has correct API URL

### I can't upload files

- ❌ Cloudinary credentials missing
- ✅ Add Cloudinary config to backend `.env`
- Or comment out Cloudinary in backend if using local storage

### Port already in use

- ✅ Change PORT in backend `.env`
- ✅ Change port in frontend `vite.config.ts`

## 📚 Project File Structure

```
ebook-frontend/
├── src/
│   ├── pages/           ← Where user pages live
│   ├── components/      ← Reusable UI components
│   ├── context/         ← Authentication logic
│   └── utils/           ← API client setup
├── package.json
└── index.html
```

## 🎨 Customize

### Change App Theme

Edit `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',
      secondary: '#YOUR_COLOR',
    }
  },
}
```

### Change API URL

Edit `ebook-frontend/.env.local`:

```env
VITE_API_BASE_URL=http://your-api.com
```

## 📞 Need Help?

- Check backend logs in Terminal 1
- Check frontend console (F12 in browser)
- Verify MongoDB is running
- Ensure ports 5000 and 5173 are free

## ✨ Features Overview

- ✅ User Registration & Login
- ✅ Browse all books with search & filter
- ✅ Upload books with cover images
- ✅ Download books
- ✅ Edit/Delete your uploaded books
- ✅ Responsive design (mobile friendly)
- ✅ Beautiful Tailwind CSS styling

---

**Happy reading! 📚**
