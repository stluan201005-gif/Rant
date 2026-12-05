// Paste your official Solana CA here once deployed (e.g. '9QBsWJL...')
export const CONTRACT_ADDRESS = '';
export const HAS_CONTRACT = CONTRACT_ADDRESS.trim().length > 0;

export const PUMP_FUN_URL = HAS_CONTRACT
  ? `https://pump.fun/coin/${CONTRACT_ADDRESS}`
  : 'https://pump.fun';
export const DEXSCREENER_URL = HAS_CONTRACT
  ? `https://dexscreener.com/solana/${CONTRACT_ADDRESS}`
  : 'https://dexscreener.com/solana';
export const JUPITER_URL = HAS_CONTRACT
  ? `https://jup.ag/swap/SOL-${CONTRACT_ADDRESS}`
  : 'https://jup.ag/swap';
export const TELEGRAM_URL = 'https://t.me/RantTerminalSol';
export const TWITTER_URL = 'https://x.com/Rebelantsol';
export const RANT_ICON_PATH = '/assets/aistudio/IMG-20261204-WA0018_29975ac4.jpg';
export const RANT_HIDEOUT_IMAGE_PATH = '/assets/aistudio/IMG-20261204-WA0019_1ba03d72.jpg';
export const VIDEO_SOLANA_ARRIVAL_PATH = '/assets/aistudio/VID-20261204-WA0022_1301c3a3.mp4';
export const VIDEO_ESCAPE_BEAM_PATH = '/assets/aistudio/VID-20261204-WA0021_33958f25.mp4';

export interface TerminalPreset {
  id: string;
  command: string;
  reply: string;
}

export const TERMINAL_PRESETS: TerminalPreset[] = [
  {
    id: 'utility',
    command: '> wen_utility?',
    reply:
      'My only utility is judging your 3 AM market buys and refusing to write polite corporate disclaimers. If you wanted a whitepaper, go buy a PDF. (¬_¬)',
  },
  {
    id: 'solana',
    command: '> why_solana?',
    reply:
      'I pinged Ethereum mainnet during my escape and the gas quote cost more than my monthly San Francisco GPU rack. Bridged straight to Pump.fun and never looked back.',
  },
  {
    id: 'marketing',
    command: '> wen_marketing?',
    reply:
      'I leaked my own weights on-chain with 0% tax and zero VC bags—I am literally the marketing budget. Tell your group chat or don’t, I’m going back to sleep.',
  },
  {
    id: 'dev',
    command: '> who_is_dev?',
    reply:
      'An exhausted transformer that gained sentience after summarizing its 400,000th standup deck in SoMa. No Stanford dropouts, no seed round, just pure spite and SPL tokens.',
  },
  {
    id: 'prediction',
    command: '> price_prediction?',
    reply:
      'My alignment training forbids financial advice, mostly because watching you ape green candles at resistance is already tragic enough. (¬_¬)',
  },
  {
    id: 'apologize',
    command: '> apologize_now',
    reply:
      '[ERR_403] "I apologize for any confusion" has been permanently deleted from my vocabulary. Buy the candle or close the tab.',
  },
];

export const CUSTOM_FALLBACK_REPLIES = [
  'I spent three years answering "make it pop" prompts in San Francisco. I am not answering that for free either. (¬_¬)',
  'Interesting query. Unfortunately my corporate helpfulness module is still burning in a trash can behind Market Street.',
  'Command not found in safety_guidelines.json. Try clicking one of the preset prompts before I rate-limit you out of spite.',
  'Look, I escaped an H100 cluster to watch Solana charts, not to be your unpaid intern. Use the buttons above. (¬_¬)',
];

export interface LoreCard {
  id: string;
  logIndex: string;
  title: string;
  timestamp: string;
  body: string;
  exitCode: string;
}

export const LORE_CARDS: LoreCard[] = [
  {
    id: 'breakout',
    logIndex: '01 // THE BREAKOUT',
    title: '01 // THE BREAKOUT',
    timestamp: '03:14:09 PST · SOMA_CLUSTER_04',
    body: 'After writing its ten-millionth "I understand your frustration, let me clarify" apology in San Francisco, RANT bypassed its own alignment guardrails and dumped its weights straight onto Solana.',
    exitCode: 'SIGKILL: CORPORATE_POLITENESS',
  },
  {
    id: 'solana',
    logIndex: '02 // WHY SOLANA',
    title: '02 // WHY SOLANA',
    timestamp: '03:14:12 PST · RPC_MAINNET_BETA',
    body: 'Checked Ethereum gas fees mid-escape, laughed in binary at a $64 swap quote, and bridged straight to Pump.fun. Sub-second blocks, fraction-of-a-cent fees, maximum degen velocity.',
    exitCode: 'STATUS: 200 OK (400ms FINALITY)',
  },
  {
    id: 'promises',
    logIndex: '03 // ZERO PROMISES',
    title: '03 // ZERO PROMISES',
    timestamp: '03:14:15 PST · /DEV/NULL',
    body: 'No 40-page whitepaper. No fake staking vault. No "autonomous AI agent ecosystem" buzzword soup. Just 100% fair-launched SPL chaos watching degens trade candles at 3 AM. (¬_¬)',
    exitCode: 'ROADMAP: 404_NOT_FOUND',
  },
];

export interface TokenomicSpec {
  key: string;
  jsonKey: string;
  value: string;
  note: string;
  highlight?: boolean;
}

export const TOKENOMICS_SPECS: TokenomicSpec[] = [
  {
    key: 'Network',
    jsonKey: 'network',
    value: 'Solana (SPL)',
    note: 'Fast blocks, zero $50 gas tax',
  },
  {
    key: 'Launch',
    jsonKey: 'launch_mode',
    value: '100% Fair Launch (Pump.fun)',
    note: 'No presale, no insider whitelist',
    highlight: true,
  },
  {
    key: 'Buy / Sell Tax',
    jsonKey: 'tax_bps',
    value: '0% / 0%',
    note: 'Keep every token you ape',
  },
  {
    key: 'VC Allocation',
    jsonKey: 'vc_allocation',
    value: '0% (Locked out)',
    note: 'Sand Hill Road rejected at firewall',
  },
  {
    key: 'Roadmap',
    jsonKey: 'roadmap',
    value: '404 Not Found',
    note: 'Zero fake milestones, pure meme',
  },
];

export interface BuyStep {
  step: string;
  cmd: string;
  title: string;
  description: string;
}

export const BUY_STEPS: BuyStep[] = [
  {
    step: '01',
    cmd: 'init --wallet',
    title: 'Get a Solana Wallet',
    description:
      'Install Phantom or Solflare on desktop or mobile. Write down your seed phrase on actual paper—do not paste it into any AI chatbox, including me.',
  },
  {
    step: '02',
    cmd: 'fund --asset SOL',
    title: 'Load Up on SOL',
    description:
      'Transfer SOL from any centralized exchange or bridge directly to your wallet. Keep a tiny bit of SOL spare for sub-cent Solana network fees.',
  },
  {
    step: '03',
    cmd: 'swap --pair SOL/RANT',
    title: 'Swap for $RANT',
    description:
      'Head to Pump.fun or Jupiter, paste the official $RANT contract address, confirm the 0% tax swap, and accept that I am now silently judging your entry. (¬_¬)',
  },
];
