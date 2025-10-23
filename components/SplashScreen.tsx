import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-transparent text-white">
      <div className="text-center animate-splash-fade-in">
        <h1 
          className="text-6xl font-bold tracking-tight"
          style={{ textShadow: '0 0 15px rgba(255, 255, 255, 0.5)' }}
        >
          CogniCare
        </h1>
        <p className="mt-2 text-xl font-light opacity-80">Book. Remind. Heal.</p>
      </div>
    </div>
  );
};

export default SplashScreen;