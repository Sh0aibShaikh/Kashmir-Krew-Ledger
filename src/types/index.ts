/**
 * Type definitions for Kashmir Krew Trip Companion
 */

/**
 * Expense object structure
 */
export interface Expense {
  id: string;
  amount: number;
  description: string;
  paidBy: string;
  splitAmong: string[];
  timestamp: string;
}

/**
 * Settlement object structure
 */
export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

/**
 * Import result structure
 */
export interface ImportResult {
  success: boolean;
  count?: number;
  error?: string;
}

/**
 * Expense store state
 */
export interface ExpenseStore {
  expenses: Expense[];
  users: string[];
  syncError: string | null;
  addExpense: (expense: Omit<Expense, 'id' | 'timestamp'>) => void;
  deleteExpense: (id: string) => void;
  importExpenses: (data: Expense[]) => ImportResult;
  getSettlements: () => Settlement[];
  clearAllExpenses: () => void;
  setSyncError: (error: string | null) => void;
}

/**
 * Component prop types
 */
export interface HeaderProps {
  isDark: boolean;
  toggleDark: () => void;
}

export interface StatsProps {
  expenses: Expense[];
}

export interface ExpenseItemProps {
  expense: Expense;
  onDelete: (id: string) => void;
}

export interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export interface ShareButtonProps {
  expenses: Expense[];
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

