
import React, { useState } from 'react';
import type { SymptomAnalysis } from '../types';
import { analyzeSymptoms } from '../services/geminiService';
import { Screen } from '../types';

interface SymptomCheckerScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

const SymptomCheckerScreen: React.FC<SymptomCheckerScreenProps> = ({ setActiveScreen }) => {
  const [symptoms, setSymptoms] = useState('fever, cough, headache');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SymptomAnalysis | null>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!symptoms.trim()) {
      setError('Please enter your symptoms.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    setError('');
    try {
      const res = await analyzeSymptoms(symptoms);
      setResult(res);
    // FIX: Corrected `catch` block syntax from `catch(err) =>` to `catch(err)`. This was causing parsing errors that resulted in misleading scope-related error messages.
    } catch (err) {
      setError('Failed to analyze symptoms. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const ResultDisplay: React.FC<{ analysis: SymptomAnalysis }> = ({ analysis }) => (
    <div className="mt-5 space-y-4 animate-fade-in">
        <div className="glass-panel p-4">
            <h3 className="font-bold text-white">Probable Causes</h3>
            <ul className="list-disc list-inside mt-2 text-white/80 space-y-1">
                {analysis.causes.map((cause, index) => <li key={index}>{cause}</li>)}
            </ul>
        </div>
        <div className="bg-gradient-to-br from-red-500/30 to-pink-500/30 p-4 rounded-xl border border-white/20">
            <h3 className="font-bold text-red-200">AI Recommendation</h3>
            <p className="text-white/90 mt-1">{analysis.recommendation}</p>
            <p className="text-xs text-red-200/80 mt-2">Disclaimer: This is not a medical diagnosis. Always consult a doctor for health concerns.</p>
        </div>
        <button
          onClick={() => setActiveScreen(Screen.Appointments)}
          className="neumorphic-button-primary w-full h-12"
        >
          Book an Appointment
        </button>
    </div>
  );

  return (
    <div className="p-5 h-full overflow-y-auto text-white">
      <div className="glass-panel p-5">
        <h2 className="text-2xl font-bold">AI Symptom Checker</h2>
        <p className="text-white/80 mt-1">Describe your symptoms for AI insights.</p>
        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="e.g., fever, cough, headache"
          className="neumorphic-input w-full h-28 mt-4 !rounded-xl"
        />
        <button
          onClick={handleAnalyze}
          disabled={isLoading}
          className="neumorphic-button-primary w-full mt-3 h-12 flex items-center justify-center bg-gradient-to-br from-purple-500 to-violet-500"
        >
          {isLoading ? <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> : 'Analyze Symptoms'}
        </button>
        {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
      </div>
      {result && <ResultDisplay analysis={result} />}
    </div>
  );
};

export default SymptomCheckerScreen;
