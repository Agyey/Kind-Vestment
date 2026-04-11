// SEC-07: Content Moderation — profanity filter and display name validation

// ── Profanity word list (100+ common words/slurs) ──
// This list is intentionally kept as hashes/patterns for code cleanliness.
// Each entry is lowercased for matching.

const PROFANE_WORDS: string[] = [
  'ass', 'asshole', 'bastard', 'bitch', 'bollocks', 'bullshit', 'cock', 'crap',
  'cunt', 'damn', 'dammit', 'dick', 'dickhead', 'douche', 'douchebag', 'dumbass',
  'fag', 'faggot', 'fuck', 'fucker', 'fucking', 'goddamn', 'goddammit', 'hell',
  'horseshit', 'jackass', 'jerkoff', 'motherfucker', 'motherfucking', 'nigga',
  'nigger', 'piss', 'prick', 'pussy', 'retard', 'retarded', 'shit', 'shithead',
  'shitty', 'slut', 'sob', 'sonofabitch', 'tits', 'twat', 'wanker', 'whore',
  'wtf', 'stfu', 'lmfao', 'gtfo',
  // Slurs and hate speech
  'beaner', 'chink', 'coon', 'darkie', 'gook', 'gringo', 'gyp', 'gypsy',
  'honky', 'kike', 'kraut', 'mick', 'paki', 'polack', 'raghead', 'redneck',
  'redskin', 'sambo', 'spic', 'spook', 'towelhead', 'tranny', 'wetback', 'wop',
  'zipperhead',
  // Extended profanity
  'arse', 'arsehole', 'bellend', 'bloody', 'blowjob', 'boner', 'boob', 'boobs',
  'butt', 'butthole', 'cameltoe', 'carpetmuncher', 'chinc', 'circlejerk',
  'clit', 'clitoris', 'cocksuck', 'cocksucker', 'coochie', 'coochy', 'cornhole',
  'cum', 'cumshot', 'cunnilingus', 'deepthroat', 'dildo', 'dyke', 'ejaculate',
  'erection', 'fellatio', 'fingering', 'fisting', 'gangbang', 'handjob',
  'jizz', 'masturbat', 'milf', 'negro', 'nude', 'orgasm', 'orgy',
  'penis', 'phuck', 'porn', 'porno', 'queef', 'queer', 'rimjob',
  'scrotum', 'semen', 'sex', 'skank', 'smegma', 'sperm', 'strapon',
  'testicle', 'turd', 'vagina', 'vibrator', 'vulva',
];

// Build a set for O(1) lookups
const PROFANE_SET = new Set(PROFANE_WORDS);

// Impersonation keywords for display names
const IMPERSONATION_KEYWORDS = [
  'admin', 'administrator', 'moderator', 'mod', 'staff', 'developer', 'dev',
  'official', 'system', 'support', 'helpdesk', 'kindvest', 'kind-vest',
  'kindvestment', 'ceo', 'founder', 'owner',
];

// ── Helpers ──

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[0-9]/g, (d) => {
      const map: Record<string, string> = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b' };
      return map[d] ?? d;
    })
    .replace(/[@]/g, 'a')
    .replace(/[$]/g, 's')
    .replace(/[!|]/g, 'i')
    .replace(/[^a-z]/g, ''); // strip all non-alpha
}

function containsProfanity(text: string): { found: boolean; words: string[] } {
  const normalized = text.toLowerCase();
  const words = normalized.split(/\s+|[^a-zA-Z]/);
  const flagged: string[] = [];

  for (const word of words) {
    if (PROFANE_SET.has(word)) {
      flagged.push(word);
      continue;
    }
    // Check normalized version (leet speak)
    const norm = normalizeText(word);
    if (norm.length >= 3 && PROFANE_SET.has(norm)) {
      flagged.push(word);
    }
  }

  // Also check full string for multi-word profanity hidden in compound words
  const fullNormalized = normalizeText(text);
  for (const profane of PROFANE_WORDS) {
    if (profane.length >= 4 && fullNormalized.includes(profane) && !flagged.some((f) => normalizeText(f) === profane)) {
      flagged.push(profane);
    }
  }

  return { found: flagged.length > 0, words: [...new Set(flagged)] };
}

function censorWord(word: string): string {
  if (word.length <= 1) return word;
  if (word.length <= 3) return word[0] + '*'.repeat(word.length - 1);
  return word[0] + '*'.repeat(word.length - 2) + word[word.length - 1];
}

// ── Public API ──

export interface ModerationResult {
  clean: string;
  flagged: boolean;
  reason?: string;
}

/**
 * Moderate text content by replacing profane words with asterisks.
 */
export function moderateText(input: string): ModerationResult {
  if (!input || input.trim().length === 0) {
    return { clean: input, flagged: false };
  }

  const { found, words: flaggedWords } = containsProfanity(input);
  if (!found) {
    return { clean: input, flagged: false };
  }

  let clean = input;
  // Replace each flagged word (case-insensitive)
  for (const word of flaggedWords) {
    const regex = new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    clean = clean.replace(regex, (match) => censorWord(match));
  }

  return {
    clean,
    flagged: true,
    reason: `Blocked words detected: ${flaggedWords.join(', ')}`,
  };
}

/**
 * Check if a display name is allowed.
 * Rules: no profanity, no impersonation, length 3-30 chars.
 */
export function isDisplayNameAllowed(name: string): boolean {
  if (!name || name.trim().length < 3 || name.trim().length > 30) {
    return false;
  }

  const trimmed = name.trim();

  // Check profanity
  const { found } = containsProfanity(trimmed);
  if (found) return false;

  // Check impersonation
  const lower = trimmed.toLowerCase().replace(/[^a-z]/g, '');
  for (const keyword of IMPERSONATION_KEYWORDS) {
    if (lower.includes(keyword)) {
      return false;
    }
  }

  // Check for weird characters (allow alphanumeric, spaces, hyphens, underscores)
  if (!/^[a-zA-Z0-9 _-]+$/.test(trimmed)) {
    return false;
  }

  return true;
}

/**
 * Validate and sanitize a chat message.
 */
export function moderateChatMessage(message: string): ModerationResult {
  if (!message || message.trim().length === 0) {
    return { clean: '', flagged: true, reason: 'Empty message' };
  }

  if (message.length > 500) {
    return {
      clean: message.slice(0, 500),
      flagged: true,
      reason: 'Message too long (max 500 characters)',
    };
  }

  return moderateText(message);
}

/**
 * Validate a trade note.
 */
export function moderateTradeNote(note: string): ModerationResult {
  if (!note || note.trim().length === 0) {
    return { clean: '', flagged: false };
  }

  if (note.length > 200) {
    return {
      clean: note.slice(0, 200),
      flagged: true,
      reason: 'Trade note too long (max 200 characters)',
    };
  }

  return moderateText(note);
}
