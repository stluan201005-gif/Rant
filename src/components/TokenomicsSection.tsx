import { useState, useRef, useEffect } from 'react';
import { Copy, Check, FileCode2 } from 'lucide-react';
import { TOKENOMICS_SPECS, CONTRACT_ADDRESS, HAS_CONTRACT } from '../constants';

const RAW_SPEC_JSON = JSON.stringify(
  {
    ticker: '$RANT',
    contract: HAS_CONTRACT ? CONTRACT_ADDRESS : 'PENDING_DEPLOYMENT',
    network: 'Solana (SPL)',
    launch: '100% Fair Launch (Pump.fun)',
    buy_sell_tax: '0% / 0%',
    vc_allocation: '0% (Locked out)',
    roadmap: '404 Not Found',
    alignment_module: false,
    judging_your_entries: true,
  },
  null,
  2
);

export function TokenomicsSection() {
  const [copiedJson, setCopiedJson] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(RAW_SPEC_JSON);
      setCopiedJson(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setCopiedJson(false);
    }
  };

  return (
    <section id="tokenomics" className="border-b border-[#1E293B] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#14F195]">
              TOKENOMICS // SYSTEM PARAMETERS
            </p>
            <h2 className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#EDF2F7] sm:text-3xl">
              spec_sheet.json
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#8B9BB4]">
            No vesting cliffs, no advisor unlocks, no treasury multisig drama. Just raw
            Pump.fun SPL parameters.
          </p>
        </div>

        {/* Brutalist Grid + JSON Inspector Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Brutalist Spec Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {TOKENOMICS_SPECS.map((spec, idx) => (
              <div
                key={spec.jsonKey}
                className={`flex flex-col justify-between border border-[#1E293B] bg-[#0E1520] p-5 ${
                  idx === TOKENOMICS_SPECS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#8B9BB4]">
                    {spec.key}
                  </span>
                  <span className="font-mono text-[11px] text-[#8B9BB4]/70">
                    &quot;{spec.jsonKey}&quot;
                  </span>
                </div>
                <div
                  className={`mt-3 font-mono text-lg font-bold tracking-tight tabular-nums sm:text-xl ${
                    spec.highlight ? 'text-[#D97757]' : 'text-[#EDF2F7]'
                  }`}
                >
                  {spec.value}
                </div>
                <p className="mt-2 text-xs text-[#8B9BB4]">{spec.note}</p>
              </div>
            ))}
          </div>

          {/* Raw JSON Terminal Card */}
          <div className="flex flex-col border border-[#1E293B] bg-[#0E1520] lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#070B11] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#EDF2F7]">
                <FileCode2 className="h-4 w-4 text-[#D97757]" aria-hidden="true" />
                <span>spec_sheet.json</span>
              </div>
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex min-h-[32px] items-center gap-1.5 border border-[#1E293B] bg-[#0E1520] px-2.5 py-1 font-mono text-[11px] text-[#8B9BB4] hover:border-[#14F195] hover:text-[#EDF2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
              >
                {copiedJson ? (
                  <>
                    <Check className="h-3 w-3 text-[#14F195]" aria-hidden="true" />
                    <span className="text-[#14F195]">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>COPY JSON</span>
                  </>
                )}
              </button>
            </div>
            <pre className="terminal-scroll flex-1 overflow-x-auto bg-[#070B11] p-4 font-mono text-xs leading-relaxed text-[#EDF2F7] sm:p-5">
              <code>{RAW_SPEC_JSON}</code>
            </pre>
            <div className="border-t border-[#1E293B] px-4 py-2.5 font-mono text-[11px] text-[#8B9BB4]">
              SHA-256: <span className="text-[#14F195]">TRUST_ME_BRO_ITS_ON_CHAIN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
