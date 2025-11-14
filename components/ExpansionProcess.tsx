
import React from 'react';

const ArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-12 h-12 text-cyan-400 ${className}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
    </svg>
);


export const ExpansionProcess: React.FC = () => {
    return (
        <section className="my-16 md:my-24 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400">Jak Rozszerzyć Strefę Otwartą?</h2>
            <p className="max-w-3xl mx-auto text-gray-400 mb-12">Celem jest maksymalizacja Strefy Otwartej. Im jest większa, tym bardziej efektywna staje się komunikacja i głębsze relacje. Osiągamy to na dwa główne sposoby:</p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4">
                {/* Blind Spot to Open Area */}
                <div className="flex flex-col items-center w-full md:w-1/3">
                    <div className="p-4 bg-yellow-500/10 border-2 border-yellow-500 rounded-lg text-center h-24 flex items-center justify-center w-48">
                        <span className="font-bold text-yellow-300">Ślepa Plamka</span>
                    </div>
                    <div className="my-4 text-center">
                        <p className="font-bold text-cyan-300">Feedback</p>
                        <p className="text-sm text-gray-400">(Informacja Zwrotna)</p>
                    </div>
                </div>

                <ArrowIcon />

                <div className="p-6 bg-cyan-500/10 border-2 border-cyan-500 rounded-lg text-center h-24 flex items-center justify-center w-48 font-bold text-cyan-300">
                    Strefa Otwarta
                </div>
                
                <ArrowIcon className="transform rotate-180"/>

                {/* Hidden Area to Open Area */}
                <div className="flex flex-col items-center w-full md:w-1/3">
                    <div className="my-4 text-center">
                        <p className="font-bold text-cyan-300">Disclosure</p>
                        <p className="text-sm text-gray-400">(Ujawnianie Siebie)</p>
                    </div>
                    <div className="p-4 bg-blue-500/10 border-2 border-blue-500 rounded-lg text-center h-24 flex items-center justify-center w-48">
                        <span className="font-bold text-blue-300">Strefa Ukryta</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
