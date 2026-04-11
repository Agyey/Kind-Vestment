'use client';

import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

// ── Types ──

interface CertificateProps {
  moduleName: string;
  completionDate: string; // formatted date string
  quizAverage: number; // 0-100
  playerName: string;
  className?: string;
}

// ── Component ──

export function Certificate({
  moduleName,
  completionDate,
  quizAverage,
  playerName,
  className,
}: CertificateProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleShare = useCallback(() => {
    // Generate a shareable text
    const text = `I completed "${moduleName}" on Kind-Vest with a ${quizAverage}% quiz average! #KindVest #InvestmentSimulator`;
    if (navigator.share) {
      navigator.share({ title: 'Kind-Vest Certificate', text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }, [moduleName, quizAverage]);

  const handleDownload = useCallback(() => {
    // Use html2canvas if available, otherwise fallback to a styled capture
    const el = cardRef.current;
    if (!el) return;

    (import('html2canvas' as string) as Promise<{ default: (el: HTMLElement, opts: Record<string, unknown>) => Promise<HTMLCanvasElement> }>)
      .then(({ default: html2canvas }) => {
        return html2canvas(el, {
          backgroundColor: '#0a0a14',
          scale: 2,
        });
      })
      .then((canvas) => {
        const link = document.createElement('a');
        link.download = `kindvest-certificate-${moduleName.replace(/\s+/g, '-').toLowerCase()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      })
      .catch(() => {
        // Fallback: just copy to clipboard
        const text = `Kind-Vest Certificate of Completion\n${moduleName}\nAwarded to: ${playerName}\nQuiz Average: ${quizAverage}%\nDate: ${completionDate}`;
        navigator.clipboard.writeText(text).catch(() => {});
      });
  }, [moduleName, playerName, quizAverage, completionDate]);

  const gradeLabel = quizAverage >= 90 ? 'With Distinction' : quizAverage >= 80 ? 'With Honors' : quizAverage >= 70 ? 'Passed' : 'Completed';

  return (
    <div className={className}>
      {/* Certificate card */}
      <motion.div
        ref={cardRef}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
        className="relative"
      >
        {/* Outer ornamental border */}
        <div className="p-1 bg-gradient-to-br from-amber-500/40 via-yellow-400/30 to-amber-600/40 rounded-2xl">
          {/* Inner ornamental border */}
          <div className="p-0.5 bg-[#0e0e1a] rounded-xl">
            <div className="p-1 bg-gradient-to-br from-amber-500/20 via-transparent to-amber-500/20 rounded-xl">
              {/* Certificate body */}
              <div className="bg-gradient-to-b from-[#0e0e1a] to-[#12121f] rounded-lg p-8 text-center space-y-5">
                {/* Top seal */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                    <span className="text-3xl">🏆</span>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h2 className="text-xs uppercase tracking-[0.3em] text-amber-400/70 font-medium">
                    Certificate of Completion
                  </h2>
                  <div className="mt-2 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
                </div>

                {/* Subtitle */}
                <p className="text-sm text-gray-400">This certifies that</p>

                {/* Player name */}
                <h3 className="text-2xl font-bold text-white font-serif tracking-wide">
                  {playerName}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400">
                  has successfully completed the module
                </p>

                {/* Module name */}
                <div className="py-2">
                  <h4 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    {moduleName}
                  </h4>
                </div>

                {/* Grade badge */}
                <div className="flex justify-center">
                  <span className={cn(
                    'px-4 py-1.5 rounded-full text-sm font-semibold border',
                    quizAverage >= 90
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                      : quizAverage >= 80
                        ? 'bg-purple-500/15 border-purple-500/40 text-purple-300'
                        : quizAverage >= 70
                          ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                          : 'bg-gray-500/15 border-gray-500/40 text-gray-300',
                  )}>
                    {gradeLabel} - {quizAverage}% Average
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

                {/* Date and signature */}
                <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
                  <div className="text-left">
                    <p className="text-gray-600 mb-1">Date Awarded</p>
                    <p className="text-gray-400">{completionDate}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl opacity-50 mb-1">🤖</div>
                    <p className="text-gray-600">Vestor</p>
                    <p className="text-[10px] text-gray-600">AI Instructor</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600 mb-1">Platform</p>
                    <p className="text-amber-400/70 font-semibold">Kind-Vest</p>
                  </div>
                </div>

                {/* Verification ID */}
                <p className="text-[9px] text-gray-600 tracking-wider">
                  ID: KV-{Date.now().toString(36).toUpperCase()}-{Math.random().toString(36).slice(2, 6).toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action buttons */}
      <div className="flex gap-3 mt-4 justify-center">
        <button
          type="button"
          onClick={handleDownload}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 transition-colors"
        >
          Download
        </button>
        <button
          type="button"
          onClick={handleShare}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/25 transition-colors"
        >
          Share
        </button>
      </div>
    </div>
  );
}
