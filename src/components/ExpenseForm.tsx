import { useState, useOptimistic, useTransition, memo } from 'react';
import { Plus, Loader2, Check } from 'lucide-react';
import { useExpenseStore } from '../store/expenseStore';
import type { Expense } from '../types';

/**
 * Form status hook simulation (React 19 pattern)
 */
const useFormStatus = () => {
  const [isPending, setIsPending] = useState<boolean>(false);
  return { pending: isPending, setIsPending };
};

interface FormData {
  amount: string;
  description: string;
  paidBy: string;
  splitAmong: string[];
}

/**
 * ExpenseForm component with React 19 optimistic updates
 * Handles expense creation with instant UI feedback
 */
const ExpenseForm = memo(() => {
  const addExpense = useExpenseStore(state => state.addExpense);
  const users = useExpenseStore(state => state.users);
  const { setIsPending } = useFormStatus();
  const [isPending, startTransition] = useTransition();
  
  const [formData, setFormData] = useState<FormData>({
    amount: '',
    description: '',
    paidBy: users[0],
    splitAmong: users
  });

  const [optimisticExpenses, addOptimisticExpense] = useOptimistic(
    [],
    (state, newExpense) => [newExpense, ...state]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.amount || !formData.description || formData.splitAmong.length === 0) {
      return;
    }

    const expense = {
      amount: Math.round(parseFloat(formData.amount)),
      description: formData.description,
      paidBy: formData.paidBy,
      splitAmong: formData.splitAmong
    };

    // Optimistic update
    addOptimisticExpense(expense);
    
    startTransition(() => {
      setIsPending(true);
      // Simulate async operation
      setTimeout(() => {
        addExpense(expense);
        setFormData({
          amount: '',
          description: '',
          paidBy: users[0],
          splitAmong: users
        });
        setIsPending(false);
      }, 100);
    });
  };

  const toggleUser = (user) => {
    setFormData(prev => ({
      ...prev,
      splitAmong: prev.splitAmong.includes(user)
        ? prev.splitAmong.filter(u => u !== user)
        : [...prev.splitAmong, user]
    }));
  };

  const toggleSelectAll = () => {
    setFormData(prev => ({
      ...prev,
      splitAmong: prev.splitAmong.length === users.length ? [] : users
    }));
  };

  const isAllSelected = formData.splitAmong.length === users.length;

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-kashmir-mountain-800 rounded-xl shadow-md p-6 mb-6 transition-all duration-300 hover:shadow-xl">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-5 flex items-center gap-2">
        <div className="p-2 bg-kashmir-sky-100 dark:bg-kashmir-sky-900/30 rounded-lg">
          <Plus className="w-5 h-5 text-kashmir-sky-600 dark:text-kashmir-sky-400" />
        </div>
        Add New Expense
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount (₹)</label>
          <input
            type="number"
            step="1"
            min="0"
            value={formData.amount}
            onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
            className="w-full px-4 py-3 bg-white dark:bg-kashmir-mountain-700 border border-gray-300 dark:border-kashmir-mountain-600 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-kashmir-sky-400 dark:focus:ring-kashmir-sky-500 focus:border-transparent outline-none min-h-12 placeholder-gray-400 dark:placeholder-gray-500"
            placeholder="0"
            required
            disabled={isPending}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            className="w-full px-4 py-3 bg-white dark:bg-kashmir-mountain-700 border border-gray-300 dark:border-kashmir-mountain-600 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-kashmir-sky-400 dark:focus:ring-kashmir-sky-500 focus:border-transparent outline-none min-h-12 placeholder-gray-400 dark:placeholder-gray-500"
            placeholder="What was this for?"
            required
            disabled={isPending}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Paid By</label>
          <select
            value={formData.paidBy}
            onChange={(e) => setFormData(prev => ({ ...prev, paidBy: e.target.value }))}
            className="w-full px-4 py-3 bg-white dark:bg-kashmir-mountain-700 border border-gray-300 dark:border-kashmir-mountain-600 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-kashmir-sky-400 dark:focus:ring-kashmir-sky-500 focus:border-transparent outline-none min-h-12"
            disabled={isPending}
          >
            {users.map(user => (
              <option key={user} value={user}>{user}</option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Split Among ({formData.splitAmong.length} selected)
            </label>
            <button
              type="button"
              onClick={toggleSelectAll}
              className="text-xs font-medium text-kashmir-sky-600 dark:text-kashmir-sky-400 hover:text-kashmir-sky-700 dark:hover:text-kashmir-sky-300 transition-colors px-3 py-1 rounded-md hover:bg-kashmir-sky-50 dark:hover:bg-kashmir-sky-900/20"
              disabled={isPending}
            >
              {isAllSelected ? 'Deselect All' : 'Select All'}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {users.map(user => {
              const isSelected = formData.splitAmong.includes(user);
              return (
                <button
                  key={user}
                  type="button"
                  onClick={() => toggleUser(user)}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 min-h-12 flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-kashmir-sky-100 dark:bg-kashmir-sky-900/30 text-kashmir-sky-700 dark:text-kashmir-sky-300 border-2 border-kashmir-sky-300 dark:border-kashmir-sky-600 shadow-sm'
                      : 'bg-gray-50 dark:bg-kashmir-mountain-700/50 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-kashmir-mountain-700 border-2 border-gray-200 dark:border-kashmir-mountain-600 hover:border-gray-300 dark:hover:border-kashmir-mountain-500'
                  }`}
                  disabled={isPending}
                >
                  <span className="flex-1 text-left">{user}</span>
                  {isSelected && (
                    <div className="w-5 h-5 flex-shrink-0 bg-kashmir-sky-500 dark:bg-kashmir-sky-600 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white animate-in zoom-in duration-200" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending || !formData.amount || !formData.description || formData.splitAmong.length === 0}
          className="w-full bg-gradient-to-r from-kashmir-sky-500 to-kashmir-sky-600 dark:from-kashmir-sky-600 dark:to-kashmir-sky-700 text-white py-3.5 rounded-lg font-semibold hover:from-kashmir-sky-600 hover:to-kashmir-sky-700 dark:hover:from-kashmir-sky-700 dark:hover:to-kashmir-sky-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-12 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
        >
          {isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Adding...
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Add Expense
            </>
          )}
        </button>
      </div>
    </form>
  );
});

ExpenseForm.displayName = 'ExpenseForm';

export default ExpenseForm;

