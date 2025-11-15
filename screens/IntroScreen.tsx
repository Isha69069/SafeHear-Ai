
import React, { useState } from 'react';
import { Screen } from '../types';

interface IntroScreenProps {
  setScreen: (screen: Screen) => void;
}

const slides = [
  {
    icon: "🧠",
    title: "Smart Hearing",
    description: "Your earbuds now listen for danger while you enjoy music.",
  },
  {
    icon: "🚨",
    title: "Horn & Siren Detection",
    description: "When SafeHear detects loud vehicle or emergency sounds, you’ll be alerted instantly.",
  },
  {
    icon: "⏸️",
    title: "Auto Pause Magic",
    description: "If you ignore alerts, music pauses automatically for safety.",
  },
  {
    icon: "💖",
    title: "Stay Safe, Stay Aware",
    description: "Because your world deserves to be heard safely.",
  },
];

const IntroScreen: React.FC<IntroScreenProps> = ({ setScreen }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setScreen(Screen.Auth);
    }
  };

  return (
    <div className="w-full h-full p-8 flex flex-col items-center justify-between text-center bg-gradient-to-br from-pink-200 to-indigo-200 text-gray-800">
      <div className="flex-grow flex flex-col items-center justify-center">
        <div className="text-8xl mb-6 animate-pulse">{slides[currentSlide].icon}</div>
        <h2 className="text-3xl font-bold mb-4">{slides[currentSlide].title}</h2>
        <p className="text-lg">{slides[currentSlide].description}</p>
      </div>
      <div className="flex items-center justify-center space-x-2 my-4">
        {slides.map((_, index) => (
          <div key={index} className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-pink-400' : 'bg-gray-300'}`}></div>
        ))}
      </div>
      <button
        onClick={handleNext}
        className="w-full py-4 bg-white rounded-2xl text-pink-500 font-bold text-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
      >
        {currentSlide < slides.length - 1 ? "Next" : "Get Started"}
      </button>
    </div>
  );
};

export default IntroScreen;
