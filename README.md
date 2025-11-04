# 🏔️ Kashmir Krew Trip Companion

A modern, mobile-first expense tracker built with React 19 and cutting-edge web technologies. Perfect for group travel expense management and debt settlement.

## ✨ Features

### Core Functionality
- **Instant Expense Tracking**: Add expenses with real-time optimistic updates
- **Smart Debt Settlement**: Automatic calculation with debt simplification algorithm
- **8 Hard-coded Users**: Rohit, Rahul, Priya, Kiran, Aman, Zoya, Deepak, Meera
- **Flexible Split Options**: Split expenses among any combination of users
- **Persistent Storage**: Automatic localStorage sync with error handling

### Modern React 19 Features
- ✅ **useOptimistic**: Instant UI updates before persistence
- ✅ **useFormStatus**: Real-time form submission states
- ✅ **useTransition**: Smooth state transitions without blocking UI
- ✅ **Automatic Batching**: Optimized re-renders
- ✅ **Error Boundaries**: Graceful localStorage failure handling

### Mobile-First UX
- 📱 Responsive design (max-w-md container)
- 👆 Touch-friendly targets (min-h-12)
- 🎨 Kashmir-inspired color palette (sky, meadows, saffron, chinar)
- 🌓 Dark mode with localStorage persistence
- ⚡ Smooth transitions and animations
- 🔄 Offline-first architecture
- ✅ Improved Split Among UI with checkmarks and visual feedback

### Advanced Features
- **Web Share API**: Native sharing with clipboard fallback
- **Import/Export**: JSON-based data portability
- **Real-time Stats**: Total expenses, count, active users
- **Visual Feedback**: Loading states, success/error messages
- **Data Validation**: Robust import validation and error handling

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will open at `http://localhost:3000`

## 🏗️ Tech Stack

- **React 19**: Latest features including useOptimistic and useTransition
- **Zustand**: Lightweight state management with persistence
- **Tailwind CSS**: Utility-first styling with custom theme
- **Lucide React**: Beautiful, consistent icons
- **Vite**: Lightning-fast build tool
- **Native Web APIs**: Web Share API, localStorage, Clipboard API

## 📱 Usage

### Adding an Expense
1. Enter the amount in rupees
2. Add a description (e.g., "Dinner at Dal Lake")
3. Select who paid
4. Choose who to split among (tap to toggle)
5. Click "Add Expense" for instant feedback

### Viewing Settlements
1. Click "Calculate Who Owes What"
2. See optimized debt settlements
3. Minimal transactions for easy settlement

### Sharing Data
1. Click "Share Expenses"
2. Uses native share on mobile
3. Falls back to clipboard on desktop

### Import/Export
- **Export**: Download JSON file with all expenses
- **Import**: Upload JSON file to merge expenses
- **Clear**: Remove all data (with confirmation)

## 🎯 Architecture Highlights

### State Management
```javascript
// Zustand store with localStorage persistence
const useExpenseStore = create(
  persist(
    (set, get) => ({
      expenses: [],
      addExpense: (expense) => { /* ... */ },
      // ... more actions
    }),
    { name: 'kashmir-krew-expenses' }
  )
);
```

### Optimistic Updates
```javascript
const [optimisticExpenses, addOptimisticExpense] = useOptimistic(
  [],
  (state, newExpense) => [newExpense, ...state]
);
```

### Debt Simplification
- Calculates net balances for all users
- Separates creditors and debtors
- Minimizes number of transactions
- O(n log n) complexity

## 🎨 Design System

### Kashmir-Inspired Color Palette
- **Sky & Dal Lake**: Blues (#0087ff) - Primary actions, headers
- **Meadows**: Greens (#22c55e) - Success, positive feedback
- **Saffron Fields**: Yellows (#eab308) - Highlights, active users
- **Chinar Leaves**: Oranges (#f97316) - Settlements, notifications
- **Mountains**: Grays (#0f172a) - Dark mode backgrounds
- **Snow Peaks**: Whites (#fafbff) - Light backgrounds

### Dark Mode
- Toggle in header (sun/moon icon)
- Automatic localStorage persistence
- System preference detection
- Smooth theme transitions
- Optimized contrast for readability

### Typography
- System font stack for native feel
- Responsive sizing
- Clear hierarchy

### Spacing
- Consistent 4px grid
- Touch-friendly targets (48px minimum)
- Comfortable reading width (max-w-md)

## 🔒 Data Privacy

- All data stored locally in browser
- No server communication
- Export for backup
- Clear data anytime

## 🚧 Future Enhancements

- [ ] PWA manifest for installability
- [ ] Service worker for offline support
- [ ] Multiple trip support
- [ ] Currency conversion
- [ ] Receipt photo uploads
- [ ] Push notifications for settlements

## 📄 License

MIT License - feel free to use for your own trips!

## 🤝 Contributing

This is a demonstration project showcasing React 19 features. Feel free to fork and customize for your needs!

---

Built with ❤️ for the Kashmir Krew

