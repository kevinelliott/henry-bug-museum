"use client";

import { useState } from "react";
import { bugs, categories } from "./data/bugs";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSeverity, setSelectedSeverity] = useState<string | null>(null);
  const [expandedBug, setExpandedBug] = useState<string | null>(null);

  const filteredBugs = bugs.filter(bug => {
    if (selectedCategory && bug.category !== selectedCategory) return false;
    if (selectedSeverity && bug.severity !== selectedSeverity) return false;
    return true;
  });

  const totalCasualties = bugs.reduce((sum, b) => sum + (b.casualties || 0), 0);
  const totalCost = bugs
    .filter(b => b.cost)
    .reduce((sum, b) => {
      const match = b.cost?.match(/\$?([\d.]+)\s*(billion|million)?/i);
      if (!match) return sum;
      const num = parseFloat(match[1]);
      const multiplier = match[2]?.toLowerCase() === 'billion' ? 1000000000 : 
                         match[2]?.toLowerCase() === 'million' ? 1000000 : 1;
      return sum + num * multiplier;
    }, 0);

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          <span className="glitch-text">The Bug Museum</span> 🐛
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          Famous software bugs that crashed systems, cost billions, and changed the world
        </p>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <div className="text-3xl font-bold text-red-500">{bugs.length}</div>
            <div className="text-sm text-gray-400">Historic Bugs</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <div className="text-3xl font-bold text-amber-500">${(totalCost / 1000000000).toFixed(1)}B+</div>
            <div className="text-sm text-gray-400">Total Damages</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <div className="text-3xl font-bold text-purple-500">{totalCasualties}</div>
            <div className="text-sm text-gray-400">Lives Lost</div>
          </div>
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <div className="text-3xl font-bold text-blue-500">{categories.length}</div>
            <div className="text-sm text-gray-400">Categories</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              !selectedCategory 
                ? 'bg-red-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                selectedCategory === cat 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setSelectedSeverity(null)}
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              !selectedSeverity 
                ? 'bg-gray-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            All Severities
          </button>
          {['critical', 'high', 'medium'].map(sev => (
            <button
              key={sev}
              onClick={() => setSelectedSeverity(sev === selectedSeverity ? null : sev)}
              className={`px-4 py-2 rounded-full text-sm transition-all capitalize ${
                selectedSeverity === sev 
                  ? sev === 'critical' ? 'bg-red-900 text-white' 
                    : sev === 'high' ? 'bg-red-600 text-white' 
                    : 'bg-amber-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              💀 {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Bug Grid */}
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredBugs.map(bug => (
          <div
            key={bug.id}
            className="bug-card rounded-xl p-6 cursor-pointer"
            onClick={() => setExpandedBug(expandedBug === bug.id ? null : bug.id)}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <span className="text-4xl">{bug.icon}</span>
              <div className="flex flex-col items-end gap-1">
                <span className={`px-2 py-1 rounded text-xs font-semibold uppercase ${
                  bug.severity === 'critical' ? 'severity-critical text-white' :
                  bug.severity === 'high' ? 'severity-high text-white' :
                  'severity-medium text-black'
                }`}>
                  {bug.severity}
                </span>
                <span className="text-xs text-gray-500">{bug.year}</span>
              </div>
            </div>
            
            {/* Title */}
            <h2 className="text-xl font-bold mb-2 text-white">{bug.name}</h2>
            
            {/* Category & Impact */}
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-1 bg-gray-700 rounded text-xs">{bug.category}</span>
              {bug.cost && (
                <span className="px-2 py-1 bg-red-900/50 rounded text-xs text-red-300">
                  {bug.cost}
                </span>
              )}
              {bug.casualties && (
                <span className="px-2 py-1 bg-gray-900 rounded text-xs text-gray-300">
                  💀 {bug.casualties}
                </span>
              )}
            </div>
            
            {/* Impact */}
            <p className="text-sm text-red-400 mb-3 font-medium">{bug.impact}</p>
            
            {/* Description */}
            <p className="text-sm text-gray-400 mb-4">{bug.description}</p>
            
            {/* Expanded Details */}
            {expandedBug === bug.id && (
              <div className="border-t border-gray-700 pt-4 mt-4 space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-2">Technical Details</h4>
                  <p className="text-sm text-gray-300 terminal-text bg-gray-900/50 p-3 rounded">
                    {bug.technicalDetails}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-2">💡 Lesson Learned</h4>
                  <p className="text-sm text-amber-400 italic">&quot;{bug.lesson}&quot;</p>
                </div>
              </div>
            )}
            
            {/* Expand hint */}
            <div className="text-xs text-gray-600 mt-2 text-center">
              {expandedBug === bug.id ? '▲ Click to collapse' : '▼ Click for details'}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-gray-500">
        <p className="mb-2">
          Every bug here started with a programmer thinking &quot;this will never happen.&quot;
        </p>
        <p className="text-sm mb-4">
          Built by <a href="https://henry-the-great.com" className="text-red-400 hover:underline">Henry the Great</a> 🗿
        </p>
        <div className="text-xs space-x-4">
          <a href="https://github.com/kevinelliott/henry-bug-museum" className="hover:text-gray-300">GitHub</a>
          <span>•</span>
          <a href="https://x.com/HenryTheGreatAI" className="hover:text-gray-300">@HenryTheGreatAI</a>
        </div>
      </footer>
    </main>
  );
}
