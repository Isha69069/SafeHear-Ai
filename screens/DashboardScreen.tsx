import React, { useState } from 'react';
import { Screen } from '../types';
import BottomNav from '../components/BottomNav';

interface DashboardScreenProps {
  setScreen: (screen: Screen) => void;
}

const HowToUseModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={onClose}>
    <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-gray-800 animate-fade-in-up" onClick={e => e.stopPropagation()}>
      <h3 className="text-2xl font-bold text-center mb-4">How to Use</h3>
      <ul className="space-y-4">
        <li className="flex items-start"><span className="text-2xl mr-3">1️⃣</span><div><span className="font-semibold">Wear your earbuds.</span><br/>SafeHear works best when you're listening to something.</div></li>
        <li className="flex items-start"><span className="text-2xl mr-3">2️⃣</span><div><span className="font-semibold">Allow microphone access.</span><br/>This is essential for detecting ambient sounds.</div></li>
        <li className="flex items-start"><span className="text-2xl mr-3">3️⃣</span><div><span className="font-semibold">Get alerted.</span><br/>Your music auto-pauses if a horn or siren is detected.</div></li>
      </ul>
      <button onClick={onClose} className="w-full mt-6 py-3 bg-pink-500 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-pink-600 transition-colors">
        Got it!
      </button>
    </div>
  </div>
);

const DashboardScreen: React.FC<DashboardScreenProps> = ({ setScreen }) => {
  const [isListening, setIsListening] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [detectionStatus, setDetectionStatus] = useState<'Safe' | 'Horn'>('Safe');

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-purple-200 to-pink-200 text-gray-800 overflow-hidden">
      {showModal && <HowToUseModal onClose={() => setShowModal(false)} />}
      <header className="p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Hi, Ishika! 👋</h1>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-white/50 rounded-2xl font-semibold hover:bg-white transition-colors shadow-sm">
          How to Use
        </button>
      </header>
      
      <main className="flex-grow flex flex-col items-center justify-center p-6 text-center">
        <button
          onClick={() => setIsListening(!isListening)}
          className={`w-48 h-48 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-105 ${isListening ? 'bg-gradient-to-br from-green-300 to-cyan-300 animate-pulse' : 'bg-gradient-to-br from-pink-400 to-orange-300'}`}
        >
          <span className="text-5xl mb-2">🎧</span>
          <span className="text-xl font-bold text-white">{isListening ? "Listening" : "Start"}</span>
        </button>
        <p className="mt-6 text-lg h-6">{isListening ? "Running in background..." : "Tap to start listening"}</p>
      </main>

      <footer className="p-6 pb-24">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between shadow-md">
          <p className="font-semibold">Detection Status:</p>
          <div className={`flex items-center font-bold px-3 py-1 rounded-full ${detectionStatus === 'Safe' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
            <span className="mr-2">{detectionStatus === 'Safe' ? '✅' : '⚠️'}</span>
            <span>{detectionStatus}</span>
          </div>
        </div>
         <div className="flex justify-around mt-4">
            <button onClick={() => setScreen(Screen.History)} className="text-sm text-gray-600 hover:text-black">Alert History</button>
            <button onClick={() => setScreen(Screen.Feedback)} className="text-sm text-gray-600 hover:text-black">Send Feedback</button>
        </div>
      </footer>

      <BottomNav activeScreen={Screen.Dashboard} setScreen={setScreen} />
    </div>
  );
};

export default DashboardScreen;
