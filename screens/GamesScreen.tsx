import React from 'react';
import { Screen } from '../types';
import BottomNav from '../components/BottomNav';
import GradientContainer from '../components/GradientContainer';

interface GamesScreenProps {
  setScreen: (screen: Screen) => void;
}

const GameCard: React.FC<{icon: string, title: string, description: string}> = ({icon, title, description}) => (
    <div className="w-full bg-white/30 rounded-2xl p-5 text-left flex items-center transform hover:scale-105 transition-transform duration-300 cursor-pointer">
        <span className="text-5xl mr-4">{icon}</span>
        <div>
            <h3 className="font-bold text-xl">{title}</h3>
            <p className="text-sm opacity-80">{description}</p>
        </div>
    </div>
);

const GamesScreen: React.FC<GamesScreenProps> = ({ setScreen }) => {
  return (
    <div className="w-full h-full flex flex-col">
        <GradientContainer gradient="bg-gradient-to-br from-yellow-200 to-orange-300">
            <div className="w-full h-full flex flex-col items-center justify-start text-gray-800 pt-16">
                <h2 className="text-4xl font-bold mb-8">Mini Games 🎮</h2>
                <div className="w-full space-y-4">
                    <GameCard icon="🎵" title="Catch the Note" description="Tap the falling music notes to score." />
                    <GameCard icon="🧠" title="Sound Match" description="Test your memory by matching sound pairs." />
                    <GameCard icon="🚗" title="Avoid the Horn" description="A quick reflex game to dodge the noise." />
                </div>
            </div>
        </GradientContainer>
      <BottomNav activeScreen={Screen.Games} setScreen={setScreen} />
    </div>
  );
};

export default GamesScreen;
