
import React from 'react';
import { Screen } from '../types';
import { useTypewriter } from '../hooks/useTypewriter';
import GradientContainer from '../components/GradientContainer';

interface AboutScreenProps {
  setScreen: (screen: Screen) => void;
}

const AboutScreen: React.FC<AboutScreenProps> = ({ setScreen }) => {
  const typedText = useTypewriter("Hi! I’m Ishika 👩‍💻, an engineer who created SafeHear AI — a smart safety app that cares about your hearing.", 40);

  return (
    <GradientContainer gradient="bg-gradient-to-br from-green-200 to-blue-300">
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Floating Hearts */}
        <div className="absolute text-2xl top-1/4 left-1/4 animate-ping">💖</div>
        <div className="absolute text-xl top-1/2 right-1/4 animate-pulse">💖</div>
        <div className="absolute text-3xl bottom-1/4 left-1/3 animate-bounce">💖</div>
        
        <p className="text-2xl font-medium leading-relaxed min-h-[150px]">{typedText}</p>
        
        <button
          onClick={() => setScreen(Screen.Permissions)}
          className="mt-12 py-4 px-12 bg-white rounded-2xl text-blue-500 font-bold text-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
        >
          Next
        </button>
      </div>
    </GradientContainer>
  );
};

export default AboutScreen;
