import React from 'react';
import { UserIcon } from './icons';

interface ProfileScreenProps {
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onLogout }) => {
  return (
    <div className="p-5 h-full flex flex-col items-center text-white">
      <div className="w-full max-w-md">
        <div className="glass-panel p-6 flex flex-col items-center text-center">
          <div className="w-28 h-28 neumorphic-button-icon rounded-full flex items-center justify-center mb-4 bg-gradient-to-br from-blue-400/50 to-cyan-400/50">
            <UserIcon className="w-20 h-20" />
          </div>
          <h2 className="text-3xl font-bold">Demo User</h2>
          <p className="text-white/70 mt-1">ABHA: 1234-5678-9012</p>
        </div>

        <div className="mt-8">
            <button
            onClick={onLogout}
            className="neumorphic-button-primary w-full h-12 bg-gradient-to-br from-red-500/80 to-pink-500/80"
            >
            Logout
            </button>
        </div>
        
        <div className="mt-12 text-center text-xs text-white/40">
            <p>CogniCare v2.0</p>
            <p>Next-Gen Interface</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;