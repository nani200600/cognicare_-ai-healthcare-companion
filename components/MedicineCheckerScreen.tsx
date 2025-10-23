import React, { useState } from 'react';
import { checkMedicine } from '../services/geminiService';
import type { MedicineInfo } from '../types';

const MedicineCheckerScreen: React.FC = () => {
  const [medicineName, setMedicineName] = useState('Paracetamol');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MedicineInfo | null>(null);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!medicineName.trim()) {
      setError('Please enter a medicine name.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    setError('');
    try {
      const res = await checkMedicine(medicineName);
      setResult(res);
    } catch (err) {
      setError('Failed to fetch information. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const ResultDisplay: React.FC<{info: MedicineInfo}> = ({ info }) => (
    <div className="mt-5 space-y-4 animate-fade-in">
        <div className="glass-panel p-4">
            <h3 className="font-bold text-white">Safety Information</h3>
            <p className="text-white/80 mt-1">{info.safety}</p>
        </div>
        <div className="glass-panel p-4">
            <h3 className="font-bold text-white">Dosage</h3>
            <p className="text-white/80 mt-1">{info.dosage}</p>
        </div>
        <div className="glass-panel p-4">
            <h3 className="font-bold text-white">Substitutes</h3>
            {info.substitutes.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-2">
                    {info.substitutes.map(sub => <span key={sub} className="bg-white/20 text-white px-3 py-1 text-sm rounded-full">{sub}</span>)}
                </div>
            ) : <p className="text-white/80 mt-1">No substitutes found.</p>}
        </div>
        <div className="bg-gradient-to-br from-green-500/30 to-emerald-500/30 p-4 rounded-xl border border-white/20">
            <h3 className="font-bold text-green-200">AI Insights & Advice</h3>
            <p className="text-white/90 mt-1">{info.insights}</p>
        </div>
    </div>
  );

  return (
    <div className="p-5 h-full overflow-y-auto text-white">
      <div className="glass-panel p-5">
        <h2 className="text-2xl font-bold">Medicine Checker</h2>
        <p className="text-white/80 mt-1">Check safety, dosage, and substitutes.</p>
        <div className="flex gap-3 mt-4">
          <input
            type="text"
            value={medicineName}
            onChange={(e) => setMedicineName(e.target.value)}
            placeholder="e.g., Paracetamol"
            className="neumorphic-input flex-1"
          />
          <button
            onClick={handleCheck}
            disabled={isLoading}
            className="neumorphic-button-primary w-28 h-12 flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-500"
          >
            {isLoading ? <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> : 'Check'}
          </button>
        </div>
        {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
      </div>
      {result && <ResultDisplay info={result} />}
    </div>
  );
};

export default MedicineCheckerScreen;