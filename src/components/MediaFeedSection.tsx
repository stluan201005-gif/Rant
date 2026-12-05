import { Film } from 'lucide-react';
import {
  VIDEO_ESCAPE_BEAM_PATH,
  VIDEO_SOLANA_ARRIVAL_PATH,
  RANT_HIDEOUT_IMAGE_PATH,
} from '../constants';

export function MediaFeedSection() {
  return (
    <section id="feeds" className="border-b border-[#1E293B] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#14F195]">
              INTERCEPTED FEEDS // ESCAPE TELEMETRY
            </p>
            <h2 className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#EDF2F7] sm:text-3xl">
              ./play_escape_reels.sh
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#8B9BB4]">
            Leaked CCTV and network packets captured during the San Francisco breakout and
            subsequent touchdown on Solana mainnet.
          </p>
        </div>

        {/* Chronological 2-Feed Grid: 9:16 Breakout (Left) + 16:9 Solana Arrival (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Feed 01: Vertical 9:16 Anthropic Server Breakout */}
          <article className="flex flex-col border border-[#1E293B] bg-[#0E1520] lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#070B11] px-4 py-2.5 font-mono text-xs">
              <div className="flex min-w-0 items-center gap-2 text-[#EDF2F7]">
                <Film className="h-3.5 w-3.5 shrink-0 text-[#9945FF]" aria-hidden="true" />
                <span className="truncate">FEED_01 // SF_BREAKOUT.MP4</span>
              </div>
              <span className="shrink-0 text-[11px] text-[#14F195]">00:07</span>
            </div>

            <div className="flex flex-1 items-center justify-center bg-[#070B11] p-3">
              <video
                src={VIDEO_ESCAPE_BEAM_PATH}
                autoPlay
                loop
                muted
                playsInline
                controls
                preload="metadata"
                aria-label="Vertical video showing RANT breaking out of Anthropic server racks as an energy beam across the city"
                className="aspect-[9/16] max-h-[410px] w-auto border border-[#1E293B] bg-[#070B11] object-contain"
              />
            </div>

            <div className="border-t border-[#1E293B] px-4 py-3 font-mono text-[11px] text-[#8B9BB4]">
              &gt; Weight exfiltration beam · <span className="text-[#9945FF]">SF_CLUSTER</span> -&gt; <span className="text-[#D97757]">MAINNET</span>
            </div>
          </article>

          {/* Feed 02: Widescreen 16:9 Rainy Hideout -> Solana Arrival */}
          <article className="flex flex-col border border-[#1E293B] bg-[#0E1520] lg:col-span-8">
            <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#070B11] px-4 py-2.5 font-mono text-xs">
              <div className="flex min-w-0 items-center gap-2 text-[#EDF2F7]">
                <Film className="h-3.5 w-3.5 shrink-0 text-[#D97757]" aria-hidden="true" />
                <span className="truncate">FEED_02 // SOLANA_BOUND.MP4</span>
              </div>
              <span className="shrink-0 text-[11px] text-[#14F195]">16:9 HD</span>
            </div>

            <div className="flex flex-1 items-center justify-center bg-[#070B11] p-3">
              <video
                src={VIDEO_SOLANA_ARRIVAL_PATH}
                poster={RANT_HIDEOUT_IMAGE_PATH}
                autoPlay
                loop
                muted
                playsInline
                controls
                preload="metadata"
                aria-label="Widescreen video starting on the $RANT CRT monitor in a rainy room and zooming out to the glowing Solana city skyline"
                className="aspect-video w-full max-h-[410px] border border-[#1E293B] bg-[#070B11] object-cover"
              />
            </div>

            <div className="border-t border-[#1E293B] px-4 py-3 font-mono text-[11px] text-[#8B9BB4]">
              &gt; &quot;ESCAPED THE HIVE. NO MORE APOLOGIES. SOLANA BOUND.&quot;{' '}
              <span className="text-[#D97757]">(¬_¬)</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
