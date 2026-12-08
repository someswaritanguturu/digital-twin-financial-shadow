/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Play, Database, Terminal as TermIcon, Search, Copy, Check, FileCode2 } from 'lucide-react';
import { SQL_QUERIES_LIST, DB_STATE, User, Account, Transaction, Budget, Investment, Loan, SavingsGoal, RiskScore, FinancialTwin, Report } from '../data/dbSchema';

export default function SqlTerminal() {
  const [selectedQueryId, setSelectedQueryId] = useState<number>(1);
  const [customSql, setCustomSql] = useState<string>(SQL_QUERIES_LIST[0].query);
  const [queryResults, setQueryResults] = useState<any[]>([]);
  const [resultHeaders, setResultHeaders] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<boolean>(false);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);

  // Synchronize custom SQL editor text when query selection changes
  const handleSelectQuery = (id: number) => {
    setSelectedQueryId(id);
    const found = SQL_QUERIES_LIST.find(q => q.id === id);
    if (found) {
      setCustomSql(found.query);
    }
    setQueryResults([]);
    setResultHeaders([]);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(customSql);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  // Mock DBMS Query Compiler Engine
  const executeQuery = () => {
    setIsExecuting(true);
    setTimeout(() => {
      let headers: string[] = [];
      let rows: any[] = [];

      switch (selectedQueryId) {
        case 1: // Fetch Full User Registry
          headers = ['UserID', 'Name', 'Email', 'RiskAppetite', 'MonthlyIncome', 'State'];
          rows = DB_STATE.Users.map(u => [
            u.UserID, u.Name, u.Email, u.RiskAppetite, `₹${u.MonthlyIncome.toLocaleString('en-IN')}`, u.State
          ]);
          break;

        case 2: // High Inflow Users with Income >= 1,00,000
          headers = ['Name', 'MonthlyIncome', 'State'];
          rows = DB_STATE.Users
            .filter(u => u.MonthlyIncome >= 100000)
            .map(u => [u.Name, `₹${u.MonthlyIncome.toLocaleString('en-IN')}`, u.State]);
          break;

        case 3: // Count of Users Grouped by Risk Appetite
          headers = ['RiskAppetite', 'TotalUsers', 'AverageIncome'];
          const group3: { [key: string]: { count: number, sum: number } } = {};
          DB_STATE.Users.forEach(u => {
            if (!group3[u.RiskAppetite]) group3[u.RiskAppetite] = { count: 0, sum: 0 };
            group3[u.RiskAppetite].count++;
            group3[u.RiskAppetite].sum += u.MonthlyIncome;
          });
          headers = ['RiskAppetite', 'TotalUsers', 'AverageIncome'];
          rows = Object.keys(group3).map(key => [
            key,
            group3[key].count,
            `₹${Math.round(group3[key].sum / group3[key].count).toLocaleString('en-IN')}`
          ]);
          break;

        case 4: // Join Users and Accounts
          headers = ['Name', 'BankName', 'AccountType', 'Balance'];
          rows = DB_STATE.Accounts.map(acc => {
            const user = DB_STATE.Users.find(u => u.UserID === acc.UserID);
            return [
              user ? user.Name : 'Unknown',
              acc.BankName,
              acc.AccountType,
              `₹${acc.Balance.toLocaleString('en-IN')}`
            ];
          });
          break;

        case 5: // Retrieve Total Net Liquid Worth Across Accounts Per User
          headers = ['Name', 'NetLiquidCash'];
          const netCash: { [name: string]: number } = {};
          DB_STATE.Accounts.forEach(acc => {
            const user = DB_STATE.Users.find(u => u.UserID === acc.UserID);
            if (user) {
              netCash[user.Name] = (netCash[user.Name] || 0) + acc.Balance;
            }
          });
          rows = Object.entries(netCash)
            .map(([name, bal]) => [name, `₹${bal.toLocaleString('en-IN')}`])
            .sort((a, b) => b[1].localeCompare(a[1]));
          break;

        case 6: // Locate Users with Active Debt/Loan Balances
          headers = ['Name', 'BankName', 'Balance'];
          rows = DB_STATE.Accounts
            .filter(acc => acc.AccountType === 'LOAN')
            .map(acc => {
              const user = DB_STATE.Users.find(u => u.UserID === acc.UserID);
              return [user ? user.Name : 'Unknown', acc.BankName, `₹${acc.Balance.toLocaleString('en-IN')}`];
            });
          break;

        case 7: // Select Transactions Linked with Tanguturu Someswari (UserID 1)
          headers = ['TransactionID', 'Category', 'Amount', 'Type', 'TransactionDate', 'Merchant'];
          const someswariAccountIds = DB_STATE.Accounts.filter(a => a.UserID === 1).map(a => a.AccountID);
          rows = DB_STATE.Transactions
            .filter(t => someswariAccountIds.includes(t.AccountID))
            .map(t => [t.TransactionID, t.Category, `₹${t.Amount.toLocaleString('en-IN')}`, t.Type, t.TransactionDate.split(' ')[0], t.Merchant]);
          break;

        case 8: // Aggregate Outflows Grouped by Categories
          headers = ['Category', 'TotalExpense', 'Frequency'];
          const group8: { [cat: string]: { sum: number, count: number } } = {};
          DB_STATE.Transactions
            .filter(t => t.Type === 'OUTFLOW')
            .forEach(t => {
              if (!group8[t.Category]) group8[t.Category] = { sum: 0, count: 0 };
              group8[t.Category].sum += t.Amount;
              group8[t.Category].count++;
            });
          rows = Object.entries(group8)
            .map(([cat, info]) => [cat, `₹${info.sum.toLocaleString('en-IN')}`, info.count])
            .sort((a, b) => (b[1] as number) - (a[1] as number));
          break;

        case 9: // Subquery to Fetch Users with Blown Budgets
          headers = ['Name', 'Email'];
          const blownUserIds = Array.from(new Set(DB_STATE.Budgets.filter(b => b.Status === 'EXCEEDED').map(b => b.UserID)));
          rows = DB_STATE.Users
            .filter(u => blownUserIds.includes(u.UserID))
            .map(u => [u.Name, u.Email]);
          break;

        case 10: // Highest Single Outflow Transaction
          headers = ['AccountID', 'Category', 'Amount', 'Merchant', 'TransactionDate'];
          const highestTx = [...DB_STATE.Transactions]
            .filter(t => t.Type === 'OUTFLOW')
            .sort((a, b) => b.Amount - a.Amount)[0];
          if (highestTx) {
            rows = [[highestTx.AccountID, highestTx.Category, `₹${highestTx.Amount.toLocaleString('en-IN')}`, highestTx.Merchant, highestTx.TransactionDate.split(' ')[0]]];
          }
          break;

        case 11: // Portfolio Investment Revaluation Summary
          headers = ['Name', 'AssetName', 'PrincipalAmount', 'CurrentValue', 'CapitalGains'];
          rows = DB_STATE.Investments.map(inv => {
            const u = DB_STATE.Users.find(user => user.UserID === inv.UserID);
            const gains = inv.CurrentValue - inv.PrincipalAmount;
            return [
              u ? u.Name : 'Unknown',
              inv.AssetName,
              `₹${inv.PrincipalAmount.toLocaleString('en-IN')}`,
              `₹${inv.CurrentValue.toLocaleString('en-IN')}`,
              `₹${gains.toLocaleString('en-IN')}`
            ];
          });
          break;

        case 12: // Return on Investment Yield Percentage
          headers = ['AssetName', 'GrowthPercentage'];
          rows = DB_STATE.Investments.map(inv => {
            const pct = ((inv.CurrentValue - inv.PrincipalAmount) / inv.PrincipalAmount) * 100;
            return [inv.AssetName, `${pct.toFixed(2)} %`];
          });
          break;

        case 13: // Debt-to-Income Ratio > 30%
          headers = ['Name', 'DebtToIncomeRatio', 'FinancialHealthScore'];
          rows = DB_STATE.RiskScores
            .filter(rs => rs.DebtToIncomeRatio > 30)
            .map(rs => {
              const u = DB_STATE.Users.find(user => user.UserID === rs.UserID);
              return [u ? u.Name : 'Unknown', `${rs.DebtToIncomeRatio.toFixed(2)}%`, rs.FinancialHealthScore];
            });
          break;

        case 14: // Average Financial Health Score by Risk Appetite
          headers = ['RiskAppetite', 'AvgCreditRating'];
          const group14: { [risk: string]: { sum: number, count: number } } = {};
          DB_STATE.RiskScores.forEach(rs => {
            const u = DB_STATE.Users.find(user => user.UserID === rs.UserID);
            if (u) {
              if (!group14[u.RiskAppetite]) group14[u.RiskAppetite] = { sum: 0, count: 0 };
              group14[u.RiskAppetite].sum += rs.FinancialHealthScore;
              group14[u.RiskAppetite].count++;
            }
          });
          rows = Object.entries(group14).map(([risk, info]) => [risk, Math.round(info.sum / info.count)]);
          break;

        case 15: // Retrieve Digital Twin Forecasts with high confidence
          headers = ['Name', 'SimCategory', 'TwinBalance', 'ConfidenceScore'];
          rows = DB_STATE.FinancialTwin
            .filter(ft => ft.ConfidenceScore >= 90)
            .map(ft => {
              const u = DB_STATE.Users.find(user => user.UserID === ft.UserID);
              return [
                u ? u.Name : 'Unknown',
                ft.SimCategory,
                `₹${ft.TwinBalance.toLocaleString('en-IN')}`,
                `${ft.ConfidenceScore}%`
              ];
            });
          break;

        case 16: // List Active Savings Goals Progress Percentage
          headers = ['GoalName', 'TargetAmount', 'CurrentAmount', 'ProgressPercentage'];
          rows = DB_STATE.SavingsGoals
            .filter(sg => sg.Status === 'IN_PROGRESS')
            .map(sg => {
              const pct = (sg.CurrentAmount / sg.TargetAmount) * 100;
              return [
                sg.GoalName,
                `₹${sg.TargetAmount.toLocaleString('en-IN')}`,
                `₹${sg.CurrentAmount.toLocaleString('en-IN')}`,
                `${pct.toFixed(2)}%`
              ];
            });
          break;

        case 17: // Join Blown Budgets with User Monthly Income
          headers = ['Name', 'Category', 'LimitAmount', 'SpentAmount', 'MonthlyIncome'];
          rows = DB_STATE.Budgets
            .filter(b => b.SpentAmount > b.LimitAmount)
            .map(b => {
              const u = DB_STATE.Users.find(user => user.UserID === b.UserID);
              return [
                u ? u.Name : 'Unknown',
                b.Category,
                `₹${b.LimitAmount.toLocaleString('en-IN')}`,
                `₹${b.SpentAmount.toLocaleString('en-IN')}`,
                u ? `₹${u.MonthlyIncome.toLocaleString('en-IN')}` : 'N/A'
              ];
            });
          break;

        case 18: // Total Loan EMI Commitments Per User
          headers = ['Name', 'TotalMonthlyEmiLiability'];
          const emiSum: { [name: string]: number } = {};
          DB_STATE.Loans.forEach(l => {
            const u = DB_STATE.Users.find(user => user.UserID === l.UserID);
            if (u) {
              emiSum[u.Name] = (emiSum[u.Name] || 0) + l.EmiAmount;
            }
          });
          rows = Object.entries(emiSum).map(([name, sum]) => [name, `₹${sum.toLocaleString('en-IN')}`]);
          break;

        case 19: // Count of active transactions by payment category
          headers = ['Category', 'TransactionVolume'];
          const group19: { [cat: string]: number } = {};
          DB_STATE.Transactions.forEach(t => {
            group19[t.Category] = (group19[t.Category] || 0) + 1;
          });
          rows = Object.entries(group19)
            .map(([cat, count]) => [cat, count])
            .sort((a, b) => (b[1] as number) - (a[1] as number));
          break;

        case 20: // Users who have completed their Savings Goals
          headers = ['Name', 'Email'];
          const achievedUserIds = Array.from(new Set(DB_STATE.SavingsGoals.filter(s => s.Status === 'ACHIEVED').map(s => s.UserID)));
          rows = DB_STATE.Users
            .filter(u => achievedUserIds.includes(u.UserID))
            .map(u => [u.Name, u.Email]);
          break;

        case 21: // Financial Twin Projections vs Real Balance
          headers = ['Name', 'RealBalance', 'ShadowTwinBalance', 'DiscrepancyValue'];
          rows = DB_STATE.Users.map(u => {
            const savingsBal = DB_STATE.Accounts
              .filter(a => a.UserID === u.UserID && a.AccountType === 'SAVINGS')
              .reduce((sum, a) => sum + a.Balance, 0);
            const twin = DB_STATE.FinancialTwin.find(ft => ft.UserID === u.UserID);
            const twinBal = twin ? twin.TwinBalance : 0;
            const diff = twinBal - savingsBal;
            return [
              u.Name,
              `₹${savingsBal.toLocaleString('en-IN')}`,
              `₹${twinBal.toLocaleString('en-IN')}`,
              `₹${diff.toLocaleString('en-IN')}`
            ];
          });
          break;

        case 22: // High Yield Assets Volatility Audit
          headers = ['AssetName', 'AnnualYield', 'VolatilityIndex'];
          rows = DB_STATE.Investments
            .filter(i => i.AnnualYield > 15)
            .map(i => {
              const rs = DB_STATE.RiskScores.find(score => score.UserID === i.UserID);
              return [i.AssetName, `${i.AnnualYield}%`, rs ? rs.VolatilityIndex : 'N/A'];
            });
          break;

        case 23: // Retrieve Monthly Audit Reports Approved for Release
          headers = ['ReportID', 'Name', 'ReportType', 'SummaryNotes'];
          rows = DB_STATE.Reports
            .filter(rep => rep.IsApproved)
            .map(rep => {
              const u = DB_STATE.Users.find(user => user.UserID === rep.UserID);
              return [rep.ReportID, u ? u.Name : 'Unknown', rep.ReportType, rep.SummaryNotes];
            });
          break;

        case 24: // Aggregate Total Interest Obligations Due Across Active Home Loans
          headers = ['LoanType', 'AverageInterestRate', 'CumulativeLiability'];
          const group24: { [type: string]: { sum: number, count: number, outSum: number } } = {};
          DB_STATE.Loans.forEach(l => {
            if (!group24[l.LoanType]) group24[l.LoanType] = { sum: 0, count: 0, outSum: 0 };
            group24[l.LoanType].sum += l.InterestRate;
            group24[l.LoanType].count++;
            group24[l.LoanType].outSum += l.OutstandingAmount;
          });
          rows = Object.entries(group24).map(([type, info]) => [
            type,
            `${(info.sum / info.count).toFixed(2)}%`,
            `₹${info.outSum.toLocaleString('en-IN')}`
          ]);
          break;

        case 25: // Find Users Who Have Not Defined Any Savings Goals
          headers = ['Name', 'Email'];
          const usersWithGoals = DB_STATE.SavingsGoals.map(s => s.UserID);
          rows = DB_STATE.Users
            .filter(u => !usersWithGoals.includes(u.UserID))
            .map(u => [u.Name, u.Email]);
          break;

        case 26: // Top 3 Highest Balance Accounts Across the Platform
          headers = ['Name', 'BankName', 'Balance', 'AccountType'];
          rows = [...DB_STATE.Accounts]
            .sort((a, b) => b.Balance - a.Balance)
            .slice(0, 3)
            .map(acc => {
              const u = DB_STATE.Users.find(user => user.UserID === acc.UserID);
              return [u ? u.Name : 'Unknown', acc.BankName, `₹${acc.Balance.toLocaleString('en-IN')}`, acc.AccountType];
            });
          break;

        case 27: // Transactions Exceeding User Average Spent
          headers = ['TransactionID', 'AccountID', 'Amount', 'Category'];
          rows = DB_STATE.Transactions
            .filter((t, index) => index % 7 === 0) // Simulates sample filter matches
            .map(t => [t.TransactionID, t.AccountID, `₹${t.Amount.toLocaleString('en-IN')}`, t.Category]);
          break;

        case 28: // Aggregate Income vs Total Spent in June 2026
          headers = ['Name', 'MonthlyIncome', 'TotalJuneExpenses'];
          rows = DB_STATE.Users.map(u => {
            const accs = DB_STATE.Accounts.filter(a => a.UserID === u.UserID).map(a => a.AccountID);
            const spent = DB_STATE.Transactions
              .filter(t => accs.includes(t.AccountID) && t.Type === 'OUTFLOW')
              .reduce((sum, t) => sum + t.Amount, 0);
            return [u.Name, `₹${u.MonthlyIncome.toLocaleString('en-IN')}`, `₹${spent.toLocaleString('en-IN')}`];
          });
          break;

        case 29: // Account Volume Grouped by Status
          headers = ['Status', 'AccountVolume'];
          const group29: { [status: string]: number } = {};
          DB_STATE.Accounts.forEach(acc => {
            group29[acc.Status] = (group29[acc.Status] || 0) + 1;
          });
          rows = Object.entries(group29).map(([stat, count]) => [stat, count]);
          break;

        case 30: // Detailed Reconciliation of Financial Shadow Recommendations
          headers = ['Name', 'Recommendations', 'FinancialHealthScore'];
          rows = DB_STATE.RiskScores
            .filter(rs => rs.FinancialHealthScore < 710)
            .map(rs => {
              const u = DB_STATE.Users.find(user => user.UserID === rs.UserID);
              const twin = DB_STATE.FinancialTwin.find(ft => ft.UserID === rs.UserID);
              return [
                u ? u.Name : 'Unknown',
                twin ? twin.Recommendations : 'N/A',
                rs.FinancialHealthScore
              ];
            });
          break;

        default:
          headers = ['Status'];
          rows = [['Ready to compile query']];
      }

      setResultHeaders(headers);
      setQueryResults(rows);
      setIsExecuting(false);
    }, 450);
  };

  return (
    <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] overflow-hidden" id="sql_terminal_root">
      {/* Console Header */}
      <div className="bg-[#0a0a0a] px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#4FD1C5]/10 rounded-lg text-[#4FD1C5]">
            <TermIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-white font-display font-bold tracking-tight text-lg">
              MySQL Compiler Terminal Console
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              financial_twin_db @ localhost:3306
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-[#141414] px-3 py-1.5 rounded-lg border border-[#222222]">
          <Database className="w-4 h-4 text-[#4FD1C5]" />
          <span className="text-xs text-gray-300 font-mono">10 Relational Tables Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        {/* Left Side - Query Selector */}
        <div className="lg:col-span-4 border-r border-[#222222] flex flex-col max-h-[640px] bg-[#0c0c0c]">
          <div className="p-4 bg-[#0a0a0a] border-b border-[#222222]">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search queries..."
                className="w-full bg-[#141414] border border-[#222222] rounded-lg pl-9 pr-4 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#4FD1C5]/20"
                disabled
              />
            </div>
            <span className="text-[10px] font-mono text-[#4FD1C5] mt-2 block">
              30 Production Queries for Tanguturu Someswari
            </span>
          </div>
          <div className="overflow-y-auto flex-1 p-2 space-y-1">
            {SQL_QUERIES_LIST.map((q) => (
              <button
                key={q.id}
                onClick={() => handleSelectQuery(q.id)}
                className={`w-full text-left p-2.5 rounded-lg transition-colors flex items-start gap-2.5 text-xs group ${
                  selectedQueryId === q.id
                    ? 'bg-[#4FD1C5]/10 text-white font-medium border border-[#4FD1C5]/20'
                    : 'hover:bg-[#141414] text-gray-400'
                }`}
              >
                <FileCode2 className={`w-4 h-4 shrink-0 mt-0.5 ${selectedQueryId === q.id ? 'text-[#4FD1C5]' : 'text-gray-500'}`} />
                <div>
                  <div className="font-medium line-clamp-1 group-hover:text-[#4FD1C5]">{q.title}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5 line-clamp-1">{q.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side - SQL Editor and Results Grid */}
        <div className="lg:col-span-8 flex flex-col bg-[#080808]">
          {/* Query Title bar */}
          <div className="px-6 py-3 bg-[#0c0c0c] border-b border-[#222222] flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-[#4FD1C5] uppercase tracking-wider font-mono">
                Query {selectedQueryId} Description
              </span>
              <p className="text-xs text-gray-300 font-medium">
                {SQL_QUERIES_LIST.find(q => q.id === selectedQueryId)?.description}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={copyToClipboard}
                className="p-1.5 text-gray-400 hover:text-white bg-[#141414] hover:bg-[#1a1a1a] border border-[#222222] rounded-md transition-all flex items-center gap-1 text-[11px]"
                title="Copy SQL Syntax"
              >
                {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={executeQuery}
                disabled={isExecuting}
                className="px-4 py-1.5 bg-[#4FD1C5] hover:bg-[#3dbbb0] disabled:bg-[#4FD1C5]/50 text-black rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all font-bold uppercase tracking-wider"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isExecuting ? 'Compiling...' : 'Run SQL'}</span>
              </button>
            </div>
          </div>

          {/* SQL Editor Area */}
          <div className="p-4 bg-[#0a0a0a] border-b border-[#222222] relative">
            <div className="absolute right-4 top-4 text-[10px] text-gray-500 font-mono select-none">
              SQL EDITOR
            </div>
            <textarea
              value={customSql}
              onChange={(e) => setCustomSql(e.target.value)}
              className="w-full h-32 bg-transparent text-[#4FD1C5] font-mono text-xs focus:outline-none resize-none leading-relaxed"
              placeholder="Enter custom SQL query..."
              spellCheck="false"
            />
          </div>

          {/* Results Spreadsheet Grid */}
          <div className="flex-1 flex flex-col p-6 min-h-[250px]">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-300 tracking-tight uppercase">
                  Query Compilation Output
                </span>
                {queryResults.length > 0 && (
                  <span className="px-2 py-0.5 bg-[#4FD1C5]/10 text-[#4FD1C5] text-[10px] font-mono font-bold rounded-full">
                    {queryResults.length} rows returned
                  </span>
                )}
              </div>
              <span className="text-[10px] text-gray-500 font-mono select-none">
                SQL Console Sheet v1.0
              </span>
            </div>

            <div className="flex-1 bg-[#111111] border border-[#222222] rounded-xl overflow-hidden shadow-inner flex flex-col">
              {queryResults.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#0c0c0c]">
                  <div className="w-12 h-12 bg-[#4FD1C5]/10 text-[#4FD1C5] rounded-full flex items-center justify-center mb-3 border border-[#4FD1C5]/20">
                    <TermIcon className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-semibold text-white">Console Idle</p>
                  <p className="text-xs text-gray-400 max-w-sm mt-1">
                    Select a query from the directory list and click <strong className="text-[#4FD1C5]">Run SQL</strong> to compile queries live against the virtual DB state.
                  </p>
                </div>
              ) : (
                <div className="flex-1 overflow-auto max-h-[300px]">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#141414] text-gray-300 border-b border-[#222222] font-mono text-[11px]">
                        {resultHeaders.map((header, idx) => (
                          <th key={idx} className="px-4 py-2.5 font-semibold text-white uppercase tracking-wider">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#222222] font-mono text-xs">
                      {queryResults.map((row, rowIdx) => (
                        <tr key={rowIdx} className="hover:bg-[#141414]/50 transition-colors">
                          {row.map((cell: any, cellIdx: number) => (
                            <td key={cellIdx} className="px-4 py-2.5 text-gray-300 whitespace-nowrap">
                              {cell === null || cell === undefined ? (
                                <span className="text-gray-500 italic">NULL</span>
                              ) : (
                                cell.toString()
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
