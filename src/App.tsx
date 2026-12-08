/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Database, Terminal, FileText, Heart, Globe, Settings, Cpu } from 'lucide-react';
import FinancialTwinDashboard from './components/FinancialTwinDashboard';
import SqlTerminal from './components/SqlTerminal';
import ReportViewer from './components/ReportViewer';

type WorkspaceTab = 'simulation' | 'sql' | 'documentation';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('simulation');

  return (
    <div className="min-h-screen bg-[#080808] text-[#e0e0e0] flex flex-col font-sans border-8 border-[#1a1a1a]" id="project_root_layout">
      
      {/* Universal Workspace Header */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a] border-b border-[#222222] shadow-md shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo and Brand */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#4FD1C5]/10 rounded-xl flex items-center justify-center text-[#4FD1C5] border border-[#4FD1C5]/30">
                <Cpu className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-sm font-display font-bold tracking-widest text-white block uppercase">
                  Financial Shadow Twin
                </span>
                <span className="text-[10px] text-[#4FD1C5] font-mono font-bold block leading-none tracking-wider">
                  DBMS FINAL YEAR THESIS
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex space-x-1 bg-[#141414] p-1.5 rounded-xl border border-[#222] shadow-inner">
              <button
                onClick={() => setActiveTab('simulation')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'simulation'
                    ? 'bg-[#4FD1C5] text-black shadow-md font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span>1. Shadow Simulation</span>
              </button>

              <button
                onClick={() => setActiveTab('sql')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'sql'
                    ? 'bg-[#4FD1C5] text-black shadow-md font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>2. SQL Terminal</span>
              </button>

              <button
                onClick={() => setActiveTab('documentation')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'documentation'
                    ? 'bg-[#4FD1C5] text-black shadow-md font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>3. Thesis Documentation</span>
              </button>
            </nav>

            {/* Academic Tags */}
            <div className="hidden lg:flex items-center gap-2">
              <span className="px-2.5 py-1 bg-[#111] border border-[#222] rounded-full text-[10px] font-bold text-[#4FD1C5] tracking-wide font-mono uppercase">
                CSE PROJECT R23
              </span>
              <span className="px-2.5 py-1 bg-[#141414] border border-[#222] rounded-full text-[10px] font-bold text-emerald-400 tracking-wide font-mono uppercase">
                SUBMISSION READY
              </span>
            </div>

          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tab Router Render */}
        {activeTab === 'simulation' && <FinancialTwinDashboard />}
        {activeTab === 'sql' && <SqlTerminal />}
        {activeTab === 'documentation' && <ReportViewer />}

      </main>

      {/* Elegant Academic Footer */}
      <footer className="bg-[#0c0c0c] border-t border-[#222222] text-gray-400 py-12 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-[#222222] pb-8 mb-8">
            
            {/* Column 1 - Title */}
            <div>
              <div className="flex items-center gap-2.5 text-white mb-2">
                <Database className="w-5 h-5 text-[#4FD1C5]" />
                <span className="font-display font-bold tracking-wider text-base uppercase">
                  Digital Twin Financial Shadow System
                </span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
                A highly normalized, 3NF database design and virtual compounding simulation sandbox built for university DBMS curriculum standards.
              </p>
            </div>

            {/* Column 2 - Student details */}
            <div className="bg-[#141414] border border-[#222222] p-4 rounded-xl">
              <span className="text-[10px] font-bold text-[#4FD1C5] uppercase tracking-wider block font-mono">
                Project Architect Credentials
              </span>
              <div className="text-white text-sm font-bold font-display mt-1">
                TANGUTURU SOMESWARI
              </div>
              <div className="text-xs text-gray-400 font-mono mt-0.5">
                Roll No: 23711A0560 | Department of CSE
              </div>
            </div>

            {/* Column 3 - Technical stack */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block font-mono text-left md:text-right">
                DBMS Technology Stack Mappings
              </span>
              <div className="flex flex-wrap md:justify-end gap-1.5">
                {['MySQL 8.0', 'DML & DDL', 'SQL Triggers', 'Stored Procedures', 'Vite React', 'Python Streamlit'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-[#141414] rounded font-mono text-[9px] text-[#4FD1C5] font-bold border border-[#222222]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600 font-mono">
            <p>
              © 2026 Digital Twin Financial Shadow System. Academic Submission License.
            </p>
            <p className="flex items-center gap-1 mt-2 sm:mt-0">
              <span>Made with dedication for computer science scholarship</span>
              <Heart className="w-3 h-3 text-[#4FD1C5] fill-current" />
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
