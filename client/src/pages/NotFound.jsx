import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-cardBg border border-cardBorder rounded-2xl shadow-2xl p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-amber-500"></div>

        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mx-auto mb-6 shadow-glow">
          <AlertTriangle className="w-8 h-8 animate-bounce" />
        </div>

        <h1 className="text-4xl font-black text-white tracking-tight">404</h1>
        <h2 className="text-xl font-bold text-gray-200 mt-2">Page Not Found</h2>
        <p className="mt-2 text-sm text-gray-400 max-w-sm mx-auto">
          The page or short link you are looking for does not exist, has expired, or may have been deleted.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/dashboard"
            className="w-full sm:w-auto px-6 py-3 bg-primary hover:bg-primaryHover text-white font-semibold rounded-xl shadow-glow flex items-center justify-center gap-2 transition-all duration-200 active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Go to Dashboard</span>
          </Link>
          
          <Link
            to="/login"
            className="w-full sm:w-auto px-6 py-3 bg-darkBg hover:bg-cardBorder border border-cardBorder text-gray-300 hover:text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all duration-200 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
