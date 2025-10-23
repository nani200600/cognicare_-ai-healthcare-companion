import React from 'react';
import { Screen } from '../types';
import { CalendarIcon, PillIcon, BotIcon, RecordsIcon } from './icons';

interface HomeScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ setActiveScreen }) => {
  const features = [
    { name: 'Appointments', icon: <CalendarIcon className="w-9 h-9" />, screen: Screen.Appointments, gradient: 'from-blue-400 to-cyan-400' },
    { name: 'Medicine', icon: <PillIcon className="w-9 h-9" />, screen: Screen.Medicine, gradient: 'from-green-400 to-emerald-400' },
    { name: 'AI Checker', icon: <BotIcon className="w-9 h-9" />, screen: Screen.SymptomChecker, gradient: 'from-purple-400 to-violet-400' },
    { name: 'Records', icon: <RecordsIcon className="w-9 h-9" />, screen: Screen.Records, gradient: 'from-orange-400 to-amber-400' },
  ];

  return (
    <div className="p-5 overflow-y-auto h-full text-white">
      <div className="glass-panel p-6 mb-6">
        <h1 className="text-3xl font-bold">Hello, Demo User!</h1>
        <p className="text-white/80 mt-1">How can we help you today?</p>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {features.map((feature) => (
          <button
            key={feature.name}
            onClick={() => setActiveScreen(feature.screen)}
            className={`neumorphic-button-icon bg-gradient-to-br ${feature.gradient} flex flex-col items-center justify-center aspect-square`}
          >
            {feature.icon}
            <span className="mt-2 text-sm font-semibold">{feature.name}</span>
          </button>
        ))}
      </div>
      
      <div className="mt-6 glass-panel p-4">
        <h2 className="font-bold text-white/90 mb-2 text-lg">Upcoming Reminder</h2>
        <div className="bg-white/10 p-4 rounded-lg flex items-center justify-between">
            <div>
                <p className="font-semibold text-white">Paracetamol</p>
                <p className="text-sm text-white/70">1 tablet, after lunch</p>
            </div>
            <p className="font-bold text-2xl text-white/90">2:00 <span className="text-base">PM</span></p>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;