import React, { useState } from 'react';
import type { Doctor } from '../types';

const doctors: Doctor[] = [
  { id: 1, name: 'Dr. Evelyn Reed', specialty: 'Cardiologist', type: 'Online', imageUrl: 'https://picsum.photos/id/1005/200/200', available: '9 AM - 11 AM' },
  { id: 2, name: 'Dr. Marcus Chen', specialty: 'Dermatologist', type: 'Offline', imageUrl: 'https://picsum.photos/id/1011/200/200', available: '1 PM - 3 PM' },
  { id: 3, name: 'Dr. Sarah Jones', specialty: 'Pediatrician', type: 'Online', imageUrl: 'https://picsum.photos/id/1027/200/200', available: '10 AM - 12 PM' },
  { id: 4, name: 'Dr. Ben Carter', specialty: 'General Physician', type: 'Offline', imageUrl: 'https://picsum.photos/id/1012/200/200', available: '4 PM - 6 PM' },
];

interface AppointmentsScreenProps {
  showSuccess: (message: string) => void;
}

const AppointmentsScreen: React.FC<AppointmentsScreenProps> = ({ showSuccess }) => {
  const [activeTab, setActiveTab] = useState<'Online' | 'Offline'>('Online');

  const filteredDoctors = doctors.filter(doctor => doctor.type === activeTab);

  const DoctorCard: React.FC<{doctor: Doctor, index: number}> = ({ doctor, index }) => (
    <div 
      className="glass-panel p-4 flex items-center space-x-4 animate-list-item-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <img src={doctor.imageUrl} alt={doctor.name} className="w-20 h-20 rounded-full object-cover border-2 border-white/20" />
      <div className="flex-1">
        <h3 className="font-bold text-lg text-white">{doctor.name}</h3>
        <p className="text-white/70">{doctor.specialty}</p>
        <p className="text-sm text-cyan-300 font-semibold mt-1">Available: {doctor.available}</p>
      </div>
      <button 
        onClick={() => showSuccess(`Booked with ${doctor.name}!`)}
        className="neumorphic-button-primary h-10 px-5"
      >
        Book
      </button>
    </div>
  );

  return (
    <div className="p-5 h-full flex flex-col text-white">
      <div className="neumorphic-tab-container mb-5">
        <div className={`neumorphic-tab-slider ${activeTab === 'Online' ? 'left-0' : 'left-1/2'}`}></div>
        <button onClick={() => setActiveTab('Online')} className="neumorphic-tab-button">
          Online
        </button>
        <button onClick={() => setActiveTab('Offline')} className="neumorphic-tab-button">
          Offline
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {filteredDoctors.map((doctor, i) => (
          <DoctorCard key={doctor.id} doctor={doctor} index={i} />
        ))}
      </div>
    </div>
  );
};

export default AppointmentsScreen;