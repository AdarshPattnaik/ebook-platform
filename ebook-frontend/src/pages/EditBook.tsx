import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { bookAPI } from '../utils/api';
import { Book } from '../types';
import { Upload, ArrowLeft, BookOpen, FileText, Image as ImageIcon, CheckCircle2, AlertCircle, Save } from 'lucide-react';

const EditBook: React.FC = () => {
  const navigate = useNavigate();
  const { bookId } = useParams<{ bookId: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
  });
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [bookFile, setBookFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  const genres = [
    'Fiction', 'Non-Fiction', 'Science', 'History', 'Mystery', 
    'Romance', 'Fantasy', 'Technology', 'Self-Help', 'Biography', 'Other'
  ];

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await bookAPI.getBook(bookId!);
        setBook(response.data);
        setFormData({
          title: response.data.title,
          genre: response.data.genre,
        });
      } catch (err: any) {
        setError('Failed to load book details');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBook();
  }, [bookId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCoverImage(e.target.files[0]);
      setError('');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setBookFile(e.target.files[0]);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    if (!formData.genre) {
      setError('Genre is required');
      return;
    }

    setIsUpdating(true);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('genre', formData.genre);

      if (bookFile) {
        data.append('file', bookFile);
      }

      if (coverImage) {
        data.append('coverImage', coverImage);
      }

      await bookAPI.updateBook(bookId!, data);
      navigate(`/book/${bookId}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update book');
      console.error(err);
    } finally {
      setIsUpdating(false);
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
          Loading editor
        </p>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 max-w-4xl mx-auto px-4 relative">
      {/* Background Decor */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl animate-pulse pointer-events-none -z-10"></div>
      
      <Link to={`/my-books`} className="inline-flex items-center gap-2 text-slate-400 hover:text-brand-400 transition-colors mb-6 group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Cancel editing
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2 tracking-tight">
          Edit <span className="text-gradient">Book Details</span>
        </h1>
        <p className="text-slate-400">Update information and files for "{book?.title}"</p>
      </div>

      <div className="glass rounded-3xl p-8 shadow-2xl animate-fade-in-up">
        {error && (
          <div className="alert-error flex items-center gap-3 mb-8">
            <AlertCircle size={20} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Book Info Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2 border-b border-white/10 pb-4">
                <BookOpen size={20} className="text-brand-400" />
                Book Information
              </h3>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">Book Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="input-glass"
                  placeholder="The Great Adventure"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">Genre</label>
                <select
                  name="genre"
                  value={formData.genre}
                  onChange={handleInputChange}
                  required
                  className="select-glass"
                >
                  <option value="" disabled className="bg-slate-900">Select a genre</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre} className="bg-slate-900">
                      {genre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Files Section */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2 border-b border-white/10 pb-4">
                <Upload size={20} className="text-purple-400" />
                Update Files <span className="text-sm font-normal text-slate-500">(Optional)</span>
              </h3>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-medium text-slate-300">
                    Cover Image
                  </label>
                  {book?.coverImage && !coverImage && (
                    <span className="text-xs text-brand-400 bg-brand-500/10 px-2 py-1 rounded">Current active</span>
                  )}
                </div>
                
                <div className={`upload-zone relative overflow-hidden group ${coverImage ? 'border-brand-500/50 bg-brand-500/5' : ''}`}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    title="Upload new cover image"
                  />
                  <div className="flex flex-col items-center justify-center pointer-events-none relative z-0">
                    {coverImage ? (
                      <>
                        <CheckCircle2 size={36} className="text-brand-400 mb-3" />
                        <p className="text-white font-medium mb-1 truncate max-w-[200px]">{coverImage.name}</p>
                        <p className="text-sm text-brand-400">Click to change image</p>
                      </>
                    ) : (
                      <>
                        {book?.coverImage ? (
                          <div className="absolute inset-0 opacity-10">
                            <img src={book.coverImage} alt="current" className="w-full h-full object-cover blur-sm" />
                          </div>
                        ) : null}
                        <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-500/20 group-hover:text-brand-400 transition-colors z-10 relative">
                          <ImageIcon size={28} className="text-slate-400 group-hover:text-brand-400" />
                        </div>
                        <p className="text-white font-medium mb-1 z-10 relative">Upload new cover</p>
                        <p className="text-sm text-slate-400 z-10 relative">Leaves current if empty</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-medium text-slate-300">
                    Book File
                  </label>
                  {book?.file && !bookFile && (
                    <span className="text-xs text-purple-400 bg-purple-500/10 px-2 py-1 rounded truncate max-w-[150px]">
                      {book.file.split('/').pop()}
                    </span>
                  )}
                </div>
                
                <div className={`upload-zone relative overflow-hidden group ${bookFile ? 'border-purple-500/50 bg-purple-500/5' : ''}`}>
                  <input
                    type="file"
                    accept=".pdf,.epub,.txt"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    title="Upload new book file"
                  />
                  <div className="flex flex-col items-center justify-center pointer-events-none">
                    {bookFile ? (
                      <>
                        <CheckCircle2 size={36} className="text-purple-400 mb-3" />
                        <p className="text-white font-medium mb-1 truncate max-w-[200px]">{bookFile.name}</p>
                        <p className="text-sm text-purple-400">Click to change file</p>
                      </>
                    ) : (
                      <>
                        <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-colors">
                          <FileText size={28} className="text-slate-400 group-hover:text-purple-400" />
                        </div>
                        <p className="text-white font-medium mb-1">Upload new PDF</p>
                        <p className="text-sm text-slate-400">Leaves current if empty</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-end">
            <button
              type="button"
              onClick={() => navigate(`/book/${bookId}`)}
              className="btn-secondary sm:w-auto w-full"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="btn-primary sm:w-auto w-full min-w-[200px]"
            >
              {isUpdating ? (
                <span className="flex items-center gap-2 justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Saving Changes...
                </span>
              ) : (
                <span className="flex items-center gap-2 justify-center">
                  <Save size={20} />
                  Save Changes
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBook;
