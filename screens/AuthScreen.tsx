
import React, { useState } from 'react';
import { Screen } from '../types';
import GradientContainer from '../components/GradientContainer';

interface AuthScreenProps {
  setScreen: (screen: Screen) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ setScreen }) => {
  const [isLogin, setIsLogin] = useState(true);

  // Placeholder for Firebase Auth
  const handleAuth = () => {
    console.log("Attempting authentication...");
    setScreen(Screen.About);
  };

  return (
    <GradientContainer gradient="bg-gradient-to-br from-pink-300 to-purple-400">
      <div className="w-full max-w-xs">
        <div className="text-6xl mb-6 animate-pulse">🎶</div>
        <h2 className="text-3xl font-bold mb-6">{isLogin ? "Welcome Back!" : "Create Account"}</h2>
        
        <form className="space-y-4">
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Name" 
              className="w-full px-4 py-3 rounded-2xl bg-white/30 placeholder-white/70 border-none outline-none focus:ring-2 focus:ring-white"
            />
          )}
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full px-4 py-3 rounded-2xl bg-white/30 placeholder-white/70 border-none outline-none focus:ring-2 focus:ring-white"
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full px-4 py-3 rounded-2xl bg-white/30 placeholder-white/70 border-none outline-none focus:ring-2 focus:ring-white"
          />
        </form>

        <button
          onClick={handleAuth}
          className="w-full mt-8 py-4 bg-white rounded-2xl text-purple-500 font-bold text-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <button onClick={() => setIsLogin(!isLogin)} className="mt-4 text-white/80 hover:text-white">
          {isLogin ? "Need an account? Sign Up" : "Have an account? Login"}
        </button>
      </div>
    </GradientContainer>
  );
};

export default AuthScreen;
