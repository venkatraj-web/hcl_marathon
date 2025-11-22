import React from 'react';
import { Link } from 'react-router-dom';

const TOPICS = [
  { icon: '🥗', title: 'Nutrition & Diet', desc: 'Guides on balanced eating, supplements, and healthy recipes.' },
  { icon: '🧘', title: 'Mental Health', desc: 'Resources for stress management, anxiety, and emotional wellness.' },
  { icon: '🏃', title: 'Fitness & Exercise', desc: 'Workout plans, tips for staying active, and recovery advice.' },
  { icon: '😴', title: 'Sleep Hygiene', desc: 'Techniques to improve sleep quality and beat insomnia.' },
  { icon: '🩺', title: 'Disease Prevention', desc: 'Information on vaccines, screenings, and chronic condition management.' },
  { icon: '👶', title: 'Pediatrics', desc: 'Health tips for infants, children, and adolescents.' },
  { icon: '👵', title: 'Senior Health', desc: 'Healthy aging, mobility, and cognitive health resources.' },
  { icon: '💊', title: 'Medication Safety', desc: 'Understanding prescriptions, interactions, and side effects.' },
];

export const HealthTopics: React.FC = () => {
  return (
    <main className="flex-grow bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Health Topics</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive guides and expert advice on the health issues that matter most to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOPICS.map((topic, idx) => (
            <Link 
              key={idx} 
              to={`/article/${topic.title}`}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-sky-200 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 bg-sky-50 w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-sky-100 transition">
                {topic.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-sky-600 transition">{topic.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{topic.desc}</p>
            </Link>
          ))}
        </div>

        <div className="mt-16 bg-sky-600 rounded-2xl p-8 md:p-12 text-white text-center shadow-xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-white opacity-5 skew-x-12 transform scale-150"></div>
           <div className="relative z-10">
             <h2 className="text-3xl font-bold mb-4">Can't find what you're looking for?</h2>
             <p className="text-sky-100 mb-8 max-w-xl mx-auto">Our library is constantly expanding. Use our advanced search to find specific articles or consult with a provider.</p>
             <button className="bg-white text-sky-600 px-8 py-3 rounded-lg font-bold hover:bg-sky-50 transition shadow-lg">
               Search Library
             </button>
           </div>
        </div>
      </div>
    </main>
  );
};