
import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
  activeScreen: Screen;
  setScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{ icon: string; label: string; isActive: boolean; onClick: () => void }> = ({ icon, label, isActive, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center w-1/4 transition-colors duration-300 ${isActive ? 'text-pink-400' : 'text-gray-400 hover:text-pink-300'}`}>
    <span className="text-2xl">{icon}</span>
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setScreen }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md rounded-t-3xl flex items-center justify-around shadow-lg">
      <NavItem icon="🏠" label="Home" isActive={activeScreen === Screen.Dashboard} onClick={() => setScreen(Screen.Dashboard)} />
      <NavItem icon="🎮" label="Games" isActive={activeScreen === Screen.Games} onClick={() => setScreen(Screen.Games)} />
      <NavItem icon="🤖" label="Chat" isActive={activeScreen === Screen.Chatbot} onClick={() => setScreen(Screen.Chatbot)} />
      <NavItem icon="⚙️" label="Settings" isActive={activeScreen === Screen.Settings} onClick={() => setScreen(Screen.Settings)} />
    </div>
  );
};

export default BottomNav;
