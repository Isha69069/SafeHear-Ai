import React, { useState } from 'react';
import { Screen } from '../types';
import GradientContainer from '../components/GradientContainer';

interface PermissionsScreenProps {
  setScreen: (screen: Screen) => void;
}

const PermissionItem: React.FC<{ label: string; icon: string; granted: boolean; onToggle: () => void; }> = ({ label, icon, granted, onToggle }) => {
  return (
    <div className="w-full bg-white/30 rounded-2xl p-4 flex items-center justify-between transition-all duration-300">
      <div className="flex items-center">
        <span className="text-3xl mr-4">{icon}</span>
        <span className="font-medium">{label}</span>
      </div>
      <button onClick={onToggle} className={`relative inline-flex items-center h-8 w-14 rounded-full transition-colors duration-300 ${granted ? 'bg-green-400' : 'bg-gray-400'}`}>
        <span className={`inline-block w-6 h-6 transform bg-white rounded-full transition-transform duration-300 ${granted ? 'translate-x-7' : 'translate-x-1'}`} />
      </button>
    </div>
  );
};


const PermissionsScreen: React.FC<PermissionsScreenProps> = ({ setScreen }) => {
  const [micGranted, setMicGranted] = useState(false);
  const [notificationsGranted, setNotificationsGranted] = useState(false);
  const [backgroundGranted, setBackgroundGranted] = useState(false);

  const allGranted = micGranted && notificationsGranted && backgroundGranted;

  const handleRequestMic = async () => {
    try {
      if (micGranted) return;
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicGranted(true);
    } catch (err) {
      console.error("Microphone permission denied", err);
      setMicGranted(false);
    }
  };
  
  const handleRequestNotifications = async () => {
    try {
        if (notificationsGranted) return;
        if ('Notification' in window && Notification.permission !== 'denied') {
            const permission = await Notification.requestPermission();
            setNotificationsGranted(permission === 'granted');
        } else {
            setNotificationsGranted(true); // Fallback
        }
    } catch (err) {
        console.error("Notification permission error", err);
        setNotificationsGranted(false);
    }
  };

  const handleRequestBackground = () => {
      // This is conceptual for a mobile app. In a web context, we just toggle.
      setBackgroundGranted(prev => !prev);
  }

  return (
    <GradientContainer gradient="bg-gradient-to-br from-teal-200 to-lime-200">
      <div className="w-full flex-grow flex flex-col items-center justify-center text-gray-800">
        <h2 className="text-3xl font-bold mb-2">One Last Step!</h2>
        <p className="mb-8 text-gray-600">We need these to keep you safe.</p>
        
        <div className="w-full space-y-4">
          <PermissionItem label="Microphone Access" icon="🎤" granted={micGranted} onToggle={handleRequestMic} />
          <PermissionItem label="Notifications" icon="🔔" granted={notificationsGranted} onToggle={handleRequestNotifications} />
          <PermissionItem label="Background Service" icon="⚙️" granted={backgroundGranted} onToggle={handleRequestBackground} />
        </div>
      </div>
      
      <button
        onClick={() => setScreen(Screen.Dashboard)}
        disabled={!allGranted}
        className="w-full py-4 mt-8 rounded-2xl font-bold text-lg shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 bg-white text-teal-500"
      >
        Let's Go!
      </button>
    </GradientContainer>
  );
};

export default PermissionsScreen;
