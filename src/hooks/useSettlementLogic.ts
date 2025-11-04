import type { Expense, Settlement } from '../types';

/**
 * Custom hook for settlement calculation logic
 * Implements debt simplification algorithm
 */
export const useSettlementLogic = () => {
  /**
   * Calculate optimized settlements from expenses
   * @param {Expense[]} expenses - Array of expense objects
   * @param {string[]} users - Array of user names
   * @returns {Settlement[]} - Array of settlement objects {from, to, amount}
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

  return { calculateSettlements };
};

