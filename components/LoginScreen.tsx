import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setTimeout(() => {
      onLogin();
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-6 animate-screen-entry">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-white mb-2" style={{textShadow: '0 2px 10px rgba(0,0,0,0.2)'}}>CogniCare</h1>
        <p className="text-white/80">Your futuristic healthcare companion.</p>
      </div>
      
      <div className="w-full max-w-sm glass-panel p-8">
        <form onSubmit={handleLogin} className="space-y-6">
          <input
            type="text"
            placeholder="Username"
            className="neumorphic-input w-full"
            defaultValue="demouser"
          />
          <input
            type="password"
            placeholder="Password"
            className="neumorphic-input w-full"
            defaultValue="password"
          />
          <button
            type="submit"
            disabled={isLoggingIn}
            className="neumorphic-button-primary w-full h-12 flex items-center justify-center"
          >
            {isLoggingIn ? (
              <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              'Secure Login'
            )}
          </button>
        </form>
      </div>

      <div className="mt-6 text-sm text-white/60 text-center bg-black/10 p-3 rounded-lg">
          <p>Demo: Any username/password will work.</p>
      </div>
    </div>
  );
};

export default LoginScreen;