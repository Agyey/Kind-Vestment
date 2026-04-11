'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { useSocialStore } from '@/stores/useSocialStore';

interface ReportButtonProps {
  userId: string;
  contentId?: string;
  className?: string;
}

const REPORT_REASONS = [
  'Spam or misleading',
  'Harassment or bullying',
  'Inappropriate content',
  'Market manipulation',
  'Other',
];

export function ReportButton({ userId, contentId, className }: ReportButtonProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { blockUser, muteUser, blockedUsers, mutedUsers } = useSocialStore();

  const isBlocked = blockedUsers.includes(userId);
  const isMuted = mutedUsers.includes(userId);

  const handleReport = () => {
    if (!reason) return;
    const reports = JSON.parse(localStorage.getItem('kindvest-reports') || '[]');
    reports.push({ userId, contentId, reason, timestamp: Date.now() });
    localStorage.setItem('kindvest-reports', JSON.stringify(reports));
    setSubmitted(true);
    setTimeout(() => { setShowReport(false); setSubmitted(false); setReason(''); }, 1500);
  };

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="p-1.5 text-gray-500 hover:text-gray-300 transition-colors text-sm"
        title="More actions"
      >
        &#8942;
      </button>

      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-8 z-50 bg-[#1a1a2e] border border-[#252542] rounded-lg shadow-xl min-w-[140px]"
          >
            <button
              onClick={() => { setShowReport(true); setShowMenu(false); }}
              className="w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-white/5 transition-colors"
            >
              Report
            </button>
            <button
              onClick={() => { muteUser(userId); setShowMenu(false); }}
              className="w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-white/5 transition-colors"
            >
              {isMuted ? 'Unmute' : 'Mute'}
            </button>
            <button
              onClick={() => { blockUser(userId); setShowMenu(false); }}
              className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:bg-white/5 transition-colors"
            >
              {isBlocked ? 'Unblock' : 'Block'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showReport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/60 flex items-center justify-center p-4"
            onClick={() => setShowReport(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Card className="w-80">
                {submitted ? (
                  <div className="text-center py-4">
                    <p className="text-sm text-emerald-400 font-semibold">Report submitted</p>
                    <p className="text-xs text-gray-500 mt-1">Thank you for keeping the community safe</p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-sm font-semibold text-white mb-3">Report Content</h3>
                    <div className="space-y-2">
                      {REPORT_REASONS.map((r) => (
                        <button
                          key={r}
                          onClick={() => setReason(r)}
                          className={cn(
                            'w-full text-left px-3 py-2 text-xs rounded-lg transition-colors',
                            reason === r ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-[#0a0a0f] text-gray-400 hover:text-gray-200',
                          )}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2 justify-end mt-4">
                      <Button variant="ghost" size="sm" onClick={() => setShowReport(false)}>Cancel</Button>
                      <Button variant="danger" size="sm" onClick={handleReport} disabled={!reason}>Submit</Button>
                    </div>
                  </>
                )}
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
