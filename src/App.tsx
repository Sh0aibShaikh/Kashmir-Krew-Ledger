import { AlertCircle } from 'lucide-react';
import { useExpenseStore } from './store/expenseStore';
import { useDarkMode } from './hooks/useDarkMode';
import Header from './components/Header';
import Stats from './components/Stats';
import ExpenseForm from './components/ExpenseForm';
import SettlementCalculator from './components/SettlementCalculator';
import ShareButton from './components/ShareButton';
import ImportExport from './components/ImportExport';
import ExpenseList from './components/ExpenseList';

/**
 * Main App Component
 * Orchestrates all components and manages global state
 * Features:
 * - Dark mode with localStorage persistence
 * - Error boundaries for localStorage failures
 * - Component composition with clean separation of concerns
 * - Mobile-first responsive design
 */
export default function App() {
  const { expenses, deleteExpense, syncError } = useExpenseStore();
  const [isDark, setIsDark] = useDarkMode();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-kashmir-mountain-900 transition-colors">
      <Header isDark={isDark} toggleDark={() => setIsDark(!isDark)} />
      
      <main className="max-w-md mx-auto px-4 py-6">
        {/* Error Boundary for localStorage failures */}
        {syncError && (
          <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg mb-4 flex items-start gap-2 transition-colors">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Storage Error</p>
              <p className="text-sm">{syncError}</p>
            </div>
          </div>
        )}

        {/* Stats Dashboard */}
        <Stats expenses={expenses} />

        {/* Expense Form with React 19 optimistic updates */}
        <ExpenseForm />

        {/* Settlement Calculator */}
        <SettlementCalculator />

        {/* Share Button with Web Share API */}
        <ShareButton expenses={expenses} />

        {/* Import/Export Data Management */}
        <ImportExport />

        {/* Expense List */}
        <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      </main>

      {/* Footer */}
      <footer className="max-w-md mx-auto px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400 transition-colors">
        <p>Kashmir Krew Trip Companion v2.0</p>
        <p className="text-xs mt-1">Built with React 19 • Powered by Zustand</p>
        <p className="text-xs mt-2 text-kashmir-sky-600 dark:text-kashmir-sky-400">
          🏔️ Inspired by the beauty of Kashmir
        </p>
      </footer>
    </div>
  );
}

