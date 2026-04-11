'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export function AccountManager() {
  const [displayName, setDisplayName] = useState(() => {
    try {
      const player = JSON.parse(localStorage.getItem('kindvest-player') || '{}');
      return player?.state?.profile?.displayName ?? '';
    } catch {
      return '';
    }
  });
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  const updateName = () => {
    if (!displayName.trim()) return;
    try {
      const raw = localStorage.getItem('kindvest-player');
      if (raw) {
        const data = JSON.parse(raw);
        if (data?.state?.profile) {
          data.state.profile.displayName = displayName.trim();
          localStorage.setItem('kindvest-player', JSON.stringify(data));
          setSaved(true);
          setTimeout(() => setSaved(false), 2000);
        }
      }
    } catch {}
  };

  const resetAllData = () => {
    const keys = Object.keys(localStorage).filter((k) => k.startsWith('kindvest-'));
    keys.forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  };

  const deleteAccount = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-semibold text-gray-400 uppercase mb-3">Display Name</h3>
        <div className="flex gap-2">
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="flex-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300"
            placeholder="Your display name"
          />
          <Button variant="primary" size="sm" onClick={updateName}>
            {saved ? 'Saved!' : 'Save'}
          </Button>
        </div>
      </div>

      <Card size="sm" className="border-amber-500/20">
        <h3 className="text-sm font-semibold text-amber-400 mb-2">Reset All Data</h3>
        <p className="text-xs text-gray-500 mb-3">This will reset all your game progress, portfolios, achievements, and settings. This cannot be undone.</p>
        {showResetConfirm ? (
          <div className="flex gap-2">
            <Button variant="danger" size="sm" onClick={resetAllData}>Confirm Reset</Button>
            <Button variant="ghost" size="sm" onClick={() => setShowResetConfirm(false)}>Cancel</Button>
          </div>
        ) : (
          <Button variant="warning" size="sm" onClick={() => setShowResetConfirm(true)}>Reset Data</Button>
        )}
      </Card>

      <Card size="sm" className="border-rose-500/20">
        <h3 className="text-sm font-semibold text-rose-400 mb-2">Delete Account</h3>
        <p className="text-xs text-gray-500 mb-3">Permanently delete all data including your profile. This clears all localStorage data and cannot be recovered.</p>
        {showDeleteConfirm ? (
          <div className="flex gap-2">
            <Button variant="danger" size="sm" onClick={deleteAccount}>Yes, Delete Everything</Button>
            <Button variant="ghost" size="sm" onClick={() => setShowDeleteConfirm(false)}>Cancel</Button>
          </div>
        ) : (
          <Button variant="danger" size="sm" onClick={() => setShowDeleteConfirm(true)}>Delete Account</Button>
        )}
      </Card>
    </div>
  );
}
