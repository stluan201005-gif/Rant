import { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Copy, Check, Send } from 'lucide-react';
import {
  BUY_STEPS,
  CONTRACT_ADDRESS,
  HAS_CONTRACT,
  PUMP_FUN_URL,
  JUPITER_URL,
  TELEGRAM_URL,
} from '../constants';

export function HowToBuySection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (!HAS_CONTRACT) return;
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="how-to-buy" className="border-b border-[#1E293B] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#D97757]">
              EXECUTION GUIDE // THREE STEPS
            </p>
            <h2 className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#EDF2F7] sm:text-3xl">
              ./buy_rant.sh
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#8B9BB4]">
            If you need a tutorial on bridging to Solana in 2026, please double-check the
            contract address twice before pressing swap.
          </p>
        </div>

        {/* 3 Numbered Terminal Steps */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BUY_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between border border-[#1E293B] bg-[#0E1520] p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1E293B] pb-3 font-mono text-xs">
                  <span className="font-bold text-[#D97757]">STEP_{item.step}</span>
                  <span className="text-[#14F195]">$ {item.cmd}</span>
                </div>
                <h3 className="mt-4 font-mono text-base font-bold text-[#EDF2F7] sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8B9BB4]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Execution Action Strip */}
        <div className="mt-6 flex flex-col justify-between gap-4 border border-[#1E293B] bg-[#0E1520] p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="min-w-0">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#8B9BB4]">
              {HAS_CONTRACT
                ? 'READY TO EXECUTE? VERIFY CA FIRST:'
                : 'CONTRACT STATUS: PENDING DEPLOYMENT'}
            </div>
            <div className="mt-1 truncate font-mono text-xs text-[#EDF2F7] sm:text-sm">
              {HAS_CONTRACT
                ? CONTRACT_ADDRESS
                : 'Awaiting launch — official CA will be posted in Telegram first.'}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {HAS_CONTRACT ? (
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex min-h-[42px] items-center gap-2 border px-4 py-2 font-mono text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757] ${
                  copied
                    ? 'border-[#14F195] bg-[#14F195]/15 text-[#14F195]'
                    : 'border-[#1E293B] bg-[#070B11] text-[#EDF2F7] hover:border-[#D97757] hover:text-[#D97757]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>COPIED ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>COPY CA</span>
                  </>
                )}
              </button>
            ) : (
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#1E293B] bg-[#070B11] px-4 py-2 font-mono text-xs font-semibold text-[#EDF2F7] whitespace-nowrap hover:border-[#14F195] hover:text-[#14F195] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>CA IN TELEGRAM</span>
              </a>
            )}
            <a
              href={PUMP_FUN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#D97757] px-4 py-2 font-mono text-xs font-bold text-[#070B11] whitespace-nowrap hover:bg-[#EB8B6B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDF2F7]"
            >
              <span>PUMP.FUN</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={JUPITER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#1E293B] bg-[#070B11] px-4 py-2 font-mono text-xs font-semibold text-[#EDF2F7] whitespace-nowrap hover:border-[#9945FF] hover:text-[#C084FC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9945FF]"
            >
              <span>JUPITER</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
