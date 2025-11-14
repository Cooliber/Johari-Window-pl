
import React from 'react';

const AsteroidIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.7)]" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 5a1 1 0 000 2h1a1 1 0 100-2H7zM4 9a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5 1a1 1 0 000 2h2a1 1 0 100-2H9zm4-3a1 1 0 110 2h1a1 1 0 110-2h-1zM4.293 4.293a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zm11.414 0a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 0zM14 9a1 1 0 00-1 1v1a1 1 0 102 0v-1a1 1 0 00-1-1zm-4 4a1 1 0 110 2h1a1 1 0 110-2h-1z" clipRule="evenodd" />
    </svg>
)

export const MetaphorConclusion: React.FC = () => {
    return (
        <section className="my-16 md:my-24 p-8 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900/50 border border-indigo-700/50 relative overflow-hidden">
             <div className="absolute -top-10 -right-10 opacity-20">
                <AsteroidIcon />
             </div>
             <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-400">Twoje "Nieznane" to Kopalnia na Asteroidach</span>
                </h2>
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="md:w-3/4">
                        <p className="text-gray-300 mb-4">
                            Marzenia o kopalniach na asteroidach to wizja sięgania po niewyobrażalne zasoby, które zrewolucjonizują naszą przyszłość. Twoja Strefa Nieznana jest dokładnie tym samym - kosmiczną skarbnicą pełną cennych "metali", takich jak ukryte talenty, nieodkryte pasje i nieświadome siły.
                        </p>
                        <p className="text-gray-300">
                            Tak jak woda z asteroid może stać się paliwem do dalszych podróży, tak odkrycie własnych "nieznanych nieznanych" daje energię do rozwoju, przekraczania granic i budowania nowej, lepszej wersji siebie. To nie tylko samopoznanie - to wydobywanie surowców dla Twojej osobistej, międzyplanetarnej cywilizacji.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
