import React, { useState, useEffect, useMemo } from 'react';
import { Screen } from './types';

import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import AppointmentsScreen from './components/AppointmentsScreen';
import MedicineCheckerScreen from './components/MedicineCheckerScreen';
import SymptomCheckerScreen from './components/SymptomCheckerScreen';
import RecordsScreen from './components/RecordsScreen';
import ProfileScreen from './components/ProfileScreen';
import RemindersScreen from './components/RemindersScreen';
import BottomNav from './components/BottomNav';
import { BellIcon, UserIcon } from './components/icons';

const App: React.FC = () => {
  const [isLoadingSplash, setIsLoadingSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
  const [previousScreen, setPreviousScreen] = useState<Screen>(Screen.Home);
  const [showReminders, setShowReminders] = useState(false);
  const [successModal, setSuccessModal] = useState<{ show: boolean; message: string }>({ show: false, message: '' });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoadingSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSetScreen = (screen: Screen) => {
    setPreviousScreen(activeScreen);
    setActiveScreen(screen);
  }

  const handleLogout = () => {
    setIsLoggedIn(false);
    handleSetScreen(Screen.Home);
  }

  const showSuccess = (message: string) => {
    setSuccessModal({ show: true, message });
    setTimeout(() => setSuccessModal({ show: false, message: '' }), 2500);
  };
  
  const screenTitles: Record<string, string> = {
    [Screen.Home]: 'Dashboard',
    [Screen.Appointments]: 'Appointments',
    [Screen.Medicine]: 'Medicine Checker',
    [Screen.SymptomChecker]: 'AI Symptom Checker',
    [Screen.Records]: 'Medical Records',
    [Screen.Profile]: 'Profile & Settings',
  };
  
  const ScreenComponent = useMemo(() => {
    switch (activeScreen) {
      case Screen.Home: return <HomeScreen setActiveScreen={handleSetScreen} />;
      case Screen.Appointments: return <AppointmentsScreen showSuccess={showSuccess} />;
      case Screen.Medicine: return <MedicineCheckerScreen />;
      case Screen.SymptomChecker: return <SymptomCheckerScreen setActiveScreen={handleSetScreen} />;
      case Screen.Records: return <RecordsScreen showSuccess={showSuccess} />;
      case Screen.Profile: return <ProfileScreen onLogout={handleLogout} />;
      default: return <HomeScreen setActiveScreen={handleSetScreen} />;
    }
  }, [activeScreen]);
  
  const getAnimationClass = () => {
    const screenOrder = [Screen.Home, Screen.Appointments, Screen.Medicine, Screen.SymptomChecker, Screen.Records];
    const currentIndex = screenOrder.indexOf(activeScreen);
    const prevIndex = screenOrder.indexOf(previousScreen);
    
    if (activeScreen === Screen.Profile || previousScreen === Screen.Profile || currentIndex === -1 || prevIndex === -1 || currentIndex === prevIndex) {
      return 'animate-screen-fade-in';
    }
    
    return currentIndex > prevIndex ? 'animate-screen-slide-in-right' : 'animate-screen-slide-in-left';
  }

  const AppContent = () => (
    <div className="flex flex-col h-full w-full bg-transparent overflow-hidden">
        <header className="absolute top-0 left-0 right-0 p-5 z-20 flex justify-between items-center h-20">
            <h1 className="text-xl font-bold text-white/90" style={{textShadow: '0 1px 3px rgba(0,0,0,0.2)'}}>{screenTitles[activeScreen]}</h1>
            <div className="flex items-center space-x-2">
                <button onClick={() => setShowReminders(true)} className="relative neumorphic-button-icon-sm">
                    <BellIcon className="w-6 h-6" />
                    <span className="absolute -top-1 -right-1 block h-3 w-3 rounded-full bg-red-500 ring-2 ring-white/20"></span>
                </button>
                <button onClick={() => handleSetScreen(Screen.Profile)} className="neumorphic-button-icon-sm">
                    <UserIcon className="w-6 h-6" />
                </button>
            </div>
        </header>
        
        <main className="flex-1 pt-20 pb-20 overflow-hidden">
            <div key={activeScreen} className={`h-full ${getAnimationClass()}`}>
                {ScreenComponent}
            </div>
        </main>

        <footer className="absolute bottom-0 left-0 right-0 h-24 z-20 p-3">
             <div className="glass-panel h-full w-full !rounded-3xl">
                <BottomNav activeScreen={activeScreen} setActiveScreen={handleSetScreen} />
            </div>
        </footer>

        {showReminders && <RemindersScreen onClose={() => setShowReminders(false)} />}
        {successModal.show && (
            <div className="absolute bottom-28 left-1/2 -translate-x-1/2 glass-panel !bg-black/40 text-white px-4 py-2 rounded-full shadow-lg animate-fade-in-out">
                {successModal.message}
            </div>
        )}
    </div>
  );

  return (
    <div className="h-screen bg-black flex items-center justify-center">
        <div className="w-full max-w-sm h-full max-h-[850px] shadow-2xl rounded-[40px] overflow-hidden relative bg-gray-800">
            <div className="absolute inset-0 animated-gradient"></div>
            {isLoadingSplash ? <SplashScreen /> : !isLoggedIn ? <LoginScreen onLogin={() => setIsLoggedIn(true)} /> : <AppContent />}
        </div>
        <style>{`
          :root {
            --shadow-color-dark: rgba(0, 0, 0, 0.15);
            --shadow-color-light: rgba(255, 255, 255, 0.1);
            --radius-lg: 1.25rem;
            --radius-md: 1rem;
            --radius-sm: 0.75rem;
          }
          .animated-gradient {
            background: linear-gradient(300deg, #1d2b64, #f8cdda, #1d2b64, #f8cdda);
            background-size: 200% 200%;
            animation: gradient-animation 20s ease infinite;
          }
          .glass-panel {
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: var(--radius-lg);
          }
          
          .neumorphic-input {
            height: 3rem;
            padding: 0 1rem;
            font-size: 1rem;
            color: white;
            background-color: rgba(0,0,0,0.2);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: var(--radius-md);
            box-shadow: inset 2px 2px 4px rgba(0,0,0,0.2), inset -2px -2px 4px rgba(255,255,255,0.05);
            transition: all 0.2s ease-in-out;
          }
          .neumorphic-input:focus {
            outline: none;
            border-color: rgba(0, 150, 255, 0.5);
            box-shadow: inset 2px 2px 4px rgba(0,0,0,0.2), inset -2px -2px 4px rgba(255,255,255,0.05), 0 0 0 2px rgba(0, 150, 255, 0.3);
          }
          
          .neumorphic-button-primary {
            border-radius: var(--radius-md);
            font-weight: 600;
            color: white;
            background: linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0));
            border: 1px solid rgba(255,255,255,0.15);
            box-shadow: 4px 4px 10px var(--shadow-color-dark), -4px -4px 10px var(--shadow-color-light), inset 1px 1px 1px var(--shadow-color-light), inset -1px -1px 1px var(--shadow-color-dark);
            transition: all 0.15s ease-out;
          }
          .neumorphic-button-primary:active {
            transform: scale(0.97);
            box-shadow: 2px 2px 5px var(--shadow-color-dark), -2px -2px 5px var(--shadow-color-light), inset 2px 2px 5px var(--shadow-color-dark), inset -1px -1px 1px var(--shadow-color-light);
          }
           .neumorphic-button-secondary {
            border-radius: var(--radius-md);
            font-weight: 600;
            color: white;
            background: rgba(0,0,0,0.2);
            border: 1px solid rgba(255,255,255,0.1);
            transition: all 0.15s ease-out;
          }
          .neumorphic-button-secondary:active {
            background: rgba(0,0,0,0.3);
          }

          .neumorphic-button-icon {
            color: white;
            border-radius: var(--radius-lg);
            box-shadow: 6px 6px 12px var(--shadow-color-dark), -6px -6px 12px var(--shadow-color-light);
            transition: all 0.15s ease-out;
          }
          .neumorphic-button-icon:active {
            transform: scale(0.95);
            box-shadow: 2px 2px 5px var(--shadow-color-dark), -2px -2px 5px var(--shadow-color-light), inset 2px 2px 4px var(--shadow-color-dark);
          }
          .neumorphic-button-icon-sm {
            width: 44px; height: 44px; display:flex; align-items:center; justify-content:center;
            color: white;
            border-radius: 50%;
            background: rgba(255,255,255,0.1);
            border: 1px solid rgba(255,255,255,0.1);
            transition: all 0.15s ease-out;
          }
          .neumorphic-button-icon-sm:active {
            background: rgba(0,0,0,0.1);
            transform: scale(0.95);
          }
          
          .neumorphic-tab-container {
            position: relative;
            display: flex;
            background-color: rgba(0,0,0,0.2);
            border-radius: var(--radius-lg);
            padding: 4px;
            box-shadow: inset 2px 2px 4px rgba(0,0,0,0.2);
          }
          .neumorphic-tab-slider {
            position: absolute;
            top: 4px; bottom: 4px; width: calc(50% - 4px);
            background: linear-gradient(145deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05));
            border-radius: var(--radius-md);
            box-shadow: 2px 2px 6px var(--shadow-color-dark), -2px -2px 6px var(--shadow-color-light);
            transition: left 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          }
          .neumorphic-tab-button {
            flex: 1; z-index: 1; padding: 10px 0; font-weight: 600;
          }
          
          @keyframes gradient-animation { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
          @keyframes splash-fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes screen-entry { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
          @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
          @keyframes fade-in-fast { from { opacity: 0; } to { opacity: 1; } }
          @keyframes fade-in-out { 0%, 100% { opacity: 0; transform: translateY(20px); } 10%, 90% { opacity: 1; transform: translateY(0); } }
          @keyframes modal-backdrop-in { from { opacity: 0; } to { opacity: 1; } }
          @keyframes modal-content-in { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } }
          @keyframes list-item-in { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
          
          @keyframes screen-slide-in-right { from { transform: translateX(100%); opacity: 0.5; } to { transform: translateX(0); opacity: 1; } }
          @keyframes screen-slide-out-left { from { transform: translateX(0); opacity: 1; } to { transform: translateX(-100%); opacity: 0.5; } }
          @keyframes screen-slide-in-left { from { transform: translateX(-100%); opacity: 0.5; } to { transform: translateX(0); opacity: 1; } }
          @keyframes screen-slide-out-right { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0.5; } }
          @keyframes screen-fade-in { from { opacity: 0.8; } to { opacity: 1; } }

          .animate-splash-fade-in { animation: splash-fade-in 0.8s cubic-bezier(0.25, 0.8, 0.25, 1) forwards; }
          .animate-screen-entry { animation: screen-entry 0.5s cubic-bezier(0.25, 0.8, 0.25, 1) forwards; }
          .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
          .animate-fade-in-fast { animation: fade-in-fast 0.3s ease-out forwards; }
          .animate-fade-in-out { animation: fade-in-out 2.5s ease-in-out forwards; }
          .animate-modal-backdrop-in { animation: modal-backdrop-in 0.3s ease-out forwards; }
          .animate-modal-content-in { animation: modal-content-in 0.3s cubic-bezier(0.25, 0.8, 0.25, 1) forwards; }
          .animate-list-item-in { animation: list-item-in 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) backwards; }
          .animate-screen-slide-in-right { animation: screen-slide-in-right 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); }
          .animate-screen-slide-in-left { animation: screen-slide-in-left 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); }
          .animate-screen-fade-in { animation: screen-fade-in 0.4s ease-in-out; }
        `}</style>
    </div>
  );
};

export default App;