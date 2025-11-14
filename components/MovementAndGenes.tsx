import React from 'react';

const DnaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.375 6.75c.5-1 1.5-1.5 2.625-1.5s2.125.5 2.625 1.5m-5.25 0v10.5m5.25-10.5v10.5m5.25-10.5c.5-1 1.5-1.5 2.625-1.5s2.125.5 2.625 1.5m-5.25 0v10.5m5.25-10.5v10.5M12 6.75v10.5" />
    </svg>
);

const HormoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-pink-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.62a8.983 8.983 0 013.361-6.867 8.21 8.21 0 00-2.422-1.332z" />
    </svg>
);

const BrainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
         <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h8.25M8.25 12h5.25M8.25 17.25h.75M12 21a9 9 0 009-9 9 9 0 00-9-9 9 9 0 00-9 9c0 2.347.94 4.466 2.475 6.05A4.5 4.5 0 009 19.5h3c1.148 0 2.22-.447 3-1.215" />
    </svg>
);

export const MovementAndGenes: React.FC = () => {
  return (
    <section className="my-16 md:my-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-cyan-300 to-sky-400">
          Ruch: Genetyczny Klucz do Twojego Potencjału
        </h2>
        <p className="max-w-4xl mx-auto text-gray-400">
          Twoje DNA to nie jest statyczny przepis, lecz dynamiczna biblioteka potencjału. Ruch fizyczny jest językiem, którym komunikujesz się ze swoim kodem genetycznym, wpływając na to, które "rozdziały" tej biblioteki zostaną odczytane. To dialog między stylem życia a dziedzictwem ewolucyjnym.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        
        <div className="bg-gray-800/50 p-8 rounded-2xl border border-cyan-500/30 shadow-lg flex flex-col transform transition duration-300 hover:scale-105 hover:shadow-cyan-500/20">
          <div className="flex items-center mb-4">
            <div className="p-3 bg-cyan-900/50 rounded-full border border-cyan-700 mr-4">
              <DnaIcon />
            </div>
            <h3 className="text-2xl font-bold text-cyan-300">Ekspresja Epigenetyczna</h3>
          </div>
          <p className="text-gray-400">
            Aktywność fizyczna działa jak "przełącznik" dla genów. Procesy takie jak metylacja DNA mogą być modyfikowane przez wysiłek. Oznacza to, że masz realny wpływ na aktywację genów odpowiedzialnych za odporność i metabolizm, wyciszając jednocześnie te, które sprzyjają chorobom.
          </p>
        </div>

        <div className="bg-gray-800/50 p-8 rounded-2xl border border-pink-500/30 shadow-lg flex flex-col transform transition duration-300 hover:scale-105 hover:shadow-pink-500/20">
          <div className="flex items-center mb-4">
            <div className="p-3 bg-pink-900/50 rounded-full border border-pink-700 mr-4">
              <HormoneIcon />
            </div>
            <h3 className="text-2xl font-bold text-pink-300">Koktajl Hormonalny</h3>
          </div>
          <p className="text-gray-400">
            Ruch reguluje kluczowe hormony: obniża poziom kortyzolu (stres), a podnosi poziom endorfin (szczęście) i dopaminy (motywacja). Jak podkreśla neurobiolog Andrew Huberman, poranna ekspozycja na światło słoneczne w połączeniu z ruchem "kotwiczy" rytm dobowy, optymalizując produkcję hormonów na cały dzień.
          </p>
        </div>

        <div className="bg-gray-800/50 p-8 rounded-2xl border border-purple-500/30 shadow-lg flex flex-col transform transition duration-300 hover:scale-105 hover:shadow-purple-500/20">
          <div className="flex items-center mb-4">
            <div className="p-3 bg-purple-900/50 rounded-full border border-purple-700 mr-4">
              <BrainIcon />
            </div>
            <h3 className="text-2xl font-bold text-purple-300">Neuroplastyczność</h3>
          </div>
          <p className="text-gray-400">
            Ćwiczenia fizyczne, zwłaszcza te wymagające nauki nowych wzorców ruchowych, stymulują produkcję BDNF (neurotroficzny czynnik pochodzenia mózgowego). To "nawóz dla mózgu", który wspiera tworzenie nowych połączeń neuronalnych, ułatwiając naukę, poprawiając pamięć i chroniąc przed chorobami neurodegeneracyjnymi.
          </p>
        </div>
      </div>
       <p className="text-center text-sm text-gray-500 mt-8">
        Źródła inspiracji: prace dr. Satchina Pandy (rytm dobowy), dr. Andrew Hubermana (neurobiologia) i książki o neuroplastyczności (np. "Mózg zmienia się sam").
      </p>
    </section>
  );
};