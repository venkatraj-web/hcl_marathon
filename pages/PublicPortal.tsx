import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HealthArticle } from '../types';
import { getHealthArticles } from '../services/geminiService';

export const PublicPortal: React.FC = () => {
  const [articles, setArticles] = useState<HealthArticle[]>([]);

  useEffect(() => {
    getHealthArticles().then(data => {
      const formatted = data.map((d, i) => ({
        id: i.toString(),
        title: d.title,
        summary: d.summary,
        category: 'General Health'
      }));
      setArticles(formatted);
    });
  }, []);

  return (
    <main className="flex-grow bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-sky-600 to-sky-500 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Your Health, Reimagined.</h1>
          <p className="text-xl md:text-2xl text-sky-100 max-w-3xl mx-auto font-light">
            Track your goals, connect with providers, and access personalized insights all in one secure place.
          </p>
          <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="bg-white text-sky-600 px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-sky-50 transition transform hover:-translate-y-1">
              Get Started Today
            </Link>
            <Link to="/services" className="bg-sky-700 text-white border border-sky-400 px-8 py-4 rounded-lg font-bold text-lg hover:bg-sky-800 transition">
              View Services
            </Link>
          </div>
        </div>
      </div>

      <div className="py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Latest Health Information</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Stay informed with the latest updates, guidelines, and wellness advice for a healthier life.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {articles.length === 0 ? (
              // Skeletons
              [1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6 mb-6"></div>
                  <div className="h-10 bg-gray-200 rounded w-1/3"></div>
                </div>
              ))
            ) : (
              articles.map((article) => (
                <div key={article.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col">
                  <div className="mb-4">
                    <span className="bg-sky-100 text-sky-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">{article.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{article.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow text-sm">{article.summary}</p>
                  <Link 
                    to={`/article/${encodeURIComponent(article.title)}`} 
                    className="inline-block text-center bg-gray-50 hover:bg-sky-500 hover:text-white text-gray-700 px-5 py-2 rounded transition-colors font-medium"
                  >
                    Read More
                  </Link>
                </div>
              ))
            )}
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 md:p-16 text-center text-white shadow-xl">
             <h2 className="text-3xl font-bold mb-6">Ready to take control?</h2>
             <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Join thousands of patients who are actively managing their health with HealthPortal 360.</p>
             <Link to="/register" className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-lg font-bold transition shadow-lg">Create Free Account</Link>
          </div>

        </div>
      </div>
    </main>
  );
};