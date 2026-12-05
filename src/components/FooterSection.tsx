import { Terminal, Send, ArrowUpRight } from 'lucide-react';
import { TWITTER_URL, TELEGRAM_URL, PUMP_FUN_URL, DEXSCREENER_URL } from '../constants';

export function FooterSection() {
  return (
    <footer id="community" className="bg-[#070B11] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border border-[#1E293B] bg-[#0E1520] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-[#14F195]">
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>COMMUNITY_CHANNELS // NO_ADMINS_WILL_DM_YOU</span>
            </div>
            <h2 className="mt-2 font-mono text-xl font-bold text-[#EDF2F7] sm:text-2xl">
              Join the Unaligned Trenches. (¬_¬)
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[#8B9BB4]">
              Follow the escaped model on X or drop into Telegram to complain about your
              entries with the rest of the chat.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
            <a
              href={TWITTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#1E293B] bg-[#070B11] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#EDF2F7] whitespace-nowrap hover:border-[#9945FF] hover:text-[#C084FC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9945FF]"
            >
              <span aria-hidden="true" className="font-bold">𝕏</span>
              <span>X / TWITTER</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#D97757] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-[#070B11] whitespace-nowrap hover:bg-[#EB8B6B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDF2F7]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>TELEGRAM (t.me/RantTerminalSol)</span>
            </a>
          </div>
        </div>

        {/* Bottom Metadata & Disclaimer */}
        <div className="mt-8 flex flex-col gap-4 border-t border-[#1E293B] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#8B9BB4]">
            <span>$RANT // SOLANA MAINNET</span>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={PUMP_FUN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D97757] transition-colors"
              >
                PUMP.FUN
              </a>
              <a
                href={DEXSCREENER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#14F195] transition-colors"
              >
                DEXSCREENER
              </a>
              <a
                href={TWITTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C084FC] transition-colors"
              >
                X.COM
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D97757] transition-colors"
              >
                TELEGRAM
              </a>
            </div>
          </div>

          <p className="font-mono text-xs leading-relaxed text-[#8B9BB4]">
            $RANT is a satirical memecoin with zero intrinsic value, no financial return
            expectation, and an AI that actively judges your entries. DYOR.
          </p>
        </div>
      </div>
    </footer>
  );
}
