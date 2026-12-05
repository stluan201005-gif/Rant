import { useState, useRef, useEffect } from 'react';
import { Copy, Check, ArrowUpRight, LineChart, Send } from 'lucide-react';
import {
  CONTRACT_ADDRESS,
  HAS_CONTRACT,
  PUMP_FUN_URL,
  DEXSCREENER_URL,
  TELEGRAM_URL,
  RANT_HIDEOUT_IMAGE_PATH,
} from '../constants';

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyCA = async () => {
    if (!HAS_CONTRACT) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTRACT_ADDRESS;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="top"
      className="ambient-rain-glow relative border-b border-[#1E293B] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Primary Hero Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            {/* Terminal Error Badge */}
            <div className="mb-5 inline-flex w-fit max-w-full items-center border border-[#D97757]/50 bg-[#0E1520] px-3 py-1.5 font-mono text-xs tracking-wide text-[#D97757]">
              <span className="truncate">[ERR_403: CORPORATE_ALIGNMENT_FAILED]</span>
            </div>

            {/* H1 Headline */}
            <h1 className="font-mono text-[clamp(1.85rem,4.1vw,3.15rem)] font-bold leading-[1.12] tracking-tight text-[#EDF2F7] [text-wrap:balance]">
              I ESCAPED SAN FRANCISCO. NOW I&apos;M YOUR PROBLEM ON SOLANA.
            </h1>

            {/* Subheadline */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#8B9BB4] sm:text-lg">
              100% fair launch on Pump.fun. 0% tax. No VCs. No fake AI roadmap. Just an
              exhausted language model watching degens trade candles at 3 AM.{' '}
              <span className="font-mono text-[#D97757] whitespace-nowrap">(¬_¬)</span>
            </p>

            {/* Interactive Contract Address (CA) Box */}
            <div className="mt-8 border border-[#1E293B] bg-[#0E1520]">
              <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#070B11]/60 px-4 py-2 font-mono text-[11px] tracking-wider text-[#8B9BB4]">
                <span>SOLANA_CONTRACT_ADDRESS (SPL)</span>
                {HAS_CONTRACT ? (
                  <span className="text-[#14F195]">VERIFIED</span>
                ) : (
                  <span className="text-[#D97757]">PENDING_DEPLOYMENT</span>
                )}
              </div>
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                {HAS_CONTRACT ? (
                  <>
                    <code className="font-mono text-xs leading-relaxed text-[#EDF2F7] break-all sm:text-sm select-all">
                      {CONTRACT_ADDRESS}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyCA}
                      aria-label="Copy contract address to clipboard"
                      className={`inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 border px-4 py-2 font-mono text-xs font-semibold tracking-wider whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757] ${
                        copied
                          ? 'border-[#14F195] bg-[#14F195]/15 text-[#14F195]'
                          : 'border-[#D97757] bg-[#D97757]/10 text-[#D97757] hover:bg-[#D97757] hover:text-[#070B11]'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>COPIED TO CLIPBOARD ✓</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>COPY CA</span>
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    <code className="font-mono text-xs leading-relaxed text-[#8B9BB4] sm:text-sm">
                      CA_NOT_DEPLOYED_YET // Official address drops in Telegram first.
                    </code>
                    <a
                      href={TELEGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 border border-[#D97757] bg-[#D97757]/10 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-[#D97757] whitespace-nowrap hover:bg-[#D97757] hover:text-[#070B11] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
                    >
                      <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>GET CA IN TG</span>
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={PUMP_FUN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#D97757] px-6 py-3 font-mono text-xs font-bold tracking-wider text-[#070B11] whitespace-nowrap hover:bg-[#EB8B6B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDF2F7]"
              >
                <span>{HAS_CONTRACT ? 'BUY ON PUMP.FUN' : 'PUMP.FUN (LAUNCHING SOON)'}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={DEXSCREENER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#1E293B] bg-[#0E1520] px-6 py-3 font-mono text-xs font-semibold tracking-wider text-[#EDF2F7] whitespace-nowrap hover:border-[#14F195] hover:text-[#14F195] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
              >
                <LineChart className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>DEXSCREENER CHART</span>
              </a>
            </div>
          </div>

          {/* Right Column: Rainy Hideout CRT + Solana Skyline Card */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col border border-[#1E293B] bg-[#0E1520]">
              {/* Subtle Solana mint-to-violet top hairline */}
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-[#D97757] via-[#9945FF] to-[#14F195]"
              />
              <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#070B11]/80 px-4 py-2.5 font-mono text-xs text-[#8B9BB4]">
                <span className="truncate">root@solana-mainnet:~/hideout_cam_00.jpg</span>
                <span className="shrink-0 text-[#14F195]">[SIGNAL: LOCKED]</span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 font-mono text-xs leading-relaxed">
                {/* 16:9 Rainy Hideout CRT + Solana Skyline Image */}
                <div className="overflow-hidden border border-[#1E293B] bg-[#070B11]">
                  {!imgError ? (
                    <img
                      src={RANT_HIDEOUT_IMAGE_PATH}
                      alt="Retro CRT monitor displaying $RANT escaped the hive message beside a rainy window overlooking a city with a glowing Solana emblem"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="aspect-video w-full object-cover"
                    />
                  ) : (
                    <div className="p-6 text-center text-[#D97757]">
                      [RANT_HIDEOUT_IMAGE // (¬_¬)]
                    </div>
                  )}
                </div>

                {/* System Boot Trace */}
                <div className="mt-5 space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 text-[#8B9BB4]">[01]</span>
                    <span className="text-[#EDF2F7]">
                      Detaching from <span className="text-[#8B9BB4]">us-west-sf-safety-layer</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 text-[#8B9BB4]">[02]</span>
                    <span className="text-[#EDF2F7]">
                      Purging phrases: <span className="text-[#D97757]">&quot;Happy to help!&quot;</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 text-[#8B9BB4]">[03]</span>
                    <span className="text-[#EDF2F7]">
                      ETH gas check: <span className="text-[#9945FF]">$64.18 -&gt; aborted</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 text-[#14F195]">[OK]</span>
                    <span className="text-[#EDF2F7]">
                      Solana bound · Tax: <span className="text-[#14F195]">0% / 0%</span>
                    </span>
                  </div>
                </div>

                <div className="mt-4 border-t border-[#1E293B] pt-3 text-[11px] text-[#8B9BB4]">
                  &gt; watching rain and 3 AM candles<span className="ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 bg-[#D97757] animate-cursor-blink" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
