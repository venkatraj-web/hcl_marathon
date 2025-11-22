import React from 'react';
import { Link } from 'react-router-dom';

export const PublicFooter: React.FC = () => (
  <footer className="bg-gray-900 text-gray-400 py-12 text-sm mt-auto border-t border-gray-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-1 md:col-span-2">
          <h4 className="text-white text-xl font-bold mb-4 flex items-center gap-2">🏥 HealthPortal 360</h4>
          <p className="text-gray-400 mb-4 max-w-sm leading-relaxed">
            Your trusted partner in wellness and health management. We provide cutting-edge digital tools to connect patients with providers.
          </p>
          <div className="flex space-x-4">
             {/* Social placeholders */}
             <span className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-sky-600 hover:text-white transition cursor-pointer">X</span>
             <span className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-sky-600 hover:text-white transition cursor-pointer">in</span>
             <span className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-sky-600 hover:text-white transition cursor-pointer">f</span>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Quick Links</h4>
          <ul className="space-y-2">
             <li><Link to="/topics" className="hover:text-sky-400 transition">Health Topics</Link></li>
             <li><Link to="/services" className="hover:text-sky-400 transition">Our Services</Link></li>
             <li><Link to="/contact" className="hover:text-sky-400 transition">Contact Us</Link></li>
             <li><Link to="/login" className="hover:text-sky-400 transition">Portal Login</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Contact</h4>
          <ul className="space-y-3">
            <li className="flex items-start space-x-3">
              <span>📍</span>
              <span>123 Wellness Way,<br/>Health City, HC 90210</span>
            </li>
            <li className="flex items-center space-x-3">
              <span>📧</span>
              <span>support@healthportal360.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <span>📞</span>
              <span>1-800-HEALTH-360</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; 2024 HealthPortal 360. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);