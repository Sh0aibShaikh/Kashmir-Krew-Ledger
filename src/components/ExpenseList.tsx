import { memo } from 'react';
import { Wallet } from 'lucide-react';
import ExpenseItem from './ExpenseItem';
import type { ExpenseListProps } from '../types';

/**
 * ExpenseList component - container for all expense items
 */
const ExpenseList = memo<ExpenseListProps>(({ expenses, onDelete }) => {
  if (expenses.length === 0) {
    return (
      <div className="bg-white dark:bg-kashmir-mountain-800 rounded-xl shadow-md p-10 text-center transition-all duration-300 hover:shadow-xl">
        <div className="inline-block p-4 bg-gray-100 dark:bg-kashmir-mountain-700 rounded-full mb-4">
          <Wallet className="w-12 h-12 text-gray-400 dark:text-kashmir-mountain-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">No Expenses Yet</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Add your first expense above to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
        <div className="p-2 bg-gray-100 dark:bg-kashmir-mountain-700 rounded-lg">
          <Wallet className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </div>
        Recent Expenses
      </h2>
      {expenses.map(expense => (
        <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
      ))}
    </div>
  );
});

ExpenseList.displayName = 'ExpenseList';

export default ExpenseList;

