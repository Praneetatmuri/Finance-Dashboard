const categories = {
  income: ['Salary', 'Freelance', 'Investments', 'Rental Income', 'Bonus'],
  expense: ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Rent', 'Subscriptions', 'Travel']
};

const descriptions = {
  'Salary': ['Monthly Salary', 'Payroll Deposit'],
  'Freelance': ['Web Design Project', 'Consulting Fee', 'App Development'],
  'Investments': ['Stock Dividend', 'Mutual Fund Return', 'FD Interest'],
  'Rental Income': ['Apartment Rent', 'Property Lease'],
  'Bonus': ['Performance Bonus', 'Festival Bonus'],
  'Food & Dining': ['Swiggy Order', 'BigBasket', 'Zomato', 'Restaurant', 'Coffee Shop'],
  'Transportation': ['Uber Ride', 'Ola Ride', 'Petrol', 'Metro Card', 'Parking'],
  'Shopping': ['Amazon India', 'Flipkart', 'Myntra', 'Electronics Store'],
  'Entertainment': ['Netflix', 'Movie Tickets', 'Hotstar', 'Spotify'],
  'Utilities': ['Electricity Bill', 'Water Bill', 'Jio Fiber', 'Airtel Postpaid'],
  'Healthcare': ['Apollo Pharmacy', 'Doctor Visit', 'Gym Membership'],
  'Education': ['Udemy Course', 'Books', 'Workshop Fee'],
  'Rent': ['Monthly Rent', 'Society Maintenance'],
  'Subscriptions': ['Spotify Premium', 'iCloud', 'GitHub Pro', 'Notion'],
  'Travel': ['IRCTC Booking', 'MakeMyTrip Hotel', 'Bus Ticket']
};

const generateTransactions = () => {
  const txs = [];
  let id = 1;
  for (let month = 9; month <= 14; month++) {
    const m = month % 12;
    const y = month >= 12 ? 2026 : 2025;
    // 1-2 income
    for (let i = 0; i < Math.floor(Math.random() * 2) + 1; i++) {
      const cat = categories.income[Math.floor(Math.random() * categories.income.length)];
      const desc = descriptions[cat][Math.floor(Math.random() * descriptions[cat].length)];
      const day = Math.floor(Math.random() * 28) + 1;
      const amount = cat === 'Salary' ? 45000 + Math.floor(Math.random() * 35000) : 5000 + Math.floor(Math.random() * 40000);
      txs.push({ id: id++, date: `${y}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`, description: desc, amount, type: 'income', category: cat, status: 'completed' });
    }
    // 5-10 expenses
    for (let i = 0; i < Math.floor(Math.random() * 6) + 5; i++) {
      const cat = categories.expense[Math.floor(Math.random() * categories.expense.length)];
      const desc = descriptions[cat][Math.floor(Math.random() * descriptions[cat].length)];
      const day = Math.floor(Math.random() * 28) + 1;
      const amount = cat === 'Rent' ? 12000 + Math.floor(Math.random() * 8000) : 100 + Math.floor(Math.random() * 8000);
      txs.push({ id: id++, date: `${y}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`, description: desc, amount, type: 'expense', category: cat, status: Math.random() > 0.1 ? 'completed' : 'pending' });
    }
  }
  return txs.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const initialTransactions = generateTransactions();
export const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const categoryColors = {
  'Food & Dining': '#f97316', 'Transportation': '#3b82f6', 'Shopping': '#ec4899',
  'Entertainment': '#8b5cf6', 'Utilities': '#06b6d4', 'Healthcare': '#10b981',
  'Education': '#f59e0b', 'Rent': '#ef4444', 'Subscriptions': '#6366f1', 'Travel': '#14b8a6',
  'Salary': '#22c55e', 'Freelance': '#a3e635', 'Investments': '#34d399', 'Rental Income': '#2dd4bf', 'Bonus': '#4ade80'
};
export const expenseCategories = categories.expense;
export const incomeCategories = categories.income;

export const formatCurrency = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
export const formatCurrencyShort = (v) => {
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(1)}k`;
  return `₹${v}`;
};
