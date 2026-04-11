import type { VestorEmotion } from '@/types/mascot';

export type VestorTrigger =
  | 'trade_executed'
  | 'profit_milestone'
  | 'loss_threshold'
  | 'achievement_unlocked'
  | 'level_up'
  | 'scenario_start'
  | 'scenario_end'
  | 'market_crash'
  | 'streak_milestone'
  | 'first_visit'
  | 'welcome_back'
  | 'idle_long';

interface VestorReaction {
  emotion: VestorEmotion;
  message: string;
}

// ---- Message pools by trigger ----

const TRADE_MESSAGES = [
  'Order filled! Every trade is a lesson in disguise.',
  'Trade executed! Remember, consistency beats perfection.',
  'Nice move! Patience and discipline make the difference.',
  'Position opened! Keep your risk management tight.',
  'Trade confirmed! The market rewards the prepared.',
  'Filled! Watch your position and stick to your plan.',
  'Order complete! Smart traders plan their exits before entry.',
  'Executed! Diversification is your friend here.',
  'Done! Great traders are made, not born. Keep going!',
  'Trade in! Let the market come to you, not the other way.',
  'Position updated! Stay objective, stay profitable.',
  'Filled successfully! Think long-term, act with discipline.',
  'New trade! Remember: the trend is your friend.',
  'Got it! Always know your maximum loss before entering.',
  'Trade locked in! Risk only what you can afford to learn from.',
  'Executed! The best investors are lifelong students.',
  'Position entered! Watch for confirmation before adding more.',
  'Order in! Small consistent gains compound into fortunes.',
  'Done deal! Manage your risk, and profits will follow.',
  'Trade placed! Every master was once a disaster. Keep learning!',
  'Filled! Review this trade later to build your edge.',
  'In the market! Check your portfolio balance after big moves.',
  'New position! Stay calm and trust your analysis.',
  'Order done! The market tests patience daily. Pass the test!',
  'Executed nicely! Consider setting a stop-loss for protection.',
  'Trade complete! Journaling your trades accelerates growth.',
  'Position active! Monitor but don\'t over-manage.',
  'Done! The goal isn\'t to win every trade, but to win overall.',
  'Order confirmed! Great entry point awareness!',
  'Filled! Time in the market beats timing the market.',
  'Trade on! Focus on process, not outcomes.',
  'Position open! Risk management is the key to longevity.',
  'Executed! The best time to invest was yesterday. The next best is today.',
  'In! Remember: cut your losses short, let winners run.',
  'Trade set! Bulls make money, bears make money, pigs get slaughtered.',
  'Active position! Trust but verify — always do your homework.',
  'Order filled! This is how you build experience.',
  'Done! Dollar-cost averaging smooths out the bumps.',
  'Trade placed! You\'re building something here.',
  'Position confirmed! Every expert was once a beginner.',
  'Filled! Keep your position sizing consistent.',
  'Executed! Slow and steady wins the investing race.',
  'New trade logged! Knowledge compounds just like returns.',
  'In the game! Stay focused on your investment thesis.',
];

const PROFIT_MESSAGES = [
  'Your portfolio is looking green! Outstanding work!',
  'Profits are climbing! You\'re developing a real edge.',
  'That return is impressive! You\'ve earned this.',
  'Green across the board! Your strategy is paying off.',
  'The gains keep coming! Remember to rebalance periodically.',
  'Excellent performance! Consistent profits are the goal.',
  'You\'re in the money! Consider locking in some profits.',
  'Looking good! This is what good risk management delivers.',
  'Portfolio up! The compounding is working its magic.',
  'Nice gains! Stay humble — the market can be humbling.',
  'Profitable territory! Your patience is being rewarded.',
  'That\'s a solid return! You should be proud.',
  'Green portfolio! The market favors the prepared.',
  'Gains realized! This is what happens when you stick to a plan.',
  'Up and to the right! Protect these profits.',
  'Great milestone! Top-performing portfolios are built on discipline.',
  'Profit target hit! Time to celebrate (briefly) and plan ahead.',
  'Your account is growing! Compound growth is the 8th wonder.',
  'Solid returns! Keep your ego in check though.',
  'Winning streak! But remember, every streak ends eventually.',
  'Portfolio growing nicely! You\'re learning the game fast.',
  'Green! Let the winners ride but know when to harvest.',
  'Nice profit! Consider diversifying your gains.',
  'Returns are looking healthy! Stay the course.',
  'Portfolio milestone achieved! Great money management.',
  'That\'s a beautiful P&L! You\'ve done your homework.',
  'Profit checkpoint! Log what\'s working so you can repeat it.',
  'Growth mode activated! Your strategy is validated.',
  'Gains on gains! This is how wealth is built.',
  'Outstanding! Your risk/reward ratio is on point.',
  'Profitable and proud! You\'re ahead of most beginners.',
  'Cash flow positive! Keep that momentum going.',
];

