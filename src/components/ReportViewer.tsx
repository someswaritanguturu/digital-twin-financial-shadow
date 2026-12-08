/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Search, Copy, Check, Filter, ArrowRight, ClipboardCopy } from 'lucide-react';
import { REPORT_CHAPTERS, ReportChapter } from '../data/reportData';

export default function ReportViewer() {
  const [selectedId, setSelectedId] = useState<string>('abstract');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeChapter = REPORT_CHAPTERS.find(c => c.id === selectedId) || REPORT_CHAPTERS[0];

  const categories = ['ALL', ...Array.from(new Set(REPORT_CHAPTERS.map(c => c.category)))];

  const filteredChapters = REPORT_CHAPTERS.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-[#111111] rounded-2xl shadow-xl border border-[#222222] overflow-hidden" id="report_viewer_root">
      {/* Report Header */}
      <div className="bg-gradient-to-r from-[#0d1b1a] to-[#0a0a0a] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#4FD1C5]/10 rounded-lg text-[#4FD1C5]">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-white font-display font-bold tracking-tight text-lg">
              Project Documentation & Thesis Workspace
            </h2>
            <p className="text-xs text-[#4FD1C5] font-mono">
              Complete Submission-Ready DBMS Report | Designed for University Boards
            </p>
          </div>
        </div>
        <div className="text-right sm:text-right text-xs">
          <p className="text-[#4FD1C5] font-mono">Student: TANGUTURU SOMESWARI</p>
          <p className="text-gray-300 font-mono">Roll No: 23711A0560</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        {/* Left Sidebar - Navigation */}
        <div className="lg:col-span-4 border-r border-[#222222] flex flex-col max-h-[640px] bg-[#0c0c0c]">
          <div className="p-4 bg-[#0a0a0a] border-b border-[#222222] space-y-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search report chapters..."
                className="w-full bg-[#141414] border border-[#222222] rounded-lg pl-9 pr-4 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#4FD1C5]/20"
              />
            </div>
            {/* Category Pill Filters */}
            <div className="flex flex-wrap gap-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#4FD1C5] text-black font-bold'
                      : 'bg-[#141414] text-gray-400 hover:bg-[#1a1a1a]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-y-auto flex-1 p-2 space-y-1">
            {filteredChapters.map((chap) => (
              <button
                key={chap.id}
                onClick={() => setSelectedId(chap.id)}
                className={`w-full text-left p-2.5 rounded-lg transition-colors flex items-center justify-between gap-2 text-xs group ${
                  selectedId === chap.id
                    ? 'bg-[#4FD1C5]/10 text-white font-semibold border-l-4 border-[#4FD1C5]'
                    : 'hover:bg-[#141414] text-gray-400'
                }`}
              >
                <div className="flex-1 truncate">
                  <div className="font-medium truncate group-hover:text-[#4FD1C5]">{chap.title}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{chap.category}</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
            {filteredChapters.length === 0 && (
              <div className="text-center p-6 text-gray-500 text-xs">No matching chapters found.</div>
            )}
          </div>
        </div>

        {/* Right Side - Chapter Viewer */}
        <div className="lg:col-span-8 flex flex-col bg-[#080808]">
          <div className="px-6 py-3 bg-[#0c0c0c] border-b border-[#222222] flex justify-between items-center shrink-0">
            <span className="text-[10px] font-bold text-[#4FD1C5] uppercase tracking-wider font-mono">
              Academic Chapter Viewport
            </span>
            <button
              onClick={() => handleCopy(activeChapter.id, activeChapter.content)}
              className="px-3 py-1.5 bg-[#141414] hover:bg-[#1a1a1a] text-gray-300 hover:text-white border border-[#222222] rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              {copiedId === activeChapter.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#4FD1C5]" />
                  <span className="text-[#4FD1C5]">Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <ClipboardCopy className="w-3.5 h-3.5 text-gray-400" />
                  <span>Copy Chapter Text</span>
                </>
              )}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 max-h-[600px] prose prose-invert prose-sm max-w-none bg-[#080808]">
            <div className="markdown-body">
              {activeChapter.content.split('\n').map((line, idx) => {
                // Check if it's a code block
                if (line.trim().startsWith('```')) {
                  return null; // Simple renderer doesn't need to double-render syntax delimiters
                }
                
                // Simple custom rendering of styling for nice academic paper look
                if (line.startsWith('###')) {
                  return (
                    <h3 key={idx} className="text-lg font-display font-bold text-white mt-4 mb-2 border-b border-[#222222] pb-1">
                      {line.replace('###', '').trim()}
                    </h3>
                  );
                }
                if (line.startsWith('####')) {
                  return (
                    <h4 key={idx} className="text-sm font-display font-semibold text-gray-200 mt-3 mb-1">
                      {line.replace('####', '').trim()}
                    </h4>
                  );
                }
                if (line.startsWith('-') || line.startsWith('*')) {
                  const content = line.substring(1).trim();
                  // Check if bold prefix exists
                  const boldParts = content.split('**');
                  if (boldParts.length >= 3) {
                    return (
                      <li key={idx} className="text-xs text-gray-300 ml-4 list-disc my-1">
                        <strong className="text-white font-bold">{boldParts[1]}</strong>
                        {boldParts.slice(2).join('')}
                      </li>
                    );
                  }
                  return (
                    <li key={idx} className="text-xs text-gray-300 ml-4 list-disc my-1">
                      {content}
                    </li>
                  );
                }
                if (line.startsWith('|')) {
                  // Table row parsing
                  const cells = line.split('|').map(c => c.trim()).filter(c => c !== '');
                  // Skip formatting line e.g. :---
                  if (cells[0] && (cells[0].startsWith(':---') || cells[0].startsWith('---'))) {
                    return null;
                  }
                  return (
                    <div key={idx} className="flex border-b border-[#222222] py-1.5 text-xs font-mono text-gray-300">
                      {cells.map((cell, cIdx) => (
                        <div key={cIdx} className={`flex-1 px-2 ${cIdx === 0 ? 'font-bold max-w-[80px] text-[#4FD1C5]' : ''}`}>
                          {cell}
                        </div>
                      ))}
                    </div>
                  );
                }

                if (line.trim() === '') {
                  return <div key={idx} className="h-2" />;
                }

                // Standard text row
                const boldParts = line.split('**');
                if (boldParts.length >= 3) {
                  return (
                    <p key={idx} className="text-xs text-gray-300 leading-relaxed my-2">
                      {boldParts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="text-white font-bold">{part}</strong> : part)}
                    </p>
                  );
                }

                return (
                  <p key={idx} className="text-xs text-gray-300 leading-relaxed my-2">
                    {line}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
