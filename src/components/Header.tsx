import { memo } from 'react';
import { Wallet, Moon, Sun } from 'lucide-react';
import type { HeaderProps } from '../types';

/**
 * Header component with app title and dark mode toggle
 */
const Header = memo<HeaderProps>(({ isDark, toggleDark }) => (
  <header className="bg-kashmir-sky-500 dark:bg-kashmir-mountain-800 text-white py-6 px-4 shadow-md transition-colors">
    <div className="max-w-md mx-auto">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3 flex-1 justify-center">
          <Wallet className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Kashmir Krew Ledger</h1>
        </div>
        <button
          onClick={toggleDark}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Toggle dark mode"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
      <p className="text-center text-white/80 dark:text-gray-300 text-sm">Track expenses, settle debts effortlessly</p>
    </div>
  </header>
));

Header.displayName = 'Header';

export default Header;

