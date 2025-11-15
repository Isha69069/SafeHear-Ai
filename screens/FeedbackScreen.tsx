import React, { useState } from 'react';
import { Screen } from '../types';
import GradientContainer from '../components/GradientContainer';

interface FeedbackScreenProps {
  setScreen: (screen: Screen) => void;
}

const StarRating: React.FC<{rating: number, setRating: (r: number) => void}> = ({rating, setRating}) => (
    <div className="flex space-x-2 text-4xl">
        {[1, 2, 3, 4, 5].map(star => (
            <button key={star} onClick={() => setRating(star)} className={`transform transition-transform hover:scale-125 ${star <= rating ? 'text-yellow-400' : 'text-white/50'}`}>
                ★
            </button>
        ))}
    </div>
);

const FeedbackScreen: React.FC<FeedbackScreenProps> = ({ setScreen }) => {
    const [rating, setRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        // Placeholder for Firebase submission
        console.log("Submitting feedback...");
        setSubmitted(true);
        setTimeout(() => setScreen(Screen.Dashboard), 2500);
    };

    if (submitted) {
        return (
            <GradientContainer gradient="bg-gradient-to-br from-green-200 to-teal-200">
                <div className="text-7xl animate-bounce">🎉</div>
                <h2 className="text-3xl font-bold mt-4">Thank You!</h2>
                <p className="mt-2 text-lg">Your feedback helps us improve.</p>
            </GradientContainer>
        );
    }

  return (
    <GradientContainer gradient="bg-gradient-to-br from-pink-200 to-rose-300">
         <div className="w-full h-full flex flex-col items-center justify-start text-gray-800 relative pt-6">
            <button onClick={() => setScreen(Screen.Dashboard)} className="absolute top-6 left-6 text-3xl font-bold text-gray-600 hover:text-black transition-colors">
                ‹
            </button>
            <h2 className="text-3xl font-bold text-center mt-12 mb-4">Did SafeHear make you feel safer?</h2>
            <p className="mb-8 opacity-80">Your opinion matters!</p>

            <StarRating rating={rating} setRating={setRating} />

            <textarea 
                placeholder="Any other comments?"
                className="w-full h-32 mt-8 p-4 rounded-2xl bg-white/30 placeholder-gray-600/70 border-none outline-none focus:ring-2 focus:ring-white resize-none"
            />

            <button
                onClick={handleSubmit}
                disabled={rating === 0}
                className="w-full mt-6 py-4 bg-white rounded-2xl text-pink-500 font-bold text-lg shadow-lg transform hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
            >
                Submit Feedback
            </button>
        </div>
    </GradientContainer>
  );
};

export default FeedbackScreen;
