import { useState, memo } from 'react';
import { TrendingUp, Loader2, CheckCircle } from 'lucide-react';
import { useExpenseStore } from '../store/expenseStore';
import type { Settlement } from '../types';

/**
 * SettlementCalculator component with optimistic UI updates
 * Calculates and displays who owes whom
 */
const SettlementCalculator = memo(() => {
  const getSettlements = useExpenseStore(state => state.getSettlements);
  const [settlements, setSettlements] = useState<Settlement[]>([]);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  const calculateSettlements = () => {
    setIsCalculating(true);
    setTimeout(() => {
      const result = getSettlements();
      setSettlements(result);
      setIsCalculating(false);
    }, 300);
  };

  if (settlements.length === 0 && !isCalculating) {
    return (
      <div className="bg-white dark:bg-kashmir-mountain-800 rounded-xl shadow-md p-6 mb-6 transition-all duration-300 hover:shadow-xl">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <div className="p-2 bg-kashmir-meadow-100 dark:bg-kashmir-meadow-900/30 rounded-lg">
            <TrendingUp className="w-5 h-5 text-kashmir-meadow-600 dark:text-kashmir-meadow-400" />
          </div>
          Settlement Summary
        </h2>
        <button
          onClick={calculateSettlements}
          className="w-full bg-gradient-to-r from-kashmir-meadow-500 to-kashmir-meadow-600 dark:from-kashmir-meadow-600 dark:to-kashmir-meadow-700 text-white py-3.5 rounded-lg font-semibold hover:from-kashmir-meadow-600 hover:to-kashmir-meadow-700 dark:hover:from-kashmir-meadow-700 dark:hover:to-kashmir-meadow-800 transition-all duration-300 min-h-12 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <TrendingUp className="w-5 h-5" />
          Calculate Who Owes What
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-kashmir-mountain-800 rounded-xl shadow-md p-6 mb-6 transition-all duration-300 hover:shadow-xl">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-5 flex items-center gap-2">
        <div className="p-2 bg-kashmir-meadow-100 dark:bg-kashmir-meadow-900/30 rounded-lg">
          <TrendingUp className="w-5 h-5 text-kashmir-meadow-600 dark:text-kashmir-meadow-400" />
        </div>
        Settlement Summary
      </h2>
      
      {isCalculating ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-8 h-8 text-kashmir-sky-500 dark:text-kashmir-sky-400 animate-spin" />
        </div>
      ) : settlements.length === 0 ? (
        <div className="bg-kashmir-meadow-50 dark:bg-kashmir-meadow-900/20 rounded-lg p-4 text-center transition-colors border border-kashmir-meadow-200 dark:border-kashmir-meadow-800">
          <CheckCircle className="w-8 h-8 text-kashmir-meadow-500 dark:text-kashmir-meadow-400 mx-auto mb-2" />
          <p className="text-kashmir-meadow-700 dark:text-kashmir-meadow-300 font-medium">All settled up! 🎉</p>
        </div>
      ) : (
        <div className="space-y-3">
          {settlements.map((settlement, index) => (
            <div
              key={index}
              className="bg-kashmir-chinar-50 dark:bg-kashmir-chinar-900/20 rounded-lg p-4 border-l-4 border-kashmir-chinar-400 dark:border-kashmir-chinar-600 transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-800 dark:text-white">{settlement.from}</span>
                  <span className="text-kashmir-chinar-500 dark:text-kashmir-chinar-400">→</span>
                  <span className="font-semibold text-gray-800 dark:text-white">{settlement.to}</span>
                </div>
                <div className="text-xl font-bold text-kashmir-chinar-600 dark:text-kashmir-chinar-400">
                  ₹{Math.round(settlement.amount)}
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={() => setSettlements([])}
            className="w-full bg-gray-100 dark:bg-kashmir-mountain-700 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-kashmir-mountain-600 transition-colors"
          >
            Hide Settlements
          </button>
        </div>
      )}
    </div>
  );
});

SettlementCalculator.displayName = 'SettlementCalculator';

export default SettlementCalculator;

