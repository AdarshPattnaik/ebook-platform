import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookAPI } from '../utils/api';
import { Book } from '../types';
import { useNavigate, Link } from 'react-router-dom';
import { Edit, Trash2, BookOpen, Plus, ExternalLink, AlertCircle } from 'lucide-react';

const MyBooks: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchBooks = async () => {
      try {
        const response = await bookAPI.getBooks();
        // Filter books where author is current user
        const userBooks = response.data.filter((book: Book) =>
          typeof book.author === 'string' ? false : book.author._id === user._id
        );
        setBooks(userBooks);
      } catch (err: any) {
        setError('Failed to load your books');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, [user, navigate]);

  const handleDelete = async (bookId: string) => {
    if (!window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) return;

    setDeletingId(bookId);
    try {
      await bookAPI.deleteBook(bookId);
      setBooks(books.filter((b) => b._id !== bookId));
    } catch (err: any) {
      setError('Failed to delete book');
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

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
          Loading your library
        </p>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl animate-pulse pointer-events-none -z-10"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2 tracking-tight">
            My <span className="text-gradient">Library</span>
          </h1>
          <p className="text-slate-400">Manage the books you've published to the platform.</p>
        </div>
        
        <Link
          to="/upload-book"
          className="btn-primary"
        >
          <Plus size={20} />
          Publish New Book
        </Link>
      </div>

      {error && (
        <div className="alert-error flex items-center gap-3 mb-8">
          <AlertCircle size={20} className="shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {books.length === 0 ? (
        <div className="glass rounded-3xl p-16 text-center flex flex-col items-center justify-center animate-fade-in-up">
          <div className="w-24 h-24 bg-brand-500/10 rounded-full flex items-center justify-center mb-6">
            <BookOpen className="w-12 h-12 text-brand-400" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Your library is empty</h3>
          <p className="text-slate-400 max-w-md mx-auto mb-8">
            You haven't uploaded any books yet. Share your knowledge or stories with the world by publishing your first ebook today.
          </p>
          <Link
            to="/upload-book"
            className="btn-primary"
          >
            <Plus size={20} />
            Upload Your First Book
          </Link>
        </div>
      ) : (
        <div className="glass rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="px-6 py-4 text-left font-semibold text-slate-300 uppercase tracking-wider text-xs">Book</th>
                  <th className="px-6 py-4 text-left font-semibold text-slate-300 uppercase tracking-wider text-xs">Genre</th>
                  <th className="px-6 py-4 text-left font-semibold text-slate-300 uppercase tracking-wider text-xs">Published On</th>
                  <th className="px-6 py-4 text-right font-semibold text-slate-300 uppercase tracking-wider text-xs">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {books.map((book) => (
                  <tr key={book._id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-14 bg-slate-800 rounded shadow-sm overflow-hidden flex-shrink-0">
                          {book.coverImage ? (
                            <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-brand-900">
                              <BookOpen size={16} className="text-brand-500/50" />
                            </div>
                          )}
                        </div>
                        <div>
                          <Link
                            to={`/book/${book._id}`}
                            className="text-white font-medium hover:text-brand-400 transition-colors flex items-center gap-2"
                          >
                            {book.title}
                            <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="genre-pill text-xs">
                        {book.genre}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
                      {new Date(book.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-3">
                        <Link
                          to={`/edit-book/${book._id}`}
                          className="p-2 text-slate-400 hover:text-brand-400 hover:bg-brand-500/10 rounded-lg transition-colors tooltip"
                          title="Edit Book"
                        >
                          <Edit size={18} />
                        </Link>
                        <button
                          onClick={() => handleDelete(book._id)}
                          disabled={deletingId === book._id}
                          className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors disabled:opacity-50"
                          title="Delete Book"
                        >
                          {deletingId === book._id ? (
                            <div className="w-4 h-4 border-2 border-rose-500/30 border-t-rose-500 rounded-full animate-spin"></div>
                          ) : (
                            <Trash2 size={18} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBooks;
