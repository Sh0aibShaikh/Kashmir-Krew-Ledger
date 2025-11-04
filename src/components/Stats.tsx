import { memo } from 'react';
import { DollarSign, TrendingUp, Users } from 'lucide-react';
import type { StatsProps } from '../types';

/**
 * Stats component displaying total expenses, count, and active users
 */
const Stats = memo<StatsProps>(({ expenses }) => {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const activeUsers = new Set(expenses.flatMap(exp => [exp.paidBy, ...exp.splitAmong])).size;

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-kashmir-sky-50 dark:bg-kashmir-mountain-800 rounded-lg p-3 text-center transition-all hover:scale-105 hover:shadow-md cursor-default">
        <DollarSign className="w-5 h-5 text-kashmir-sky-600 dark:text-kashmir-sky-400 mx-auto mb-1" />
        <div className="text-lg font-bold text-kashmir-sky-700 dark:text-kashmir-sky-300">₹{Math.round(totalExpenses)}</div>
        <div className="text-xs text-kashmir-sky-600 dark:text-kashmir-sky-400">Total</div>
      </div>
      <div className="bg-kashmir-meadow-50 dark:bg-kashmir-mountain-800 rounded-lg p-3 text-center transition-all hover:scale-105 hover:shadow-md cursor-default">
        <TrendingUp className="w-5 h-5 text-kashmir-meadow-600 dark:text-kashmir-meadow-400 mx-auto mb-1" />
        <div className="text-lg font-bold text-kashmir-meadow-700 dark:text-kashmir-meadow-300">{expenses.length}</div>
        <div className="text-xs text-kashmir-meadow-600 dark:text-kashmir-meadow-400">Expenses</div>
      </div>
      <div className="bg-kashmir-saffron-50 dark:bg-kashmir-mountain-800 rounded-lg p-3 text-center transition-all hover:scale-105 hover:shadow-md cursor-default">
        <Users className="w-5 h-5 text-kashmir-saffron-600 dark:text-kashmir-saffron-400 mx-auto mb-1" />
        <div className="text-lg font-bold text-kashmir-saffron-600 dark:text-kashmir-saffron-400">{activeUsers}</div>
        <div className="text-xs text-kashmir-saffron-600 dark:text-kashmir-saffron-400">Active</div>
      </div>
    </div>
  );
});

Stats.displayName = 'Stats';

export default Stats;