const LOSS_MESSAGES = [
  'Drawdown happening — but losses are tuition for better trades.',
  'Red on the screen. Take a breath. You learn more from losses than wins.',
  'Market dip affecting you. Stay calm, panic sells are rarely good.',
  'Don\'t worry about this dip — it\'s part of the journey.',
  'Losses can sting, but they forge better investors. Hang in there.',
  'Rough patch. Consider reviewing your stop-losses.',
  'The market is testing you. Stay disciplined.',
  'Red numbers now, but the market is cyclical. Think long-term.',
  'This too shall pass. Use this as a learning opportunity.',
  'Drawdown detected. Time to review, not react emotionally.',
  'Sometimes the market wins. It\'s how you respond that matters.',
  'Loss noted. The best investors lose sometimes — they just lose less.',
  'Hard day in the market. Step back and reassess if needed.',
  'Portfolio under pressure. Check your risk exposure.',
  'Not every trade works. That\'s why we diversify.',
  'Market headwinds. Double-check your thesis.',
  'The dip is temporary. Your education is permanent.',
  'Losses happen to everyone. The key is managing them.',
  'Experiencing a pullback. This is where mental discipline counts.',
  'Don\'t let short-term losses derail long-term strategy.',
  'Red day. Great investors use these to learn and adapt.',
  'Market lesson in progress. Take notes for next time.',
  'Loss detected — but you\'re still learning, and that\'s winning.',
  'Tough times reveal true investors. You\'ve got this.',
  'Portfolio down but not out. Review and adjust.',
  'Every loss teaches something. What\'s this one saying?',
  'Markets are volatile. That\'s the price of admission.',
  'Down but learning. That\'s better than up and clueless.',
];

const ACHIEVEMENT_MESSAGES = [
  'Achievement unlocked! You\'re becoming a true investor!',
  'New badge earned! Your collection is growing!',
  'Achievement get! You should be proud of this milestone.',
  'Badge unlocked! Add it to your growing trophy case.',
  'Earned a new achievement! You\'re making real progress.',
  'New accomplishment! The path to mastery is paved with these.',
  'Achievement complete! That one was well-deserved.',
  'You just leveled up your skills! New badge incoming!',
  'Look at you go! Another achievement in the bag.',
  'Milestone reached and documented! Keep collecting!',
  'Achievement unlocked! Your investor profile is impressive.',
  'New badge acquired! Frame-worthy accomplishment.',
  'That took skill! Achievement well earned.',
  'Impressive! Not everyone unlocks that one.',
  'Achievement hunter status: active! Nice work.',
  'Another one for the wall! Great achievement.',
  'You collected that badge like a pro!',
  'Rare achievement unlocked! You\'re in elite company.',
  'Badge of honor earned! Display it proudly.',
  'Achievement popped! Your dedication is showing.',
];

const LEVEL_UP_MESSAGES = [
  'LEVEL UP! You\'ve evolved as an investor!',
  'New level reached! New features unlocked for you!',
  'Congratulations on leveling up! The journey continues!',
  'Level complete! You\'ve proven your investing mettle!',
  'Ascended to a new level! Your progress is remarkable!',
  'DING! Level up! Each level makes you a sharper investor.',
  'You climbed to the next level! Proud of you!',
  'Level advancement! New tools and challenges await!',
  'Growth unlocked! Your experience is compounding!',
  'New investor tier reached! You\'re moving up!',
  'Level milestone! Very few reach this point.',
  'Promoted! Your trading acumen has grown significantly.',
  'New rank achieved! The view from here is better.',
  'Level up party! Your persistence paid off!',
  'Tier upgrade! Access to advanced strategies unlocked!',
  'Rank increase! You\'re becoming a seasoned investor.',
];

