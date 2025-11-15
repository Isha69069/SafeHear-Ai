import React from 'react';
import { Screen } from '../types';
import GradientContainer from '../components/GradientContainer';

interface ExitScreenProps {
  setScreen: (screen: Screen) => void;
}

const ExitScreen: React.FC<ExitScreenProps> = ({ setScreen }) => {
  return (
    <GradientContainer gradient="bg-gradient-to-br from-purple-300 to-indigo-400">
      <div className="text-7xl animate-wave">🎧</div>
      <h1 className="text-3xl font-bold mt-4">Thanks for using SafeHear 💖</h1>
      <p className="mt-2 text-lg">Stay aware, stay safe.</p>
       <button
        onClick={() => setScreen(Screen.Splash)}
        className="mt-12 py-3 px-8 bg-white/30 rounded-2xl text-white font-semibold text-md shadow-lg transform hover:scale-105 transition-transform duration-300"
      >
        Start Over
      </button>
    </GradientContainer>
  );
};

// Simple wave animation for the goodbye emoji and modal popup
const style = document.createElement('style');
style.innerHTML = `
@keyframes wave {
  0%, 60%, 100% { transform: rotate(0deg); }
  10%, 30% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
  40% { transform: rotate(-4deg); }
  50% { transform: rotate(10deg); }
}
.animate-wave {
  animation: wave 2.5s infinite;
  transform-origin: 70% 70%;
  display: inline-block;
}
@keyframes fade-in-up {
    from {
        opacity: 0;
        transform: translateY(20px) scale(0.95);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}
.animate-fade-in-up {
    animation: fade-in-up 0.4s ease-out forwards;
}
`;
document.head.appendChild(style);


export default ExitScreen;
