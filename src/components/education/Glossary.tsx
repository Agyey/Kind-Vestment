'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { GLOSSARY, GLOSSARY_CATEGORIES, type GlossaryCategory, type GlossaryTerm } from '@/data/glossary';

// ── Alphabet index ──

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

// ── Component ──

export function Glossary({ className }: { className?: string }) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<GlossaryCategory | 'all'>('all');
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  const filteredTerms = useMemo(() => {
    let terms = GLOSSARY;

    if (activeCategory !== 'all') {
      terms = terms.filter((t) => t.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      terms = terms.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q),
      );
    }

    if (activeLetter) {
      terms = terms.filter((t) => t.term[0].toUpperCase() === activeLetter);
    }

    return terms.sort((a, b) => a.term.localeCompare(b.term));
  }, [search, activeCategory, activeLetter]);

  // Group by first letter
  const groupedTerms = useMemo(() => {
    const groups: Record<string, GlossaryTerm[]> = {};
    for (const term of filteredTerms) {
      const letter = term.term[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(term);
    }
    return groups;
  }, [filteredTerms]);

  const handleTermClick = useCallback((termName: string) => {
    setExpandedTerm((prev) => (prev === termName ? null : termName));
  }, []);

  const handleRelatedClick = useCallback((relatedTerm: string) => {
    // Find the term and expand it
    const found = GLOSSARY.find((t) => t.term === relatedTerm);
    if (found) {
      setSearch('');
      setActiveCategory('all');
      setActiveLetter(null);
      setExpandedTerm(relatedTerm);
      // Scroll to it
      const el = document.getElementById(`glossary-${relatedTerm.replace(/\s+/g, '-')}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <Card variant="glow" glow="cyan" size="lg" className={className}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">📚</span>
          <div>
            <h2 className="text-lg font-bold text-white">Financial Glossary</h2>
            <p className="text-sm text-gray-400">{GLOSSARY.length} terms across {GLOSSARY_CATEGORIES.length} categories</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveLetter(null);
            }}
            placeholder="Search terms..."
            className="w-full bg-[#1a1a2e] border border-[#252542] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white text-sm"
            >
              x
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors',
              activeCategory === 'all'
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                : 'bg-[#1a1a2e] border-[#252542] text-gray-400 hover:text-white',
            )}
          >
            All
          </button>
          {GLOSSARY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors',
                activeCategory === cat.id
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                  : 'bg-[#1a1a2e] border-[#252542] text-gray-400 hover:text-white',
              )}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* A-Z quick nav */}
        <div className="flex flex-wrap gap-1">
          {ALPHABET.map((letter) => {
            const hasTerms = filteredTerms.some((t) => t.term[0].toUpperCase() === letter);
            return (
              <button
                key={letter}
                type="button"
                disabled={!hasTerms}
                onClick={() => setActiveLetter(activeLetter === letter ? null : letter)}
                className={cn(
                  'w-7 h-7 text-xs font-medium rounded transition-colors',
                  activeLetter === letter
                    ? 'bg-cyan-500 text-white'
                    : hasTerms
                      ? 'bg-[#1a1a2e] text-gray-400 hover:text-white hover:bg-[#252542]'
                      : 'bg-[#1a1a2e]/50 text-gray-600 cursor-not-allowed',
                )}
              >
                {letter}
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <p className="text-xs text-gray-500">
          Showing {filteredTerms.length} of {GLOSSARY.length} terms
        </p>

        {/* Terms list */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1 custom-scrollbar">
          {Object.entries(groupedTerms).map(([letter, terms]) => (
            <div key={letter}>
              <div className="sticky top-0 z-10 bg-[#141423] py-1">
                <h3 className="text-sm font-bold text-cyan-400">{letter}</h3>
              </div>
              <div className="space-y-1.5 mt-1">
                {terms.map((term) => {
                  const isExpanded = expandedTerm === term.term;
                  return (
                    <div
                      key={term.term}
                      id={`glossary-${term.term.replace(/\s+/g, '-')}`}
                    >
                      <button
                        type="button"
                        onClick={() => handleTermClick(term.term)}
                        className="w-full text-left"
                      >
                        <div className={cn(
                          'p-3 rounded-lg border transition-colors duration-200',
                          isExpanded
                            ? 'bg-[#1a1a2e] border-cyan-500/30'
                            : 'bg-[#1a1a2e]/40 border-transparent hover:bg-[#1a1a2e] hover:border-[#252542]',
                        )}>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-white">{term.term}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-gray-500 bg-[#252542] px-1.5 py-0.5 rounded">
                                {term.category}
                              </span>
                              <motion.span
                                animate={{ rotate: isExpanded ? 180 : 0 }}
                                transition={{ duration: 0.15 }}
                                className="text-gray-500 text-xs"
                              >
                                ▼
                              </motion.span>
                            </div>
                          </div>

                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2, ease: 'easeOut' as const }}
                                className="overflow-hidden"
                              >
                                <p className="text-sm text-gray-300 mt-2 leading-relaxed">
                                  {term.definition}
                                </p>
                                {term.relatedTerms.length > 0 && (
                                  <div className="mt-2 flex flex-wrap gap-1.5">
                                    <span className="text-[10px] text-gray-500 mr-1">Related:</span>
                                    {term.relatedTerms.map((related) => (
                                      <button
                                        key={related}
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleRelatedClick(related);
                                        }}
                                        className="text-[10px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded px-1.5 py-0.5 hover:bg-cyan-500/20 transition-colors"
                                      >
                                        {related}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {filteredTerms.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg mb-1">No terms found</p>
              <p className="text-sm">Try a different search or category</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