const SCENARIO_START_MESSAGES = [
  'New scenario begins! Study the market conditions carefully.',
  'Scenario loaded! Read the briefing before making moves.',
  'Let\'s do this! New challenge, new opportunities!',
  'Fresh scenario! Analyze the market conditions first.',
  'Challenge accepted! Start with a plan, not a trade.',
  'New mission! Think before you trade.',
  'Scenario initiated! Survey the landscape before diving in.',
  'Here we go! Historical markets have much to teach.',
  'Ready? This scenario will test your skills!',
  'New challenge! Don\'t rush — the best moves are calculated.',
  'Scenario active! Remember: plan your trade, trade your plan.',
  'Starting fresh! What\'s your strategy going to be?',
  'Game on! Research the available stocks first.',
  'Let the scenario begin! Take your time to analyze.',
  'Challenge mode! May the odds be in your favor.',
  'New territory! Study the fundamentals before trading.',
];

const SCENARIO_END_MESSAGES = [
  'Scenario complete! Let\'s see how you did!',
  'Finished! Time to review your performance.',
  'All done! Your results tell a story of growth.',
  'Challenge concluded! Every scenario makes you better.',
  'The bell has rung! How\'s your scorecard looking?',
  'Scenario wrapped up! Let\'s analyze your decisions.',
  'Time\'s up! Your choices defined this outcome.',
  'Completed! Remember to study what worked and what didn\'t.',
  'Scenario over! Check your score and learn from it.',
  'Done! Win or lose, you\'re a better investor now.',
  'End of scenario! The real prize is the knowledge gained.',
  'Wrapped! Compare your performance to previous attempts.',
  'Challenge done! That was valuable market experience.',
  'Finished! Take a moment to reflect on your strategy.',
  'Scenario complete! Would you approach it differently next time?',
  'The market simulation has ended! What did you learn?',
];

const MARKET_CRASH_MESSAGES = [
  'MARKET CRASH! Stay calm. Don\'t panic sell!',
  'Markets tumbling! This is when discipline matters most.',
  'Major downturn! Warren Buffett says be greedy when others are fearful.',
  'Market meltdown! Review your risk exposure immediately.',
  'Crash alert! Check your stop-losses are in place.',
  'Severe decline! This is a test of your resolve.',
  'Markets in freefall! Cash is a position too.',
  'Panic in the markets! Don\'t let emotion drive decisions.',
  'Market shock! These events create opportunities for the prepared.',
  'Volatility spike! Stay level-headed.',
  'Major correction! Time to reassess, not abandon ship.',
  'Red everywhere! Deep breaths. You\'re prepared for this.',
  'Market stress event! Your risk management is being tested.',
  'Turbulence! Keep your seatbelt on and eyes forward.',
  'Sharp decline! History shows markets recover. Be patient.',
  'Market turmoil! The tortoise beats the hare in times like these.',
];

const STREAK_MESSAGES = [
  'Winning streak! Your consistency is paying off!',
  'On a roll! Keep that momentum going!',
  'Streak milestone! You\'re in the zone!',
  'Multiple wins in a row! That\'s not luck, that\'s skill.',
  'Hot streak! Stay disciplined even when winning.',
  'Streak achieved! Your analysis is on fire!',
  'Consecutive wins! Don\'t let overconfidence creep in.',
  'You\'re streaking! (In the good, financial way.)',
  'Winning run! This is what conviction looks like.',
  'Streak bonus! Your edge is showing!',
  'Multi-win streak! Remember: every streak ends sometime.',
  'Impressive run! The market is agreeing with your thesis.',
  'On fire! Just remember to keep your risk management tight.',
  'Winning ways! Log what\'s working — this is your playbook.',
  'Streak extended! You\'re reading the market well.',
  'Victory lap! But stay humble and keep researching.',
];

