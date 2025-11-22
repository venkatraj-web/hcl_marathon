import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

export const PublicHeader: React.FC = () => {
  const { user } = useAppSelector(state => state.auth);

  return (
    <header className="bg-sky-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center gap-2 tracking-tight">
          🏥 HealthPortal
        </Link>
        
        <div className="hidden md:flex items-center space-x-1">
          <Link to="/" className="px-3 py-2 rounded hover:bg-sky-700 hover:text-sky-100 transition font-medium">Home</Link>
          <Link to="/topics" className="px-3 py-2 rounded hover:bg-sky-700 hover:text-sky-100 transition font-medium">Health Topics</Link>
          <Link to="/services" className="px-3 py-2 rounded hover:bg-sky-700 hover:text-sky-100 transition font-medium">Services</Link>
          <Link to="/contact" className="px-3 py-2 rounded hover:bg-sky-700 hover:text-sky-100 transition font-medium">Contact</Link>
        </div>

        <div className="flex items-center space-x-4">
          {user ? (
            <Link 
              to="/dashboard"
              className="hidden md:block bg-white text-sky-600 px-5 py-2 rounded-full font-bold shadow-sm hover:shadow-md hover:bg-sky-50 transition transform hover:-translate-y-0.5"
            >
              Go to Dashboard
            </Link>
          ) : (
            <Link 
              to="/login"
              className="hidden md:block bg-white text-sky-600 px-5 py-2 rounded-full font-bold shadow-sm hover:shadow-md hover:bg-sky-50 transition transform hover:-translate-y-0.5"
            >
              Login
            </Link>
          )}
        </div>
        
        {/* Mobile menu button placeholder */}
      </div>
    </header>
  );
};