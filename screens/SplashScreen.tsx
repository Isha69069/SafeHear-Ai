
import React, { useEffect } from 'react';
import { Screen } from '../types';
import GradientContainer from '../components/GradientContainer';

interface SplashScreenProps {
  setScreen: (screen: Screen) => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ setScreen }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen(Screen.Intro);
    }, 3000);
    return () => clearTimeout(timer);
  }, [setScreen]);

  return (
    <GradientContainer gradient="bg-gradient-to-br from-blue-200 to-purple-300">
      <div className="animate-bounce">
        <div className="text-7xl mb-4">🎧</div>
      </div>
      <h1 className="text-4xl font-bold">SafeHear AI</h1>
      <p className="mt-4 text-lg">Hear safely. Live smartly.</p>
    </GradientContainer>
  );
};

export default SplashScreen;