const FIRST_VISIT_MESSAGES = [
  'Welcome to Kind-Vest! I\'m Vestor, your investing owl companion!',
  'Hello, new investor! I\'m here to guide you on your journey!',
  'Welcome aboard! I\'m Vestor, and I\'ll help you learn the ropes!',
  'First time here? Exciting! I\'m Vestor, your market guide!',
  'A new investor appears! Welcome! Let\'s learn together!',
  'Hoo-hoo! Welcome to Kind-Vest! Ready to start investing?',
  'Greetings! I\'m your mascot Vestor. Let me show you around!',
  'Welcome! The stock market can be wild, but I\'ll be your guide!',
];

const WELCOME_BACK_MESSAGES = [
  'Welcome back! The markets have been waiting for you!',
  'You\'re back! Let\'s check on your portfolio.',
  'Good to see you again! Ready for more market action?',
  'Welcome back, investor! New opportunities await!',
  'Hoo! Missed you! Let\'s get back to business.',
  'You returned! Your portfolio has been patiently waiting.',
  'Back in action! Let\'s see what the market has in store.',
  'The market never sleeps, and neither does your ambition!',
  'Welcome back! Consistency is the key to investment success.',
  'Glad to see you! Let\'s make some smart moves today.',
  'You\'re back! Time to check those positions.',
  'Return of the investor! Ready to analyze some charts?',
];

const IDLE_MESSAGES = [
  'Still here? How about exploring a new scenario?',
  'Market\'s moving! Don\'t miss out on the action.',
  'Psst... there might be some interesting trades to analyze.',
  'Idle thoughts: have you reviewed your portfolio today?',
  'Taking a break? That\'s okay — rest is part of the strategy!',
  'While you\'re thinking, maybe check the market heatmap?',
  'Fun fact: the first stock exchange was in Amsterdam, 1602!',
  'Did you know? Index funds outperform most active managers.',
  'Tip: diversification reduces risk without sacrificing returns.',
  'Idle moment: consider setting up some limit orders.',
  'The market moves fast — but so can you! Ready?',
  'Pro tip: review your trade history for patterns.',
  'Fun fact: compound interest was called the 8th wonder of the world.',
  'While you\'re here... the research tab has great data!',
  'Thinking cap on? The best trades come from careful analysis.',
  'Market wisdom: be fearful when others are greedy.',
  'Did you know? The longest bull market lasted 11 years!',
  'Quick thought: have you set any price alerts?',
  'The market is patient. Are you?',
  'Time to think is time well spent in investing!',
];

function pickRandom(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

const TRIGGER_MAP: Record<VestorTrigger, { emotion: VestorEmotion; pool: string[] }> = {
  trade_executed:      { emotion: 'happy',       pool: TRADE_MESSAGES },
  profit_milestone:    { emotion: 'celebrating', pool: PROFIT_MESSAGES },
  loss_threshold:      { emotion: 'concerned',   pool: LOSS_MESSAGES },
  achievement_unlocked:{ emotion: 'excited',     pool: ACHIEVEMENT_MESSAGES },
  level_up:            { emotion: 'celebrating', pool: LEVEL_UP_MESSAGES },
  scenario_start:      { emotion: 'determined',  pool: SCENARIO_START_MESSAGES },
  scenario_end:        { emotion: 'proud',       pool: SCENARIO_END_MESSAGES },
  market_crash:        { emotion: 'shocked',     pool: MARKET_CRASH_MESSAGES },
  streak_milestone:    { emotion: 'cheering',    pool: STREAK_MESSAGES },
  first_visit:         { emotion: 'excited',     pool: FIRST_VISIT_MESSAGES },
  welcome_back:        { emotion: 'happy',       pool: WELCOME_BACK_MESSAGES },
  idle_long:           { emotion: 'thinking',    pool: IDLE_MESSAGES },
};

export function getVestorReaction(trigger: VestorTrigger): VestorReaction {
  const entry = TRIGGER_MAP[trigger];
  return {
    emotion: entry.emotion,
    message: pickRandom(entry.pool),
  };
}
