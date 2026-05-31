import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { bookAPI } from '../utils/api';
import { Book as BookType } from '../types';
import { useAuth } from '../context/AuthContext';
import { Download, Edit, Trash2, ArrowLeft, BookOpen, User, Calendar, Tag } from 'lucide-react';

const BookDetail: React.FC = () => {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [book, setBook] = useState<BookType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await bookAPI.getBook(bookId!);
        setBook(response.data);
      } catch (err: any) {
        setError('Failed to load book details');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBook();
  }, [bookId]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) return;

    setIsDeleting(true);
    try {
      await bookAPI.deleteBook(bookId!);
      navigate('/my-books');
    } catch (err: any) {
      setError('Failed to delete book');
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  const isAuthor =
    user && book && (typeof book.author === 'string' ? false : book.author._id === user._id);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-brand-400 animate-pulse" />
          </div>
        </div>
        <p className="mt-6 text-slate-400 font-medium tracking-widest uppercase text-sm loading-dots">
          Loading book details
        </p>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="pt-24 max-w-3xl mx-auto px-4">
        <div className="glass border-rose-500/30 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-8 h-8 text-rose-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Book Not Found</h2>
          <p className="text-slate-400 mb-6">{error || "The book you're looking for doesn't exist or has been removed."}</p>
          <Link to="/" className="btn-primary inline-flex">
            <ArrowLeft size={18} />
            Back to Library
          </Link>
        </div>
      </div>
    );
  }

  const authorName = typeof book.author === 'string' ? book.author : book.author.name;

  return (
    <div className="pt-24 pb-12 max-w-6xl mx-auto px-4 relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-96 bg-brand-600/10 rounded-full blur-3xl animate-pulse pointer-events-none -z-10"></div>

      <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-brand-400 transition-colors mb-8 group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to Browse
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Book Cover Column */}
        <div className="lg:col-span-4 animate-fade-in-up">
          <div className="glass p-3 rounded-3xl shadow-2xl relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-[3/4] bg-slate-900 rounded-2xl overflow-hidden shadow-inner">
              {book.coverImage ? (
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-brand-900 to-slate-900">
                  <BookOpen size={64} className="text-brand-500/50 mb-4" />
                  <span className="text-sm text-brand-500/50 uppercase tracking-widest font-bold">No Cover Available</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Book Details Column */}
        <div className="lg:col-span-8 animate-fade-in-up animation-delay-150">
          <div className="glass rounded-3xl p-8 md:p-10 h-full flex flex-col">
            <div className="mb-2 inline-flex">
              <span className="genre-pill text-sm">{book.genre}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              {book.title}
            </h1>

            <div className="flex flex-wrap gap-6 mb-8 text-slate-300">
              <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 border border-white/5">
                <User size={18} className="text-brand-400" />
                <span className="font-medium text-white">{authorName}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 border border-white/5">
                <Calendar size={18} className="text-purple-400" />
                <span>{new Date(book.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 border border-white/5">
                <Tag size={18} className="text-pink-400" />
                <span>{book.genre}</span>
              </div>
            </div>

            <div className="prose prose-invert max-w-none mb-10">
              <h3 className="text-xl font-semibold text-white mb-4">About this book</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Immerse yourself in this captivating work by {authorName}. This {book.genre.toLowerCase()} book was added to our library on {new Date(book.createdAt).toLocaleDateString()} and is available for instant digital download.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-auto pt-8 border-t border-white/10 flex flex-wrap gap-4">
              <a
                href={book.file}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 min-w-[200px]"
              >
                <Download size={20} />
                Download / Read PDF
              </a>

              {isAuthor && (
                <>
                  <Link
                    to={`/edit-book/${book._id}`}
                    className="btn-secondary"
                  >
                    <Edit size={20} />
                    Edit Details
                  </Link>

                  <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="btn-danger"
                  >
                    <Trash2 size={20} />
                    {isDeleting ? 'Deleting...' : 'Delete Book'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
