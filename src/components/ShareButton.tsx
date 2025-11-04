import { useState, memo } from 'react';
import { Share2 } from 'lucide-react';
import type { ShareButtonProps } from '../types';

interface ShareStatus {
  type: 'success' | 'error';
  message: string;
}

/**
 * ShareButton component with Web Share API integration
 * Falls back to clipboard if Web Share API is not available
 */
const ShareButton = memo<ShareButtonProps>(({ expenses }) => {
  const [shareStatus, setShareStatus] = useState<ShareStatus | null>(null);

  const handleShare = async () => {
    const shareData = {
      expenses: expenses.map(exp => ({
        amount: exp.amount,
        description: exp.description,
        paidBy: exp.paidBy,
        splitAmong: exp.splitAmong,
        timestamp: exp.timestamp
      }))
    };

    const shareText = `Kashmir Krew Trip Expenses\n\nTotal: ₹${expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}\nExpenses: ${expenses.length}\n\nData: ${JSON.stringify(shareData)}`;

    // Try Web Share API
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Kashmir Krew Expenses',
          text: shareText
        });
        setShareStatus({ type: 'success', message: 'Shared successfully!' });
      } catch (error) {
        if (error.name !== 'AbortError') {
          fallbackShare(shareText);
        }
      }
    } else {
      fallbackShare(shareText);
    }
  };

  const fallbackShare = (text) => {
    // Clipboard fallback
    navigator.clipboard.writeText(text).then(() => {
      setShareStatus({ type: 'success', message: 'Copied to clipboard!' });
      setTimeout(() => setShareStatus(null), 3000);
    }).catch(() => {
      setShareStatus({ type: 'error', message: 'Failed to share' });
      setTimeout(() => setShareStatus(null), 3000);
    });
  };

  return (
    <div className="mb-6">
      <button
        onClick={handleShare}
        disabled={expenses.length === 0}
        className="w-full bg-gradient-to-r from-kashmir-sky-500 to-kashmir-sky-600 dark:from-kashmir-sky-600 dark:to-kashmir-sky-700 text-white py-3.5 rounded-lg font-semibold hover:from-kashmir-sky-600 hover:to-kashmir-sky-700 dark:hover:from-kashmir-sky-700 dark:hover:to-kashmir-sky-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-12 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
      >
        <Share2 className="w-5 h-5" />
        Share Expenses
      </button>
      {shareStatus && (
        <div className={`mt-2 p-3 rounded-lg text-sm text-center transition-colors ${
          shareStatus.type === 'success' 
            ? 'bg-kashmir-meadow-50 dark:bg-kashmir-meadow-900/30 text-kashmir-meadow-700 dark:text-kashmir-meadow-300 border border-kashmir-meadow-200 dark:border-kashmir-meadow-800' 
            : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
        }`}>
          {shareStatus.message}
        </div>
      )}
    </div>
  );
});

ShareButton.displayName = 'ShareButton';

export default ShareButton;

