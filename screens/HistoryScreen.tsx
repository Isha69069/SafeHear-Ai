import React from 'react';
import { Screen, Alert } from '../types';
import GradientContainer from '../components/GradientContainer';

interface HistoryScreenProps {
  setScreen: (screen: Screen) => void;
}

// Dummy Data
const dummyAlerts: Alert[] = [
  { id: '1', type: 'Horn', timestamp: new Date(Date.now() - 3600000) },
  { id: '2', type: 'Siren', timestamp: new Date(Date.now() - 86400000) },
  { id: '3', type: 'Horn', timestamp: new Date(Date.now() - 172800000) },
];

const AlertCard: React.FC<{alert: Alert}> = ({ alert }) => (
    <div className="w-full bg-white/30 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between text-gray-800">
        <div className="flex items-center">
            <span className="text-4xl mr-4">{alert.type === 'Horn' ? '🚗' : '🚑'}</span>
            <div>
                <p className="font-bold text-lg">{alert.type} Detected</p>
                <p className="text-sm opacity-70">{alert.timestamp.toLocaleString()}</p>
            </div>
        </div>
    </div>
);

const HistoryScreen: React.FC<HistoryScreenProps> = ({ setScreen }) => {
  return (
    <GradientContainer gradient="bg-gradient-to-br from-blue-200 to-cyan-200">
        <div className="w-full h-full flex flex-col items-center justify-start text-gray-800 relative pt-6">
            <button onClick={() => setScreen(Screen.Dashboard)} className="absolute top-6 left-6 text-3xl font-bold text-gray-600 hover:text-black transition-colors">
                ‹
            </button>
            <h2 className="text-3xl font-bold mb-8 mt-2">Alert History</h2>
            {dummyAlerts.length > 0 ? (
                <div className="w-full space-y-3 overflow-y-auto pr-2">
                    {dummyAlerts.map(alert => <AlertCard key={alert.id} alert={alert} />)}
                </div>
            ) : (
                <div className="flex-grow flex flex-col items-center justify-center">
                    <span className="text-6xl mb-4">🤷‍♀️</span>
                    <p>No alerts recorded yet.</p>
                </div>
            )}
        </div>
    </GradientContainer>
  );
};

export default HistoryScreen;
