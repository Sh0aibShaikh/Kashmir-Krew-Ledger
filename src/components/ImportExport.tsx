import { useState, useRef, memo } from 'react';
import { Download, Upload } from 'lucide-react';
import { useExpenseStore } from '../store/expenseStore';
import Modal from './Modal';
import type { ImportResult } from '../types';

interface ImportStatus {
  type: 'success' | 'error';
  message: string;
}

/**
 * ImportExport component for data management
 * Handles JSON import/export and data clearing
 */
const ImportExport = memo(() => {
  const { expenses, importExpenses, clearAllExpenses } = useExpenseStore();
  const [importStatus, setImportStatus] = useState<ImportStatus | null>(null);
  const [showClearModal, setShowClearModal] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const dataStr = JSON.stringify(expenses, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kashmir-krew-expenses-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event: ProgressEvent<FileReader>) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        const result: ImportResult = importExpenses(data);
        
        if (result.success) {
          setImportStatus({ type: 'success', message: `Imported ${result.count} expenses!` });
        } else {
          setImportStatus({ type: 'error', message: result.error });
        }
      } catch (error) {
        setImportStatus({ type: 'error', message: 'Invalid JSON file' });
      }
      setTimeout(() => setImportStatus(null), 5000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="bg-white dark:bg-kashmir-mountain-800 rounded-xl shadow-md p-6 mb-6 transition-all duration-300 hover:shadow-xl">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-5 flex items-center gap-2">
        <div className="p-2 bg-gray-100 dark:bg-kashmir-mountain-700 rounded-lg">
          <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </div>
        Data Management
      </h2>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          onClick={handleExport}
          disabled={expenses.length === 0}
          className="bg-kashmir-sky-100 dark:bg-kashmir-sky-900/30 text-kashmir-sky-700 dark:text-kashmir-sky-300 py-3 rounded-lg font-medium hover:bg-kashmir-sky-200 dark:hover:bg-kashmir-sky-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-12 hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
        >
          <Download className="w-4 h-4" />
          Export
        </button>
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="bg-kashmir-meadow-100 dark:bg-kashmir-meadow-900/30 text-kashmir-meadow-700 dark:text-kashmir-meadow-300 py-3 rounded-lg font-medium hover:bg-kashmir-meadow-200 dark:hover:bg-kashmir-meadow-800 transition-all duration-300 flex items-center justify-center gap-2 min-h-12 hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
        >
          <Upload className="w-4 h-4" />
          Import
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />

      {importStatus && (
        <div className={`p-3 rounded-lg text-sm mb-4 transition-colors ${
          importStatus.type === 'success' 
            ? 'bg-kashmir-meadow-50 dark:bg-kashmir-meadow-900/30 text-kashmir-meadow-700 dark:text-kashmir-meadow-300 border border-kashmir-meadow-200 dark:border-kashmir-meadow-800' 
            : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
        }`}>
          {importStatus.message}
        </div>
      )}

      <button
        onClick={() => setShowClearModal(true)}
        disabled={expenses.length === 0}
        className="w-full bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-300 py-2 rounded-lg text-sm font-medium hover:bg-red-100 dark:hover:bg-red-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Clear All Data
      </button>

      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={() => {
          clearAllExpenses();
          setShowClearModal(false);
        }}
        title="Clear All Expenses?"
        message="Are you sure you want to clear all expenses? This cannot be undone."
      />
    </div>
  );
});

ImportExport.displayName = 'ImportExport';

export default ImportExport;

