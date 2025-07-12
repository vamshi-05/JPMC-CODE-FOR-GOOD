import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-purple-50 text-gray-800">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-br from-purple-600 to-purple-800 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Empowering Communities, One Step at a Time
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8">
          Join hands with us to build safer, cleaner, and more inclusive neighborhoods.
        </p>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-white text-purple-700 px-6 py-3 rounded-full font-medium shadow-md hover:bg-purple-100 transition"
        >
          Explore Events
        </button>
      </div>

      {/* Mission Section */}
      <div className="py-16 px-6 md:px-16 bg-white text-center">
        <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
          We collaborate with citizens, volunteers, and local bodies to identify problems,
          run walking audits, and create actionable insights that improve public infrastructure.
        </p>
      </div>

      {/* Highlights Section */}
      <div className="bg-purple-100 py-16 px-6 md:px-16">
        <h2 className="text-2xl font-semibold text-center mb-8">Our Impact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            { title: "120+", subtitle: "Walking Audits Conducted" },
            { title: "500+", subtitle: "Issues Identified" },
            { title: "300+", subtitle: "Volunteers Engaged" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-6 text-center"
            >
              <h3 className="text-4xl font-bold text-purple-700 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-700">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto bg-purple-900 text-white py-6 px-4 text-center">
        <p>&copy; {new Date().getFullYear()} Sensing Local. All rights reserved.</p>
      </footer>
    </div>
  );
};
