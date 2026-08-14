import React, { useState, useEffect } from 'react';
import api from '../services/api.js';
import UrlTable from '../components/UrlTable.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { Link as LinkIcon, Sparkles, Loader2, AlertCircle, CheckCircle2, ArrowRight, Clock } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const [urls, setUrls] = useState([]);
  const [originalUrl, setOriginalUrl] = useState('');
  const [expiresIn, setExpiresIn] = useState('');
  const [loading, setLoading] = useState(true);
  const [shortening, setShortening] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchMyUrls = async () => {
    try {
      setLoading(true);
      const res = await api.get('/url');
      if (res.data?.success) {
        setUrls(res.data.urls);
      }
    } catch (err) {
      console.error('Failed to fetch URLs:', err);
      setError('Could not load URL history. Please refresh.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyUrls();
  }, []);

  const showSuccessBanner = (message) => {
    setSuccess(message);
    setTimeout(() => {
      setSuccess('');
    }, 4000);
  };

  const handleShorten = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!originalUrl.trim()) {
      setError('Please paste a long URL first');
      return;
    }

    setShortening(true);
    try {
      const payload = { originalUrl };
      if (expiresIn) {
        payload.expiresInDays = expiresIn;
      }
      const res = await api.post('/url', payload);
      
      if (res.data?.success) {
        setUrls([res.data.url, ...urls]);
        setOriginalUrl('');
        showSuccessBanner('URL shortened successfully! You can copy it from the table below.');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to shorten URL. Please check the URL format.';
      setError(msg);
    } finally {
      setShortening(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this short link? Any clicks to it will stop working immediately.')) {
      return;
    }

    setDeletingId(id);
    setError('');
    try {
      const res = await api.delete(`/url/${id}`);
      if (res.data?.success) {
        setUrls(urls.filter((item) => item._id !== id));
        showSuccessBanner('Short link deleted successfully');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete link.';
      setError(msg);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cardBorder pb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center justify-center sm:justify-start gap-2.5">
            <span>Dashboard</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold">
              PRO
            </span>
          </h1>
          <p className="mt-1.5 text-sm text-gray-400">
            Welcome back, <span className="text-white font-medium">{user?.name}</span>. Shorten web URLs and manage your link history.
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 animate-fadeIn">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-8 p-4 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center gap-3 text-green-400 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 shrink-0 animate-bounce" />
          <span className="text-sm font-medium">{success}</span>
        </div>
      )}

      <div className="bg-cardBg border border-cardBorder rounded-2xl p-6 sm:p-8 shadow-2xl mb-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-blue-400 to-indigo-500"></div>

        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold text-white">Create a New Short Link</h2>
        </div>
        <p className="text-xs text-gray-400 mb-6">
          Paste any long web address (e.g., https://google.com/search?q=react) to generate an instant, shareable short URL.
        </p>

        <form onSubmit={handleShorten} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
              <LinkIcon className="w-5 h-5" />
            </div>
            <input
              type="url"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              placeholder="Paste long web URL here (must start with http:// or https://)..."
              required
              className="w-full pl-12 pr-4 py-3.5 bg-darkBg border border-cardBorder rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
            />
          </div>

          <div className="relative sm:w-48 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
              <Clock className="w-5 h-5" />
            </div>
            <select
              value={expiresIn}
              onChange={(e) => setExpiresIn(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 bg-darkBg border border-cardBorder rounded-xl text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 appearance-none"
            >
              <option value="">Never expire</option>
              <option value="1">Expire in 1 Day</option>
              <option value="7">Expire in 7 Days</option>
              <option value="30">Expire in 30 Days</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={shortening}
            className="sm:w-auto px-8 py-3.5 bg-primary hover:bg-primaryHover text-white font-semibold rounded-xl shadow-glow flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed shrink-0 focus:outline-none"
          >
            {shortening ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Shortening...</span>
              </>
            ) : (
              <>
                <span>Shorten URL</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white tracking-tight">
            Your Shortened Links ({urls.length})
          </h2>
          {urls.length > 0 && (
            <span className="text-xs text-gray-400">
              Click any short link to test redirection
            </span>
          )}
        </div>

        {loading ? (
          <div className="bg-cardBg border border-cardBorder rounded-2xl p-16 flex flex-col items-center justify-center text-gray-400 shadow-xl">
            <Loader2 className="w-8 h-8 text-primary animate-spin mb-3" />
            <span className="text-sm font-medium">Loading your link history...</span>
          </div>
        ) : (
          <UrlTable
            urls={urls}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
