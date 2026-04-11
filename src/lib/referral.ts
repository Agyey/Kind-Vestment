const REFERRAL_KEY = 'kindvest-referral';

interface ReferralData {
  code: string;
  referrals: string[];
  bonusClaimed: boolean;
}

function getData(): ReferralData {
  try {
    const stored = localStorage.getItem(REFERRAL_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return { code: generateCode(), referrals: [], bonusClaimed: false };
}

function saveData(data: ReferralData) {
  localStorage.setItem(REFERRAL_KEY, JSON.stringify(data));
}

function generateCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'KV-';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

export function getReferralCode(): string {
  const data = getData();
  if (!data.code) {
    data.code = generateCode();
    saveData(data);
  }
  return data.code;
}

export function getReferralCount(): number {
  return getData().referrals.length;
}

export function applyReferralCode(code: string): { success: boolean; xpBonus: number } {
  if (!code || code === getReferralCode()) return { success: false, xpBonus: 0 };
  const XP_BONUS = 500;
  const data = getData();
  if (!data.bonusClaimed) {
    data.bonusClaimed = true;
    saveData(data);
    return { success: true, xpBonus: XP_BONUS };
  }
  return { success: false, xpBonus: 0 };
}

export function recordReferral(referredUserId: string) {
  const data = getData();
  if (!data.referrals.includes(referredUserId)) {
    data.referrals.push(referredUserId);
    saveData(data);
  }
}

export const REFERRAL_XP_BONUS = 500;
