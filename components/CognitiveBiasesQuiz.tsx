import React, { useState } from 'react';
import { COGNITIVE_BIASES_QUIZ_DATA } from '../constants';

type AnswerState = 'unanswered' | 'correct' | 'incorrect';

export const CognitiveBiasesQuiz: React.FC = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
    const [showResults, setShowResults] = useState(false);

    const currentQuestion = COGNITIVE_BIASES_QUIZ_DATA[currentQuestionIndex];

    const handleAnswer = (optionIndex: number) => {
        if (answerState !== 'unanswered') return;

        setSelectedOption(optionIndex);
        const isCorrect = optionIndex === currentQuestion.correctAnswer;

        if (isCorrect) {
            setScore(score + 1);
            setAnswerState('correct');
        } else {
            setAnswerState('incorrect');
        }
    };

    const handleNext = () => {
        const nextQuestion = currentQuestionIndex + 1;
        if (nextQuestion < COGNITIVE_BIASES_QUIZ_DATA.length) {
            setCurrentQuestionIndex(nextQuestion);
            setSelectedOption(null);
            setAnswerState('unanswered');
        } else {
            setShowResults(true);
        }
    };

    const handleRestart = () => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setSelectedOption(null);
        setAnswerState('unanswered');
        setShowResults(false);
    };

    const getButtonClass = (index: number) => {
        if (answerState === 'unanswered') {
            return 'bg-gray-700 hover:bg-purple-600';
        }
        const correctIndex = currentQuestion.correctAnswer;

        if (index === correctIndex) {
            return 'bg-green-600';
        }
        if (index === selectedOption) {
            return 'bg-red-600';
        }
        return 'bg-gray-700 opacity-50';
    };

    if (showResults) {
        return (
            <section className="my-16 md:my-24 text-center p-8 bg-gray-800/50 rounded-2xl border border-purple-500/30">
                <h2 className="text-3xl font-bold text-purple-300 mb-4">Wyniki Quizu</h2>
                <p className="text-xl text-gray-300 mb-6">
                    Twój wynik: <span className="font-bold text-cyan-400">{score}</span> / <span className="font-bold">{COGNITIVE_BIASES_QUIZ_DATA.length}</span>
                </p>
                <button
                    onClick={handleRestart}
                    className="px-8 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition-colors"
                >
                    Spróbuj ponownie
                </button>
            </section>
        );
    }

    return (
        <section className="my-16 md:my-24 p-8 bg-gray-800/50 rounded-2xl border border-purple-500/30">
            <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                    Quiz: Czy Rozpoznasz Pułapki Myślenia?
                </h2>
                <p className="text-gray-400 mb-8">Pytanie {currentQuestionIndex + 1} z {COGNITIVE_BIASES_QUIZ_DATA.length}</p>
            </div>
            
            <div className="max-w-2xl mx-auto">
                <p className="text-lg text-center text-gray-200 mb-8">{currentQuestion.question}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswer(index)}
                            disabled={answerState !== 'unanswered'}
                            className={`p-4 rounded-lg text-white font-semibold transition-all duration-300 ${getButtonClass(index)} disabled:cursor-not-allowed`}
                        >
                            {option.text}
                        </button>
                    ))}
                </div>
                
                {answerState !== 'unanswered' && (
                    <div className="mt-8 text-center p-4 bg-gray-900 rounded-lg">
                        <p className={`font-bold text-xl mb-2 ${answerState === 'correct' ? 'text-green-400' : 'text-red-400'}`}>
                            {answerState === 'correct' ? 'Poprawna odpowiedź!' : 'Niestety, to nie to.'}
                        </p>
                        <p className="text-gray-400">{currentQuestion.explanation}</p>
                        <button 
                            onClick={handleNext} 
                            className="mt-6 px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-700 transition-colors"
                        >
                            {currentQuestionIndex < COGNITIVE_BIASES_QUIZ_DATA.length - 1 ? 'Następne pytanie' : 'Zobacz wyniki'}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};