
import React from 'react';
import { EXPLORATION_TOOLS } from '../constants';

export const UnknownExploration: React.FC = () => {
  return (
    <section className="my-16 md:my-24 text-center">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
        Ostatnia Granica: Sięgając po Nieznane Nieznane
      </h2>
      <p className="max-w-3xl mx-auto text-gray-400 mb-12">
        Strefa Nieznana to najdalszy zakątek Twojego wewnętrznego kosmosu. Aby ją odkryć, potrzebujesz specjalistycznych narzędzi eksploracyjnych. To podróż, która uwalnia ukryty potencjał i nieuświadomione zasoby.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {EXPLORATION_TOOLS.map((tool, index) => (
          <div 
            key={tool.title} 
            className="bg-gray-800/60 p-6 rounded-xl border border-purple-500/30 shadow-lg hover:shadow-purple-500/20 hover:border-purple-500 transition-all duration-300 transform hover:-translate-y-2 flex flex-col items-center"
            style={{ animation: `fadeInUp 0.5s ease-out ${1000 + index * 150}ms forwards`, opacity: 0 }}
          >
            <div className="p-4 bg-purple-900/50 rounded-full mb-4 border border-purple-700">
              {tool.icon}
            </div>
            <h3 className="text-xl font-bold text-purple-300 mb-2">{tool.title}</h3>
            <p className="text-gray-400 text-sm">{tool.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
