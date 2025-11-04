import { useState, memo } from 'react';
import { Trash2 } from 'lucide-react';
import type { ExpenseItemProps } from '../types';

/**
 * ExpenseItem component displaying individual expense with delete functionality
 */
const ExpenseItem = memo<ExpenseItemProps>(({ expense, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(expense.id);
    }, 200);
  };

  const splitAmount = Math.round(expense.amount / expense.splitAmong.length);

  return (
    <div className={`bg-white dark:bg-kashmir-mountain-800 rounded-lg p-4 shadow-sm border border-gray-100 dark:border-kashmir-mountain-700 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] ${
      isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
    }`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800 dark:text-white text-base">{expense.description}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Paid by <span className="font-medium text-kashmir-sky-600 dark:text-kashmir-sky-400">{expense.paidBy}</span>
          </p>
        </div>
        <div className="text-right flex flex-col items-end gap-2">
          <div className="text-xl font-bold text-kashmir-sky-600 dark:text-kashmir-sky-400">₹{Math.round(expense.amount)}</div>
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-all hover:scale-110 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
            aria-label="Delete expense"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {expense.splitAmong.map(person => (
          <span
            key={person}
            className="text-xs bg-kashmir-sky-50 dark:bg-kashmir-mountain-700 text-kashmir-sky-700 dark:text-kashmir-sky-300 px-2.5 py-1.5 rounded-md font-medium transition-all hover:bg-kashmir-sky-100 dark:hover:bg-kashmir-mountain-600"
          >
            {person} (₹{splitAmount})
          </span>
        ))}
      </div>
    </div>
  );
});

ExpenseItem.displayName = 'ExpenseItem';

export default ExpenseItem;

