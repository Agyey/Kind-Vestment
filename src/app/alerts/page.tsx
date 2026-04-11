'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';
import { useAlertStore } from '@/stores/useAlertStore';

export default function AlertsPage() {
  const { alerts, firedAlerts, createAlert, removeAlert, clearFired } = useAlertStore();
  const [symbol, setSymbol] = useState('');
  const [condition, setCondition] = useState<'above' | 'below'>('above');
  const [targetPrice, setTargetPrice] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const activeAlerts = alerts.filter((a) => a.active);

  const handleCreate = () => {
    if (!symbol.trim() || !targetPrice) return;
    createAlert(symbol.trim(), condition, Number(targetPrice));
    setSymbol('');
    setTargetPrice('');
    setShowCreate(false);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' as const }}>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Price Alerts</h1>
            <Button variant="primary" size="sm" onClick={() => setShowCreate(true)}>+ New Alert</Button>
          </div>
        </motion.div>

        <AnimatePresence>
          {showCreate && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <Card>
                <h3 className="text-sm font-semibold text-white mb-3">Create Alert</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">Symbol</label>
                    <input value={symbol} onChange={(e) => setSymbol(e.target.value.toUpperCase())} placeholder="AAPL" className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300" />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">Condition</label>
                    <select value={condition} onChange={(e) => setCondition(e.target.value as 'above' | 'below')} className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300">
                      <option value="above">Price Above</option>
                      <option value="below">Price Below</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">Target Price</label>
                    <input type="number" value={targetPrice} onChange={(e) => setTargetPrice(e.target.value)} placeholder="150.00" className="w-full mt-1 bg-[#0a0a0f] border border-[#1a1a2e] rounded-md px-3 py-2 text-sm text-gray-300" />
                  </div>
                </div>
                <div className="flex gap-2 justify-end mt-3">
                  <Button variant="ghost" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
                  <Button variant="success" size="sm" onClick={handleCreate}>Create</Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div>
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Active Alerts ({activeAlerts.length})</h2>
          {activeAlerts.length === 0 ? (
            <Card className="text-center py-8">
              <p className="text-sm text-gray-500">No active alerts</p>
            </Card>
          ) : (
            <div className="space-y-2">
              {activeAlerts.map((alert) => (
                <Card key={alert.id} size="sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-white">{alert.symbol}</span>
                      <span className={cn('text-xs px-2 py-0.5 rounded-full', alert.condition === 'above' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400')}>
                        {alert.condition === 'above' ? '\u2191 Above' : '\u2193 Below'} {formatCurrency(alert.targetPrice)}
                      </span>
                    </div>
                    <button onClick={() => removeAlert(alert.id)} className="text-gray-500 hover:text-rose-400 transition-colors text-xs">&times;</button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {firedAlerts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-300">Fired History</h2>
              <Button variant="ghost" size="sm" onClick={clearFired}>Clear</Button>
            </div>
            <div className="space-y-2">
              {firedAlerts.map((alert) => (
                <Card key={alert.id} size="sm" className="opacity-70">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-300">{alert.symbol}</span>
                      <span className="text-xs text-gray-500">
                        {alert.condition} {formatCurrency(alert.targetPrice)}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-500">
                      {alert.triggeredAt ? new Date(alert.triggeredAt).toLocaleString() : ''}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
