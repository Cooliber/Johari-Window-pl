
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center my-12 md:my-20">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 mb-4 animate-fade-in-down">
        Okno Johari
      </h1>
      <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 font-light animate-fade-in-down" style={{ animationDelay: '0.3s' }}>
        Twoja Kosmiczna Odyseja do Samoświadomości
      </p>
      <p className="max-w-3xl mx-auto mt-6 text-gray-400 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        Model Okna Johari to psychologiczna mapa gwiazd, która oświetla to, co wiesz o sobie, co inni wiedzą o Tobie, i co najważniejsze - jak odkryć galaktyki ukrytego potencjału.
      </p>
    </header>
  );
};
