/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Account, Transaction, Budget, Investment, Loan, SavingsGoal, RiskScore, FinancialTwin, DB_STATE } from '../data/dbSchema';
import { ShieldAlert, UserCheck, CreditCard, PiggyBank, Briefcase, Coins, AlertTriangle, CheckCircle, TrendingUp, Info, PlusCircle } from 'lucide-react';

export default function FinancialTwinDashboard() {
  const [selectedUserId, setSelectedUserId] = useState<number>(1);
  const [users, setUsers] = useState<User[]>(DB_STATE.Users);
  const [accounts, setAccounts] = useState<Account[]>(DB_STATE.Accounts);
  const [transactions, setTransactions] = useState<Transaction[]>(DB_STATE.Transactions);
  const [budgets, setBudgets] = useState<Budget[]>(DB_STATE.Budgets);
  const [investments, setInvestments] = useState<Investment[]>(DB_STATE.Investments);
  const [loans, setLoans] = useState<Loan[]>(DB_STATE.Loans);
  const [goals, setGoals] = useState<SavingsGoal[]>(DB_STATE.SavingsGoals);
  const [riskScores, setRiskScores] = useState<RiskScore[]>(DB_STATE.RiskScores);
  const [twins, setTwins] = useState<FinancialTwin[]>(DB_STATE.FinancialTwin);

  // Form Inputs for Simulated Ingestion Trigger
  const [txCategory, setTxCategory] = useState<string>('Groceries');
  const [txAmount, setTxAmount] = useState<string>('1500');
  const [txMerchant, setTxMerchant] = useState<string>('D-Mart Outlet');
  const [txType, setTxType] = useState<'INFLOW' | 'OUTFLOW'>('OUTFLOW');
  const [txDesc, setTxDesc] = useState<string>('Weekly household utilities');
  const [alertMsg, setAlertMsg] = useState<{ text: string; type: 'success' | 'warn' } | null>(null);

  // Form Inputs for Stored Procedure compounding simulation
  const [sipAmount, setSipAmount] = useState<number>(5000);
  const [annualYield, setAnnualYield] = useState<number>(14.5);
  const [simHorizon, setSimHorizon] = useState<number>(5);
  const [compoundedValue, setCompoundedValue] = useState<number>(0);

  // Active User Context datasets
  const activeUser = users.find(u => u.UserID === selectedUserId) || users[0];
  const userAccounts = accounts.filter(a => a.UserID === selectedUserId);
  const savingsAccount = userAccounts.find(a => a.AccountType === 'SAVINGS');
  const activeBudgetList = budgets.filter(b => b.UserID === selectedUserId);
  const activeInvestmentList = investments.filter(i => i.UserID === selectedUserId);
  const activeLoanList = loans.filter(l => l.UserID === selectedUserId);
  const activeGoalList = goals.filter(g => g.UserID === selectedUserId);
  const activeRisk = riskScores.find(r => r.UserID === selectedUserId) || { FinancialHealthScore: 750, DebtToIncomeRatio: 15, VolatilityIndex: 2.2 };
  const activeTwin = twins.find(t => t.UserID === selectedUserId) || { SimCategory: 'BALANCED_STABILITY', TwinBalance: 250000, ForecastedGrowth: 30000, Recommendations: 'Optimize liquid balances', ConfidenceScore: 90 };

  // Calculate Net Worth: Savings + Current + Investments + Goals - Loans
  const totalSavings = userAccounts.filter(a => a.AccountType === 'SAVINGS').reduce((sum, a) => sum + a.Balance, 0);
  const totalCurrent = userAccounts.filter(a => a.AccountType === 'CURRENT').reduce((sum, a) => sum + a.Balance, 0);
  const totalInvestments = activeInvestmentList.reduce((sum, i) => sum + i.CurrentValue, 0);
  const totalLoans = activeLoanList.reduce((sum, l) => sum + l.OutstandingAmount, 0);
  const netWorth = totalSavings + totalCurrent + totalInvestments - totalLoans;

  // Stored Procedure 5: Compounding Calculator logic
  useEffect(() => {
    const totalMonths = simHorizon * 12;
    const monthlyRate = (annualYield / 100) / 12;
    let accum = activeTwin.TwinBalance;
    for (let i = 0; i < totalMonths; i++) {
      accum = (accum + sipAmount) * (1 + monthlyRate);
    }
    setCompoundedValue(accum);
  }, [sipAmount, annualYield, simHorizon, activeTwin.TwinBalance]);

  // Simulate SQL Trigger 1 and 2: Post Transaction Ingestion Flow
  const handlePostTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(txAmount);
    if (isNaN(amount) || amount <= 0) {
      setAlertMsg({ text: 'Validation Error: Amount must be a positive number.', type: 'warn' });
      return;
    }

    if (!savingsAccount) {
      setAlertMsg({ text: 'Relational Linkage Error: Active Savings Account not found for user.', type: 'warn' });
      return;
    }

    // 1. Log transaction in state
    const newTx: Transaction = {
      TransactionID: transactions.length + 1,
      AccountID: savingsAccount.AccountID,
      Category: txCategory,
      Amount: amount,
      Type: txType,
      TransactionDate: new Date().toISOString().replace('T', ' ').substring(0, 19),
      Merchant: txMerchant,
      Description: txDesc
    };

    const updatedTxs = [newTx, ...transactions];
    setTransactions(updatedTxs);

    // 2. Adjust Account Balance (Trigger 1 Simulation)
    const updatedAccounts = accounts.map(acc => {
      if (acc.AccountID === savingsAccount.AccountID) {
        return {
          ...acc,
          Balance: txType === 'INFLOW' ? acc.Balance + amount : acc.Balance - amount
        };
      }
      return acc;
    });
    setAccounts(updatedAccounts);

    // 3. Evaluate and update Budgets (Trigger 2 Simulation)
    let budgetBreachedMessage = '';
    if (txType === 'OUTFLOW') {
      const updatedBudgets = budgets.map(b => {
        if (b.UserID === selectedUserId && b.Category.toLowerCase() === txCategory.toLowerCase()) {
          const newSpent = b.SpentAmount + amount;
          const percentage = (newSpent / b.LimitAmount) * 100;
          let newStatus = 'UNDER_LIMIT';
          if (percentage >= 100) {
            newStatus = 'EXCEEDED';
            budgetBreachedMessage = `🔴 TRIGGER WARNING: Budget exceeded for category "${b.Category}"! Limit: ₹${b.LimitAmount.toLocaleString('en-IN')}`;
          } else if (percentage >= 85) {
            newStatus = 'WARNING';
            budgetBreachedMessage = `🟡 TRIGGER WARNING: Budget spent is over 85% for "${b.Category}"!`;
          }
          return {
            ...b,
            SpentAmount: newSpent,
            Status: newStatus
          };
        }
        return b;
      });
      setBudgets(updatedBudgets);
    }

    // Post Alert Feedback
    if (budgetBreachedMessage) {
      setAlertMsg({ text: `Success: Transaction logged. ${budgetBreachedMessage}`, type: 'warn' });
    } else {
      setAlertMsg({ text: `Success: Transaction registered! Savings Account balance updated by ₹${amount.toLocaleString('en-IN')}.`, type: 'success' });
    }

    // Reset inputs
    setTxAmount('1500');
    setTxMerchant('Local Merchant');
    setTxDesc('Routine household spending');
  };

  return (
    <div className="space-y-8" id="financial_twin_dashboard_root">
      
      {/* Student Banner and User Selector */}
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#4FD1C5]/10 text-[#4FD1C5] border border-[#4FD1C5]/20 rounded-full flex items-center justify-center font-display font-bold text-lg shadow-sm">
            TS
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-white tracking-tight">
              Tanguturu Someswari Financial Twin Workspace
            </h1>
            <p className="text-xs text-gray-400 font-mono">
              Roll No: 23711A0560 | Department of Computer Science Engineering
            </p>
          </div>
        </div>

        {/* User Selection Trigger */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <label className="text-xs font-semibold text-[#4FD1C5] font-mono shrink-0">
            ACTIVE DATABASE DEMO PROFILE:
          </label>
          <select
            value={selectedUserId}
            onChange={(e) => {
              setSelectedUserId(parseInt(e.target.value));
              setAlertMsg(null);
            }}
            className="bg-[#141414] border border-[#222222] text-white text-xs font-semibold rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FD1C5]/20 shadow-sm w-full sm:w-60"
          >
            {users.map(u => (
              <option key={u.UserID} value={u.UserID}>
                {u.Name} {u.UserID === 1 ? '(Lead Student)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Cards section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 */}
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 shadow-md flex items-center gap-4 hover:border-[#4FD1C5]/40 transition-colors">
          <div className="p-3.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Coins className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Net Fiscal Worth</span>
            <span className="text-lg font-bold text-white font-display">
              ₹ {netWorth.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-emerald-400 block font-semibold mt-0.5">Asset-Debt Revaluation</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 shadow-md flex items-center gap-4 hover:border-[#4FD1C5]/40 transition-colors">
          <div className="p-3.5 bg-sky-500/10 text-sky-400 rounded-lg">
            <PiggyBank className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Real Bank Reserves</span>
            <span className="text-lg font-bold text-white font-display">
              ₹ {totalSavings.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-sky-400 block font-semibold mt-0.5">Liquid Savings Sync</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 shadow-md flex items-center gap-4 hover:border-[#4FD1C5]/40 transition-colors">
          <div className="p-3.5 bg-[#4FD1C5]/10 text-[#4FD1C5] rounded-lg">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Investment Portfolios</span>
            <span className="text-lg font-bold text-white font-display">
              ₹ {totalInvestments.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-[#4FD1C5] block font-semibold mt-0.5">Equities & Mutual Funds</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 shadow-md flex items-center gap-4 hover:border-[#4FD1C5]/40 transition-colors">
          <div className="p-3.5 bg-rose-500/10 text-rose-400 rounded-lg">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Outstanding Liabilities</span>
            <span className="text-lg font-bold text-rose-400 font-display">
              ₹ {totalLoans.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-rose-400 block font-semibold mt-0.5">Total Borrowings</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left is real monitoring and trigger, right is digital twin shadow mirror */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Left Column - Real Monitoring & Ingest Terminal (8 Cols) */}
        <div className="xl:col-span-7 space-y-8">
          
          {/* Active Accounts and Banking Assets */}
          <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] p-6">
            <div className="flex items-center justify-between border-b border-[#222222] pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-sky-400 rounded-full" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Active Financial Accounts Sync
                </h2>
              </div>
              <span className="text-[10px] text-gray-400 font-mono">Consolidated Ledger</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {userAccounts.map(acc => (
                <div
                  key={acc.AccountID}
                  className={`p-4 rounded-xl border transition-all ${
                    acc.AccountType === 'LOAN'
                      ? 'bg-rose-950/20 border-rose-900/30'
                      : acc.AccountType === 'SAVINGS'
                      ? 'bg-emerald-950/20 border-emerald-900/30'
                      : 'bg-[#141414] border-[#222222]'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-2 py-0.5 bg-[#111111] border border-[#222222] rounded text-[10px] font-mono font-bold text-[#4FD1C5] shadow-sm">
                      {acc.AccountType}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold">{acc.BankName}</span>
                  </div>
                  <div className="text-lg font-bold font-display text-white mt-2">
                    ₹ {acc.Balance.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono mt-1 flex items-center justify-between">
                    <span>ACC #{acc.AccountID}0023</span>
                    <span className="text-[#4FD1C5] font-bold">● ACTIVE</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Simulated SQL Trigger Terminal */}
          <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] p-6">
            <div className="flex items-center gap-2 border-b border-[#222222] pb-4 mb-4">
              <div className="w-1.5 h-4 bg-[#4FD1C5] rounded-full" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                Relational SQL Trigger Playground
              </h2>
            </div>
            
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Submit a real transaction outflow or inflow below. The core simulator executes a **MySQL Transaction Trigger** that automatically updates checking balances and audits budget consumption values dynamically.
            </p>

            <form onSubmit={handlePostTransaction} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Category (DBMS Matcher)
                </label>
                <select
                  value={txCategory}
                  onChange={(e) => setTxCategory(e.target.value)}
                  className="w-full bg-[#141414] border border-[#222222] rounded-lg p-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#4FD1C5]"
                >
                  <option value="Groceries">Groceries</option>
                  <option value="Dining">Dining</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Fuel">Fuel</option>
                  <option value="Electricity">Electricity</option>
                  <option value="Salary">Salary Inflow</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Transaction Type
                </label>
                <select
                  value={txType}
                  onChange={(e) => setTxType(e.target.value as 'INFLOW' | 'OUTFLOW')}
                  className="w-full bg-[#141414] border border-[#222222] rounded-lg p-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#4FD1C5]"
                >
                  <option value="OUTFLOW">OUTFLOW (Debit)</option>
                  <option value="INFLOW">INFLOW (Credit)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Amount (Indian Currency ₹)
                </label>
                <input
                  type="text"
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  className="w-full bg-[#141414] border border-[#222222] rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-[#4FD1C5]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Merchant
                </label>
                <input
                  type="text"
                  value={txMerchant}
                  onChange={(e) => setTxMerchant(e.target.value)}
                  className="w-full bg-[#141414] border border-[#222222] rounded-lg p-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#4FD1C5]"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-[#4FD1C5] hover:bg-[#3dbbb0] text-black font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md transition-all font-bold uppercase tracking-wider"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Execute SQL Trigger (Insert Transaction)</span>
                </button>
              </div>
            </form>

            {alertMsg && (
              <div className={`mt-4 p-3 rounded-lg flex items-start gap-2.5 text-xs ${
                alertMsg.type === 'success' ? 'bg-emerald-950/30 border border-emerald-800 text-emerald-300' : 'bg-amber-950/30 border border-amber-800 text-amber-300'
              }`}>
                {alertMsg.type === 'success' ? <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500" /> : <ShieldAlert className="w-4 h-4 shrink-0 text-amber-500" />}
                <p className="font-medium leading-relaxed">{alertMsg.text}</p>
              </div>
            )}
          </div>

          {/* Budget Limits Guardrails */}
          <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] p-6">
            <div className="flex items-center justify-between border-b border-[#222222] pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-[#4FD1C5] rounded-full" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Active Budget Threshold Audit
                </h2>
              </div>
              <span className="text-[10px] text-gray-400 font-mono">Dynamic Enforcers</span>
            </div>

            {activeBudgetList.length === 0 ? (
              <p className="text-xs text-gray-400 italic">No category budgets defined for this profile.</p>
            ) : (
              <div className="space-y-4">
                {activeBudgetList.map(b => {
                  const spentPct = Math.min((b.SpentAmount / b.LimitAmount) * 100, 100);
                  const isBreached = b.SpentAmount >= b.LimitAmount;
                  const isWarn = b.SpentAmount >= b.LimitAmount * 0.85 && b.SpentAmount < b.LimitAmount;

                  return (
                    <div key={b.BudgetID} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white">{b.Category}</span>
                        <div className="flex items-center gap-2 font-mono text-[10px]">
                          <span className="text-gray-400">
                            ₹{b.SpentAmount.toLocaleString('en-IN')} / ₹{b.LimitAmount.toLocaleString('en-IN')}
                          </span>
                          <span className={`px-2 py-0.5 rounded font-sans font-bold uppercase text-[9px] ${
                            isBreached ? 'bg-red-950/30 text-red-400 border border-red-900/30' : isWarn ? 'bg-amber-950/30 text-amber-400 border border-amber-900/30' : 'bg-emerald-950/30 text-emerald-400 border border-emerald-900/30'
                          }`}>
                            {b.Status}
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-[#1a1a1a] rounded-full h-2 overflow-hidden shadow-inner">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isBreached ? 'bg-rose-500' : isWarn ? 'bg-amber-400' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${spentPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Financial Shadow Twin Engine (5 Cols) */}
        <div className="xl:col-span-5 space-y-8">
          
          {/* Predictive Digital Twin Shadow Mirror */}
          <div className="bg-[#111111] rounded-2xl shadow-2xl border border-[#222222] p-6 text-white">
            <div className="flex items-center justify-between border-b border-[#222222] pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-[#4FD1C5] rounded-full" />
                <h2 className="text-sm font-bold tracking-tight text-[#4FD1C5] uppercase font-display">
                  Digital Twin Shadow Mirror
                </h2>
              </div>
              <span className="px-2 py-0.5 bg-[#141414] rounded font-mono text-[9px] text-[#4FD1C5] border border-[#222222]">
                AI REPLICA
              </span>
            </div>

            {/* Profile Avatar Card */}
            <div className="bg-[#141414] rounded-xl p-4 border border-[#222222] mb-6 flex items-center gap-4">
              <div className="w-10 h-10 bg-[#4FD1C5]/10 text-[#4FD1C5] rounded-full flex items-center justify-center font-display font-bold text-sm">
                Ф
              </div>
              <div>
                <span className="text-[10px] text-[#4FD1C5] uppercase tracking-wider font-bold">Shadow Persona Archetype</span>
                <div className="text-sm font-bold text-white font-display mt-0.5">{activeTwin.SimCategory}</div>
                <div className="text-[10px] text-gray-400 font-mono">Sync Deviation: 1.8%</div>
              </div>
            </div>

            {/* Twin Forecast values */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-[#141414] border border-[#222222] p-3 rounded-lg">
                <span className="text-[9px] text-gray-400 uppercase block">Projected Shadow Bal</span>
                <span className="text-base font-bold text-emerald-400 font-mono block mt-0.5">
                  ₹ {activeTwin.TwinBalance.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="bg-[#141414] border border-[#222222] p-3 rounded-lg">
                <span className="text-[9px] text-gray-400 uppercase block">Annual Growth Forecast</span>
                <span className="text-base font-bold text-[#4FD1C5] font-mono block mt-0.5">
                  ₹ {activeTwin.ForecastedGrowth.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Custom SVG gauge loop for Confidence Rating */}
            <div className="flex flex-col items-center justify-center py-4 mb-6">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Outer circle */}
                  <circle cx="50" cy="50" r="40" stroke="#1a1a1a" strokeWidth="8" fill="transparent" />
                  {/* Progress circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#4FD1C5"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * activeTwin.ConfidenceScore) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="text-lg font-bold font-mono text-white">{activeTwin.ConfidenceScore}%</div>
                  <div className="text-[8px] text-gray-400 uppercase font-semibold">Twin Accuracy</div>
                </div>
              </div>
            </div>

            {/* Recommendations log */}
            <div className="bg-[#141414] border border-[#222222] p-4 rounded-xl">
              <div className="flex items-center gap-1.5 text-xs text-[#4FD1C5] font-bold uppercase tracking-wider mb-2">
                <Info className="w-4 h-4 shrink-0" />
                <span>Strategic shadow Advisor</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed font-sans italic">
                "{activeTwin.Recommendations}"
              </p>
            </div>
          </div>

          {/* Risk assessment indicators */}
          <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] p-6">
            <div className="flex items-center justify-between border-b border-[#222222] pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-[#4FD1C5] rounded-full" />
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Real-time Risk Ratings
                </h2>
              </div>
              <span className="text-[10px] text-gray-400 font-mono">DTI Evaluator</span>
            </div>

            <div className="space-y-6">
              {/* Credit Health Score slider */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="text-gray-400 font-semibold">Financial Credit Health Score</span>
                  <span className="font-mono font-bold text-white">{activeRisk.FinancialHealthScore} / 850</span>
                </div>
                <div className="w-full bg-[#1a1a1a] h-2.5 rounded-full overflow-hidden flex shadow-inner">
                  <div className="bg-red-500 h-full" style={{ width: '35%' }} />
                  <div className="bg-amber-500 h-full" style={{ width: '35%' }} />
                  <div className="bg-[#4FD1C5] h-full" style={{ width: '30%' }} />
                </div>
                <span className="text-[10px] text-gray-400 mt-1 block">
                  Calculated dynamically from active checking reserves vs total debt metrics.
                </span>
              </div>

              {/* DTI indicator */}
              <div className="p-4 bg-[#141414] border border-[#222222] rounded-xl">
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="text-gray-300 font-medium">Debt-to-Income (DTI) Ratio</span>
                  <span className="font-mono font-bold text-rose-400">{activeRisk.DebtToIncomeRatio}%</span>
                </div>
                <div className="text-[10px] text-gray-400 font-sans leading-relaxed">
                  Calculated monthly EMI debt commitments divided by baseline income. Optimal bounds sit below **30%** to safeguard assets.
                </div>
              </div>
            </div>
          </div>

          {/* Stored Procedure 5 Compounding Sandbox */}
          <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] p-6">
            <div className="flex items-center gap-2 border-b border-[#222222] pb-4 mb-4">
              <div className="w-1.5 h-4 bg-[#4FD1C5] rounded-full" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                What-If Wealth Twin compounding
              </h2>
            </div>
            
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Executes **Stored Procedure 5: ExecuteWhatIfTwinScenario** on-the-fly to calculate how extra monthly mutual fund allocations will compound your digital twin.
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1">
                  <span>Additional Monthly SIP (₹)</span>
                  <span className="font-mono text-white">₹{sipAmount.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="1000"
                  value={sipAmount}
                  onChange={(e) => setSipAmount(parseInt(e.target.value))}
                  className="w-full accent-[#4FD1C5] h-1.5 bg-[#1a1a1a] rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1">
                  <span>Assumed Yield (%)</span>
                  <span className="font-mono text-white">{annualYield}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="0.5"
                  value={annualYield}
                  onChange={(e) => setAnnualYield(parseFloat(e.target.value))}
                  className="w-full accent-[#4FD1C5] h-1.5 bg-[#1a1a1a] rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1">
                  <span>Simulation Horizon</span>
                  <span className="font-mono text-white">{simHorizon} Years</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={simHorizon}
                  onChange={(e) => setSimHorizon(parseInt(e.target.value))}
                  className="w-full accent-[#4FD1C5] h-1.5 bg-[#1a1a1a] rounded-lg cursor-pointer"
                />
              </div>

              <div className="bg-[#4FD1C5]/5 border border-[#4FD1C5]/20 p-4 rounded-xl text-center">
                <span className="text-[10px] text-[#4FD1C5] uppercase font-bold tracking-wider block">Compounded Shadow Accumulation</span>
                <span className="text-lg font-bold text-white font-display block mt-1">
                  ₹ {Math.round(compoundedValue).toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-gray-400 block mt-0.5">Includes current Digital Twin baseline balance</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Goal Tracker and Investments Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Goal tracker list */}
        <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] p-6">
          <div className="flex justify-between items-center border-b border-[#222222] pb-4 mb-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Savings Goals Audit Sheet</h3>
            <span className="text-[10px] text-gray-400 font-mono">Table: SavingsGoals</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-[#141414] text-gray-400 font-mono border-b border-[#222222]">
                  <th className="p-2.5 font-semibold">Goal Name</th>
                  <th className="p-2.5 font-semibold text-right">Target (₹)</th>
                  <th className="p-2.5 font-semibold text-right">Saved (₹)</th>
                  <th className="p-2.5 font-semibold text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222222]">
                {activeGoalList.map(g => (
                  <tr key={g.GoalID} className="hover:bg-[#141414]/40">
                    <td className="p-2.5 font-medium text-gray-200">{g.GoalName}</td>
                    <td className="p-2.5 text-right text-gray-400 font-mono">₹{g.TargetAmount.toLocaleString('en-IN')}</td>
                    <td className="p-2.5 text-right text-emerald-400 font-mono">₹{g.CurrentAmount.toLocaleString('en-IN')}</td>
                    <td className="p-2.5 text-center">
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                        g.Status === 'ACHIEVED' ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/30' : 'bg-[#4FD1C5]/10 text-[#4FD1C5] border border-[#4FD1C5]/20'
                      }`}>
                        {g.Status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Investment asset list */}
        <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] p-6">
          <div className="flex justify-between items-center border-b border-[#222222] pb-4 mb-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Securities Portfolio</h3>
            <span className="text-[10px] text-gray-400 font-mono">Table: Investments</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-[#141414] text-gray-400 font-mono border-b border-[#222222]">
                  <th className="p-2.5 font-semibold">Asset Name</th>
                  <th className="p-2.5 font-semibold">Type</th>
                  <th className="p-2.5 font-semibold text-right">Principal (₹)</th>
                  <th className="p-2.5 font-semibold text-right">Value (₹)</th>
                  <th className="p-2.5 font-semibold text-right">Yield</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222222]">
                {activeInvestmentList.map(i => (
                  <tr key={i.InvestmentID} className="hover:bg-[#141414]/40">
                    <td className="p-2.5 font-medium text-gray-200">{i.AssetName}</td>
                    <td className="p-2.5 text-gray-400">{i.AssetType}</td>
                    <td className="p-2.5 text-right text-gray-400 font-mono">₹{i.PrincipalAmount.toLocaleString('en-IN')}</td>
                    <td className="p-2.5 text-right text-[#4FD1C5] font-mono">₹{i.CurrentValue.toLocaleString('en-IN')}</td>
                    <td className="p-2.5 text-right text-emerald-400 font-mono font-bold">+{i.AnnualYield}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}
