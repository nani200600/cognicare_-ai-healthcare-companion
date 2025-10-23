import React from 'react';
import { Screen } from '../types';
import { HomeIcon, CalendarIcon, PillIcon, BotIcon, RecordsIcon } from './icons';

interface BottomNavProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <button onClick={onClick} className={`relative flex flex-col items-center justify-center w-full h-full transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/50 hover:text-white/80'}`}>
      {icon}
      <span className={`text-xs font-medium mt-1`}>{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
  const navItems = [
    { screen: Screen.Home, label: 'Home', icon: <HomeIcon className="w-6 h-6" /> },
    { screen: Screen.Appointments, label: 'Appts', icon: <CalendarIcon className="w-6 h-6" /> },
    { screen: Screen.Medicine, label: 'Meds', icon: <PillIcon className="w-6 h-6" /> },
    { screen: Screen.SymptomChecker, label: 'AI', icon: <BotIcon className="w-6 h-6" /> },
    { screen: Screen.Records, label: 'Records', icon: <RecordsIcon className="w-6 h-6" /> },
  ];

  const activeIndex = navItems.findIndex(item => item.screen === activeScreen);

  return (
    <div className="w-full h-20 flex justify-around relative">
      <div 
        className="absolute top-2 h-14 w-16 bg-white/20 rounded-2xl transition-all duration-300 ease-in-out"
        style={{ left: `calc(${activeIndex * 20}% + 0.5rem)`}}
      ></div>
      {navItems.map(item => (
        <NavItem
          key={item.screen}
          icon={item.icon}
          label={item.label}
          isActive={activeScreen === item.screen}
          onClick={() => setActiveScreen(item.screen)}
        />
      ))}
    </div>
  );
};

export default BottomNav;