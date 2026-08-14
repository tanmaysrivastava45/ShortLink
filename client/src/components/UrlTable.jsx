import React, { useState } from 'react';
import { Copy, Check, Trash2, ExternalLink, Calendar, Link as LinkIcon, Loader2, Clock } from 'lucide-react';

const UrlTable = ({ urls, onDelete, deletingId }) => {
  const [copiedId, setCopiedId] = useState(null);

  const getFullShortUrl = (shortCode) => {
    const baseUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';
    return `${baseUrl}/${shortCode}`;
  };

  const handleCopy = (url) => {
    const fullUrl = getFullShortUrl(url.shortCode);
    navigator.clipboard.writeText(fullUrl);
    
    setCopiedId(url._id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (!urls || urls.length === 0) {
    return (
      <div className="bg-cardBg border border-cardBorder rounded-2xl p-12 text-center shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mx-auto mb-4 shadow-glow">
          <LinkIcon className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-white">No shortened links yet</h3>
        <p className="mt-1 text-sm text-gray-400 max-w-sm mx-auto">
          Paste your first long web address in the input field above to generate a trackable short link!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-cardBg border border-cardBorder rounded-2xl shadow-2xl overflow-hidden transition-all duration-300">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-cardBorder bg-darkBg/50 text-xs font-semibold uppercase tracking-wider text-gray-400">
              <th className="py-4 px-6">Original URL</th>
              <th className="py-4 px-6">Short URL</th>
              <th className="py-4 px-6">Created At</th>
              <th className="py-4 px-6">Expires At</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-cardBorder text-sm">
            {urls.map((item) => {
              const fullShortUrl = getFullShortUrl(item.shortCode);
              const isCopied = copiedId === item._id;
              const isDeleting = deletingId === item._id;

              return (
                <tr
                  key={item._id}
                  className="hover:bg-darkBg/30 transition-colors group"
                >
                  <td className="py-4 px-6 max-w-xs sm:max-w-md">
                    <div className="flex items-center gap-2">
                      <a
                        href={item.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-white truncate transition-colors flex items-center gap-1.5 font-medium group/link"
                        title={item.originalUrl}
                      >
                        <span className="truncate">{item.originalUrl}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover/link:opacity-100 transition-opacity text-gray-400 shrink-0" />
                      </a>
                    </div>
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap">
                    <a
                      href={fullShortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary font-semibold hover:bg-primary hover:text-white transition-all duration-200"
                    >
                      <span>{import.meta.env.VITE_SERVER_URL ? import.meta.env.VITE_SERVER_URL.replace(/https?:\/\//, '') : 'localhost:5000'}/{item.shortCode}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap text-gray-400">
                    <div className="flex items-center gap-1.5 text-xs">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      <span>{formatDate(item.createdAt)}</span>
                    </div>
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap text-gray-400">
                    <div className="flex items-center gap-1.5 text-xs">
                      <Clock className="w-3.5 h-3.5 text-gray-500" />
                      <span>{item.expiresAt ? formatDate(item.expiresAt) : 'Never'}</span>
                    </div>
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleCopy(item)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 focus:outline-none ${
                          isCopied
                            ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                            : 'bg-darkBg border border-cardBorder text-gray-300 hover:text-white hover:border-gray-500 active:scale-95'
                        }`}
                        title="Copy short link to clipboard"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-400 animate-bounce" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => onDelete(item._id)}
                        disabled={isDeleting}
                        className="inline-flex items-center justify-center p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none"
                        title="Delete short link"
                      >
                        {isDeleting ? (
                          <Loader2 className="w-4 h-4 animate-spin text-red-400" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UrlTable;
