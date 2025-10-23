import React, { useState } from 'react';
import type { Reminder } from '../types';
import { CloseIcon, PlusIcon, TrashIcon } from './icons';

const initialReminders: Reminder[] = [
  { id: 1, medicine: 'Paracetamol', time: '14:00', dosage: '1 tablet' },
  { id: 2, medicine: 'Vitamin C', time: '09:00', dosage: '1 capsule' },
  { id: 3, medicine: 'Atorvastatin', time: '21:00', dosage: '1 tablet' },
].sort((a,b) => a.time.localeCompare(b.time));

interface RemindersScreenProps {
  onClose: () => void;
}

const RemindersScreen: React.FC<RemindersScreenProps> = ({ onClose }) => {
  const [reminders, setReminders] = useState<Reminder[]>(initialReminders);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedicine, setNewMedicine] = useState('');
  const [newDosage, setNewDosage] = useState('');
  const [newTime, setNewTime] = useState('12:00');

  const handleDelete = (id: number) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const handleAddReminder = () => {
    if (!newMedicine.trim() || !newDosage.trim() || !newTime.trim()) return;
    const newReminder: Reminder = {
      id: Date.now(),
      medicine: newMedicine,
      dosage: newDosage,
      time: newTime,
    };
    setReminders(prev => [...prev, newReminder].sort((a,b) => a.time.localeCompare(b.time)));
    setNewMedicine('');
    setNewDosage('');
    setNewTime('12:00');
    setShowAddForm(false);
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const formattedHour = h % 12 === 0 ? 12 : h % 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-modal-backdrop-in">
      <div className="glass-panel w-11/12 max-w-md mx-auto flex flex-col max-h-[85vh] text-white animate-modal-content-in">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-bold">Medicine Reminders</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto space-y-3">
            {reminders.map(reminder => (
                <div key={reminder.id} className="bg-white/10 p-3 rounded-lg flex items-center justify-between animate-fade-in">
                    <div>
                        <p className="font-semibold">{reminder.medicine}</p>
                        <p className="text-sm text-white/70">{reminder.dosage} at {formatTime(reminder.time)}</p>
                    </div>
                    <button onClick={() => handleDelete(reminder.id)} className="neumorphic-button-icon-sm bg-red-500/50">
                        <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
            ))}
            {reminders.length === 0 && !showAddForm && (
                <div className="text-center text-white/60 py-8">
                    <p>No reminders set.</p>
                </div>
            )}
        </div>

        <div className="p-4 border-t border-white/10">
          {showAddForm ? (
             <div className="space-y-3 animate-fade-in-fast">
                <input type="text" placeholder="Medicine Name" value={newMedicine} onChange={e => setNewMedicine(e.target.value)} className="neumorphic-input w-full"/>
                <input type="text" placeholder="Dosage (e.g., 1 tablet)" value={newDosage} onChange={e => setNewDosage(e.target.value)} className="neumorphic-input w-full"/>
                <input type="time" value={newTime} onChange={e => setNewTime(e.target.value)} className="neumorphic-input w-full"/>
                <div className="flex gap-2">
                    <button onClick={() => setShowAddForm(false)} className="neumorphic-button-secondary w-full h-11">
                        Cancel
                    </button>
                    <button onClick={handleAddReminder} className="neumorphic-button-primary w-full h-11 bg-gradient-to-br from-green-500 to-emerald-500">
                        Save
                    </button>
                </div>
            </div>
          ) : (
            <button onClick={() => setShowAddForm(true)} className="neumorphic-button-primary w-full h-11 flex items-center justify-center gap-2">
                <PlusIcon className="w-5 h-5" />
                Add Reminder
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RemindersScreen;