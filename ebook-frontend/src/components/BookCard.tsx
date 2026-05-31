import React from 'react';
import { Link } from 'react-router-dom';
import { Book, Eye, Calendar, Tag } from 'lucide-react';
import { Book as BookType } from '../types';

interface BookCardProps {
  book: BookType;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const authorName = typeof book.author === 'string' ? book.author : book.author.name;

  return (
    <div className="glass-hover rounded-2xl overflow-hidden group flex flex-col h-full animate-fade-in-up">
      {/* Cover Image Container */}
      <div className="relative aspect-[3/4] bg-slate-800 overflow-hidden">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-brand-900 to-slate-900">
            <Book size={48} className="text-brand-500/50 mb-2" />
            <span className="text-xs text-brand-500/50 uppercase tracking-widest font-semibold">No Cover</span>
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <Link
            to={`/book/${book._id}`}
            className="btn-primary w-full shadow-glow transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100"
          >
            <Eye size={18} />
            View Details
          </Link>
        </div>
        
        {/* Genre Badge */}
        <div className="absolute top-3 right-3">
          <span className="genre-pill shadow-lg bg-slate-950/80 backdrop-blur-md">
            {book.genre}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-lg text-white line-clamp-1 mb-1 group-hover:text-brand-400 transition-colors">
          {book.title}
        </h3>
        
        <p className="text-sm text-slate-400 mb-4 line-clamp-1">
          by <span className="text-slate-300 font-medium">{authorName}</span>
        </p>
        
        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-brand-500/70" />
            <span>{new Date(book.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Tag size={14} className="text-purple-500/70" />
            <span>{book.genre}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
