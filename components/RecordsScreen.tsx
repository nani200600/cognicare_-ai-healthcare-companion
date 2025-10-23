import React, { useRef } from 'react';
import type { MedicalRecord } from '../types';
import { PlusIcon } from './icons';

const records: MedicalRecord[] = [
  { id: 1, name: 'Blood Test Report', date: '2023-10-15', status: 'Reviewed', fileType: 'PDF' },
  { id: 2, name: 'X-Ray Scan', date: '2023-09-22', status: 'Pending', fileType: 'Image' },
  { id: 3, name: 'Prescription', date: '2023-08-01', status: 'Reviewed', fileType: 'PDF' },
];

interface RecordsScreenProps {
  showSuccess: (message: string) => void;
}

const RecordsScreen: React.FC<RecordsScreenProps> = ({ showSuccess }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      showSuccess('File Uploaded Successfully!');
    }
  };

  const RecordItem: React.FC<{record: MedicalRecord, index: number}> = ({ record, index }) => (
    <div 
      className="glass-panel p-4 flex items-center justify-between animate-list-item-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
        <div>
            <p className="font-bold text-white">{record.name} <span className="text-xs font-normal text-white/60">({record.fileType})</span></p>
            <p className="text-sm text-white/70">Uploaded: {record.date}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
            record.status === 'Reviewed' ? 'bg-green-500/30 text-green-200' : 'bg-yellow-500/30 text-yellow-200'
        }`}>
            {record.status}
        </span>
    </div>
  );

  return (
    <div className="p-5 h-full flex flex-col text-white">
      <button
        onClick={handleUploadClick}
        className="neumorphic-button-primary w-full h-12 mb-5 flex items-center justify-center gap-2 bg-gradient-to-br from-orange-500 to-amber-500"
      >
        <PlusIcon className="w-5 h-5"/>
        Upload Document
      </button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*,.pdf"
      />
      
      <h2 className="text-xl font-bold mb-3">Uploaded Files</h2>
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {records.map((record, i) => (
            <RecordItem key={record.id} record={record} index={i} />
        ))}
      </div>
    </div>
  );
};

export default RecordsScreen;