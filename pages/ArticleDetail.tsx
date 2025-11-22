import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArticleContent } from '../services/geminiService';

export const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  
  // Decode the ID (which we'll use as the title for simplicity in this demo)
  const title = decodeURIComponent(id || 'Health News');

  useEffect(() => {
    setLoading(true);
    getArticleContent(title).then(text => {
      setContent(text);
      setLoading(false);
    });
  }, [title]);

  return (
    <main className="flex-grow bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center text-sky-600 hover:text-sky-700 font-medium mb-8 transition">
          ← Back to Home
        </Link>

        <article className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="h-64 bg-gradient-to-r from-sky-500 to-indigo-600 relative">
             <div className="absolute inset-0 bg-black bg-opacity-20"></div>
             <div className="absolute bottom-0 left-0 p-8 text-white">
                <span className="bg-white bg-opacity-20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 inline-block">
                  Health Insights
                </span>
                <h1 className="text-3xl md:text-4xl font-bold shadow-sm">{title}</h1>
             </div>
          </div>
          
          <div className="p-8 md:p-12">
            {loading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-32 bg-gray-100 rounded w-full mt-8"></div>
              </div>
            ) : (
              <div 
                className="prose prose-lg prose-sky max-w-none text-gray-600"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}
            
            <div className="mt-12 pt-8 border-t border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4">Share this article</h3>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium transition">Facebook</button>
                <button className="px-4 py-2 bg-sky-400 text-white rounded hover:bg-sky-500 text-sm font-medium transition">Twitter</button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium transition">Copy Link</button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
};