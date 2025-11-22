import React from 'react';
import { Link } from 'react-router-dom';

const SERVICES = [
  { 
    title: "Primary Care", 
    price: "From $50",
    features: ["Annual Physicals", "Sick Visits", "Preventive Screenings"],
    cta: "Book Appointment"
  },
  { 
    title: "Telemedicine", 
    price: "From $30",
    features: ["24/7 Access", "Prescription Refills", "Follow-up Consultations"],
    cta: "Start Video Call"
  },
  { 
    title: "Mental Health", 
    price: "From $80",
    features: ["Therapy Sessions", "Psychiatric Evaluation", "Support Groups"],
    cta: "Find a Therapist"
  },
  { 
    title: "Specialist Referrals", 
    price: "Varies",
    features: ["Cardiology", "Dermatology", "Orthopedics Network"],
    cta: "Request Referral"
  }
];

export const Services: React.FC = () => {
  return (
    <main className="flex-grow bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sky-600 font-bold tracking-wide uppercase text-sm">Our Offerings</span>
          <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Healthcare Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Accessible, affordable, and high-quality care tailored to your lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300">
              <div className="p-6 border-b border-gray-50 bg-gray-50">
                <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                <p className="text-sky-600 font-bold mt-2">{service.price}</p>
              </div>
              <div className="p-6 flex-grow">
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-600 text-sm">
                      <span className="text-green-500 mr-2">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 pt-0">
                <button className="w-full py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg transition-colors">
                  {service.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-center bg-indigo-900 text-white rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-12 md:w-1/2">
            <h2 className="text-3xl font-bold mb-4">For Healthcare Providers</h2>
            <p className="text-indigo-200 mb-6 leading-relaxed">
              Join our network of top-tier professionals. Manage patients, track compliance, and expand your practice with our digital tools.
            </p>
            <Link to="/register" className="inline-block bg-white text-indigo-900 px-6 py-3 rounded-lg font-bold hover:bg-indigo-50 transition">
              Join Network
            </Link>
          </div>
          <div className="md:w-1/2 bg-indigo-800 h-64 md:h-auto flex items-center justify-center">
             <span className="text-8xl">🩺</span>
          </div>
        </div>
      </div>
    </main>
  );
};