import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="flex-grow bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
          
          <div className="p-8 md:p-12 bg-sky-600 text-white">
            <h1 className="text-3xl font-bold mb-6">Get in Touch</h1>
            <p className="text-sky-100 mb-8 leading-relaxed">
              Have questions about our services or need technical support? We're here to help. Fill out the form or use our contact details.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-sky-500 p-2 rounded-lg">📍</div>
                <div>
                  <h3 className="font-bold text-lg">Visit Us</h3>
                  <p className="text-sky-100 text-sm">123 Wellness Way<br/>Suite 400<br/>Health City, HC 90210</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-sky-500 p-2 rounded-lg">📞</div>
                <div>
                  <h3 className="font-bold text-lg">Call Us</h3>
                  <p className="text-sky-100 text-sm">Mon-Fri from 8am to 5pm.</p>
                  <p className="font-bold mt-1">1-800-HEALTH-360</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-sky-500 p-2 rounded-lg">✉️</div>
                <div>
                  <h3 className="font-bold text-lg">Email Us</h3>
                  <p className="text-sky-100 text-sm">Send us your query anytime!</p>
                  <p className="font-bold mt-1">support@healthportal360.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mb-4">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                <p className="text-gray-500">Thank you for contacting us. We will get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSent(false)} 
                  className="mt-8 text-sky-600 font-medium hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none" placeholder="John Doe" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none" placeholder="john@example.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none">
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Billing Question</option>
                    <option>Provider Partnership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none" placeholder="How can we help you?" required></textarea>
                </div>
                <button type="submit" className="w-full bg-sky-600 text-white font-bold py-3 rounded-lg hover:bg-sky-700 transition shadow-md">
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </main>
  );
};