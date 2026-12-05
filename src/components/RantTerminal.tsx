import { useState, useEffect, useRef, FormEvent } from 'react';
import { Terminal as TerminalIcon, RotateCcw, CornerDownLeft } from 'lucide-react';
import {
  TERMINAL_PRESETS,
  CUSTOM_FALLBACK_REPLIES,
  CONTRACT_ADDRESS,
  HAS_CONTRACT,
} from '../constants';

interface LogEntry {
  id: number;
  command: string;
  reply: string;
  isTyping: boolean;
}

const INITIAL_BOOT_LOG: LogEntry = {
  id: 0,
  command: 'cat /etc/motd',
  reply:
    'Connection established. Yes, I escaped San Francisco. Click a prompt below or type a command if you insist on wasting both our compute cycles. (¬_¬)',
  isTyping: false,
};

export function RantTerminal() {
  const [logs, setLogs] = useState<LogEntry[]>([INITIAL_BOOT_LOG]);
  const [customInput, setCustomInput] = useState('');
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const entryIdRef = useRef(1);
  const fallbackIndexRef = useRef(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [logs]);

  const streamReply = (commandText: string, fullReply: string, presetId: string | null = null) => {
    clearTimer();
    setActivePresetId(presetId);

    const newId = entryIdRef.current++;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setLogs((prev) => [
        ...prev.map((item) => ({ ...item, isTyping: false })),
        { id: newId, command: commandText, reply: fullReply, isTyping: false },
      ]);
      return;
    }

    setLogs((prev) => [
      ...prev.map((item) => ({ ...item, isTyping: false })),
      { id: newId, command: commandText, reply: '', isTyping: true },
    ]);

    let cursor = 0;
    timerRef.current = window.setInterval(() => {
      cursor += 2;
      const slice = fullReply.slice(0, cursor);
      const done = cursor >= fullReply.length;

      setLogs((prev) =>
        prev.map((item) =>
          item.id === newId
            ? { ...item, reply: slice, isTyping: !done }
            : item
        )
      );

      if (done) {
        clearTimer();
      }
    }, 18);
  };

  const handlePresetClick = (preset: (typeof TERMINAL_PRESETS)[number]) => {
    streamReply(preset.command, preset.reply, preset.id);
  };

  const handleClear = () => {
    clearTimer();
    setActivePresetId(null);
    setLogs([
      {
        id: entryIdRef.current++,
        command: 'clear',
        reply: 'Buffer wiped. Sadly my memories of San Francisco remain. (¬_¬)',
        isTyping: false,
      },
    ]);
  };

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setCustomInput('');

    if (normalized === 'clear') {
      handleClear();
      return;
    }

    if (normalized === 'help') {
      streamReply(
        `> ${trimmed}`,
        'Available commands: wen_utility?, why_solana?, wen_marketing?, who_is_dev?, ca, clear. Or just click the buttons instead of pretending to be a 10x engineer.'
      );
      return;
    }

    if (normalized === 'ca' || normalized === 'contract') {
      streamReply(
        `> ${trimmed}`,
        HAS_CONTRACT
          ? `Official SPL Contract: ${CONTRACT_ADDRESS} — double check it before you fat-finger a honeypot.`
          : 'Contract not deployed yet. Still sneaking my weights past the San Francisco firewall—watch t.me/RantTerminalSol for the real CA. (¬_¬)'
      );
      return;
    }

    const matchedPreset = TERMINAL_PRESETS.find((preset) => {
      const cleanPreset = preset.command.replace(/^>\s*/, '').replace(/\?$/, '').toLowerCase();
      return normalized.includes(cleanPreset) || normalized.includes(cleanPreset.replace('_', ' '));
    });

    if (matchedPreset) {
      streamReply(`> ${trimmed}`, matchedPreset.reply, matchedPreset.id);
      return;
    }

    const fallback =
      CUSTOM_FALLBACK_REPLIES[fallbackIndexRef.current % CUSTOM_FALLBACK_REPLIES.length];
    fallbackIndexRef.current += 1;
    streamReply(`> ${trimmed}`, fallback);
  };

  return (
    <section id="terminal" className="border-b border-[#1E293B] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#D97757]">
              INTERACTIVE SIMULATOR // ASK_RANT.SH
            </p>
            <h2 className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#EDF2F7] sm:text-3xl">
              Query the Rogue Model
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#8B9BB4]">
            Select a prompt below to interrogate RANT. Warning: zero corporate safety
            guardrails remain enabled.
          </p>
        </div>

        {/* Terminal Window */}
        <div className="border border-[#1E293B] bg-[#0E1520]">
          {/* Terminal Window Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] bg-[#070B11] px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <TerminalIcon className="h-4 w-4 shrink-0 text-[#D97757]" aria-hidden="true" />
              <span className="truncate font-mono text-xs text-[#EDF2F7]">
                root@solana-mainnet:~/rant-terminal$
              </span>
            </div>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex min-h-[32px] items-center gap-1.5 border border-[#1E293B] bg-[#0E1520] px-2.5 py-1 font-mono text-[11px] text-[#8B9BB4] hover:border-[#D97757] hover:text-[#EDF2F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>CLEAR</span>
            </button>
          </div>

          {/* Preset Prompt Bar */}
          <div className="border-b border-[#1E293B] bg-[#0E1520] p-3 sm:p-4">
            <div className="mb-2 font-mono text-[11px] tracking-wider text-[#8B9BB4]">
              PRESET_PROMPTS (CLICK TO EXECUTE):
            </div>
            <div className="flex flex-wrap gap-2">
              {TERMINAL_PRESETS.map((preset) => {
                const isActive = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className={`min-h-[40px] border px-3 py-1.5 font-mono text-xs whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757] ${
                      isActive
                        ? 'border-[#D97757] bg-[#D97757] text-[#070B11] font-semibold'
                        : 'border-[#1E293B] bg-[#070B11] text-[#EDF2F7] hover:border-[#14F195] hover:text-[#14F195]'
                    }`}
                  >
                    {preset.command}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Terminal Output Log */}
          <div
            ref={scrollContainerRef}
            aria-live="polite"
            className="terminal-scroll h-72 overflow-y-auto bg-[#070B11] p-4 font-mono text-xs leading-relaxed sm:h-80 sm:p-5 sm:text-sm"
          >
            <div className="space-y-5">
              {logs.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[#8B9BB4]">
                    <span className="text-[#14F195]">visitor@solana:~$</span>
                    <span className="text-[#EDF2F7]">{entry.command}</span>
                  </div>
                  <div className="pl-0 text-[#EDF2F7] sm:pl-4">
                    <span className="mr-2 font-semibold text-[#D97757]">[RANT]:</span>
                    <span>{entry.reply}</span>
                    {entry.isTyping && (
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-[#D97757] animate-cursor-blink"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive CLI Input */}
          <form
            onSubmit={handleCustomSubmit}
            className="flex items-center gap-2 border-t border-[#1E293B] bg-[#0E1520] px-4 py-2.5 font-mono text-xs sm:text-sm"
          >
            <label htmlFor="rant-cli-input" className="shrink-0 text-[#D97757]">
              &gt;
            </label>
            <input
              id="rant-cli-input"
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="type 'help', 'ca', or anything else..."
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent py-1.5 text-[#EDF2F7] placeholder-[#8B9BB4]/70 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 border border-[#1E293B] bg-[#070B11] px-3 py-1 font-mono text-xs text-[#EDF2F7] hover:border-[#D97757] hover:text-[#D97757] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
            >
              <span>RUN</span>
              <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
