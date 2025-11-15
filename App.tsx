import React, { useState } from 'react';
import { Screen } from './types';
import SplashScreen from './screens/SplashScreen';
import IntroScreen from './screens/IntroScreen';
import AuthScreen from './screens/AuthScreen';
import AboutScreen from './screens/AboutScreen';
import PermissionsScreen from './screens/PermissionsScreen';
import DashboardScreen from './screens/DashboardScreen';
import GamesScreen from './screens/GamesScreen';
import ChatbotScreen from './screens/ChatbotScreen';
import SettingsScreen from './screens/SettingsScreen';
import HistoryScreen from './screens/HistoryScreen';
import FeedbackScreen from './screens/FeedbackScreen';
import ExitScreen from './screens/ExitScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Splash);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.Splash:
        return <SplashScreen setScreen={setCurrentScreen} />;
      case Screen.Intro:
        return <IntroScreen setScreen={setCurrentScreen} />;
      case Screen.Auth:
        return <AuthScreen setScreen={setCurrentScreen} />;
      case Screen.About:
        return <AboutScreen setScreen={setCurrentScreen} />;
      case Screen.Permissions:
        return <PermissionsScreen setScreen={setCurrentScreen} />;
      case Screen.Dashboard:
        return <DashboardScreen setScreen={setCurrentScreen} />;
      case Screen.Games:
        return <GamesScreen setScreen={setCurrentScreen} />;
      case Screen.Chatbot:
        return <ChatbotScreen setScreen={setCurrentScreen} />;
      case Screen.Settings:
        return <SettingsScreen setScreen={setCurrentScreen} />;
      case Screen.History:
        return <HistoryScreen setScreen={setCurrentScreen} />;
      case Screen.Feedback:
        return <FeedbackScreen setScreen={setCurrentScreen} />;
      case Screen.Exit:
        return <ExitScreen setScreen={setCurrentScreen} />;
      default:
        return <SplashScreen setScreen={setCurrentScreen} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-sm h-[800px] max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden relative bg-white">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;
