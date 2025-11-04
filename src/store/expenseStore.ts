import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Expense, ExpenseStore, Settlement, ImportResult } from '../types';

const USERS: string[] = ['Shoaib', 'Sameer', 'Hanzala', 'Fardeen', 'Faiz', 'Altaf', 'Zasir', 'Anees'];

/**
 * Calculate settlements from expenses using debt simplification algorithm
 */
const calculateSettlements = (expenses: Expense[], users: string[]): Settlement[] => {
  const balances: Record<string, number> = {};
  
  // Initialize balances for all users
  users.forEach(user => {
    balances[user] = 0;
  });

  // Calculate net balances
  expenses.forEach(expense => {
    const { amount, paidBy, splitAmong } = expense;
    const splitAmount = amount / splitAmong.length;

    balances[paidBy] += amount;
    splitAmong.forEach(person => {
      balances[person] -= splitAmount;
    });
  });

  // Separate creditors and debtors
  const creditors: Array<{ person: string; amount: number }> = [];
  const debtors: Array<{ person: string; amount: number }> = [];

  Object.entries(balances).forEach(([person, balance]) => {
    if (balance > 0.01) {
      creditors.push({ person, amount: balance });
    } else if (balance < -0.01) {
      debtors.push({ person, amount: -balance });
    }
  });

  // Sort for optimal matching
  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  // Generate settlements
  const settlements: Settlement[] = [];
  let i = 0, j = 0;

  while (i < creditors.length && j < debtors.length) {
    const creditor = creditors[i];
    const debtor = debtors[j];
    const amount = Math.min(creditor.amount, debtor.amount);

    if (amount > 0.01) {
      settlements.push({
        from: debtor.person,
        to: creditor.person,
        amount: Math.round(amount)
      });
    }

    creditor.amount -= amount;
    debtor.amount -= amount;

    if (creditor.amount < 0.01) i++;
    if (debtor.amount < 0.01) j++;
  }

  return settlements;
};

/**
 * Zustand store for expense management with localStorage persistence
 */
export const useExpenseStore = create<ExpenseStore>()(
  persist(
    (set, get) => ({
      expenses: [],
      users: USERS,
      syncError: null,

      addExpense: (expense: Omit<Expense, 'id' | 'timestamp'>) => {
        const newExpense: Expense = {
          ...expense,
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          timestamp: new Date().toISOString()
        };

        set(state => ({
          expenses: [newExpense, ...state.expenses]
        }));
      },

      deleteExpense: (id: string) => {
        set(state => ({
          expenses: state.expenses.filter(exp => exp.id !== id)
        }));
      },

      importExpenses: (data: Expense[]): ImportResult => {
        try {
          if (!Array.isArray(data)) {
            return { success: false, error: 'Invalid data format' };
          }

          const validExpenses = data.filter(exp => 
            exp.amount && 
            exp.description && 
            exp.paidBy && 
            Array.isArray(exp.splitAmong) &&
            exp.splitAmong.length > 0
          );

          if (validExpenses.length === 0) {
            return { success: false, error: 'No valid expenses found' };
          }

          set(state => ({
            expenses: [...validExpenses, ...state.expenses]
          }));

          return { success: true, count: validExpenses.length };
        } catch (error) {
          return { success: false, error: 'Import failed' };
        }
      },

      getSettlements: (): Settlement[] => {
        return calculateSettlements(get().expenses, USERS);
      },

      clearAllExpenses: () => {
        set({ expenses: [] });
      },

      setSyncError: (error: string | null) => {
        set({ syncError: error });
      }
    }),
    {
      name: 'kashmir-krew-expenses',
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setSyncError(null);
        }
      }
    }
  )
);

