import React, { useState } from 'react';
import { Screen } from '../types';
import BottomNav from '../components/BottomNav';
import GradientContainer from '../components/GradientContainer';

interface SettingsScreenProps {
  setScreen: (screen: Screen) => void;
}

const SettingsItem: React.FC<{icon: string, label: string, children: React.ReactNode}> = ({icon, label, children}) => (
    <div className="w-full bg-white/30 rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center">
            <span className="text-3xl mr-4">{icon}</span>
            <span className="font-semibold">{label}</span>
        </div>
        <div>{children}</div>
    </div>
);

const Toggle: React.FC<{checked: boolean, onChange: () => void}> = ({checked, onChange}) => (
     <button onClick={onChange} className={`relative inline-flex items-center h-8 w-14 rounded-full transition-colors duration-300 ${checked ? 'bg-green-400' : 'bg-gray-400'}`}>
        <span className={`inline-block w-6 h-6 transform bg-white rounded-full transition-transform duration-300 ${checked ? 'translate-x-7' : 'translate-x-1'}`} />
    </button>
);


const SettingsScreen: React.FC<SettingsScreenProps> = ({ setScreen }) => {
  const [autoPause, setAutoPause] = useState(true);

  return (
    <div className="w-full h-full flex flex-col">
        <GradientContainer gradient="bg-gradient-to-br from-indigo-200 to-purple-300">
             <div className="w-full h-full flex flex-col items-center justify-start text-gray-800 pt-16">
                <h2 className="text-4xl font-bold mb-8">Settings ⚙️</h2>
                <div className="w-full space-y-4">
                    <SettingsItem icon="🔊" label="Sensitivity">
                        <input type="range" className="w-32 accent-pink-400" />
                    </SettingsItem>
                    <SettingsItem icon="🔔" label="Alert Sound">
                        <select className="bg-white/50 rounded-lg p-2 border-none outline-none focus:ring-2 focus:ring-white">
                            <option>Beep</option>
                            <option>Vibrate</option>
                            <option>Popup</option>
                        </select>
                    </SettingsItem>
                     <SettingsItem icon="⏸️" label="Auto Pause">
                        <Toggle checked={autoPause} onChange={() => setAutoPause(!autoPause)} />
                    </SettingsItem>
                </div>

                <div className="mt-auto w-full space-y-2 pb-24">
                   <button onClick={() => setScreen(Screen.Feedback)} className="w-full py-3 bg-white/50 rounded-xl font-semibold hover:bg-white/80 transition-colors">Give Feedback</button>
                   <button onClick={() => setScreen(Screen.Exit)} className="w-full py-3 bg-white/50 rounded-xl font-semibold text-red-500 hover:bg-white/80 transition-colors">Exit App</button>
                </div>
            </div>
        </GradientContainer>
      <BottomNav activeScreen={Screen.Settings} setScreen={setScreen} />
    </div>
  );
};

export default SettingsScreen;
