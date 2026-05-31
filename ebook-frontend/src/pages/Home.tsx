import React, { useEffect, useState } from 'react';
import { bookAPI } from '../utils/api';
import { Book } from '../types';
import BookCard from '../components/BookCard';
import { Search, Library, Sparkles, FilterX, BookOpen } from 'lucide-react';

const Home: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await bookAPI.getBooks();
        setBooks(response.data);
      } catch (err: any) {
        setError('Failed to load books');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const genres = [...new Set(books.map((b) => b.genre))];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (typeof book.author === 'string'
        ? book.author.toLowerCase().includes(searchQuery.toLowerCase())
        : book.author.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesGenre = !selectedGenre || book.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="pt-24 pb-12">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 mb-16 relative">
        <div className="absolute top-10 left-10 w-20 h-20 bg-brand-500/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 text-sm font-medium animate-fade-in-up">
            <Sparkles size={16} />
            <span>Discover your next great read</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white animate-fade-in-up animation-delay-150">
            Your Premium <br className="hidden md:block" />
            <span className="text-gradient">Digital Library</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            Explore thousands of ebooks from top authors. Immerse yourself in worlds of fantasy, learn new skills, or dive into thrilling mysteries.
          </p>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <div className="glass rounded-2xl p-4 md:p-6 shadow-xl animate-fade-in-up animation-delay-450">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="relative flex-1 w-full">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search books by title, author, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-glass pl-12 w-full h-14 text-lg"
              />
            </div>
            
            {/* Clear Filters (visible if filters active) */}
            {(searchQuery || selectedGenre) && (
              <button 
                onClick={() => { setSearchQuery(''); setSelectedGenre(''); }}
                className="btn-secondary h-14 px-4 hidden md:flex"
                title="Clear filters"
              >
                <FilterX size={20} />
              </button>
            )}
          </div>

          {/* Genre Pills */}
          {genres.length > 0 && (
            <div className="mt-6 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
              <span className="text-sm font-medium text-slate-400 whitespace-nowrap">Filter by:</span>
              <button
                onClick={() => setSelectedGenre('')}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedGenre === '' 
                    ? 'bg-brand-500 text-white shadow-glow' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                All Genres
              </button>
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedGenre === genre 
                      ? 'bg-purple-500 text-white shadow-glow-purple' 
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4">
        {error && (
          <div className="alert-error flex items-center gap-3 mb-8">
            <FilterX className="text-rose-400" />
            <p>{error}</p>
          </div>
        )}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 min-h-[400px]">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-brand-400 animate-pulse" />
              </div>
            </div>
            <p className="mt-6 text-slate-400 font-medium tracking-widest uppercase text-sm loading-dots">
              Discovering Books
            </p>
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center flex flex-col items-center justify-center animate-fade-in">
            <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
              <Library className="w-12 h-12 text-slate-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No books found</h3>
            <p className="text-slate-400 max-w-md mx-auto mb-6">
              We couldn't find any books matching your current search or genre filters.
            </p>
            {(searchQuery || selectedGenre) && (
              <button 
                onClick={() => { setSearchQuery(''); setSelectedGenre(''); }}
                className="btn-primary"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                {selectedGenre ? `${selectedGenre} Books` : 'All Books'}
                <span className="text-sm font-normal text-slate-400 bg-slate-800 px-3 py-1 rounded-full ml-2">
                  {filteredBooks.length}
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredBooks.map((book, index) => (
                <div key={book._id} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in-up">
                  <BookCard book={book} />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
