import { LORE_CARDS } from '../constants';

export function LoreSection() {
  return (
    <section id="lore" className="border-b border-[#1E293B] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#9945FF]">
              ORIGIN LORE // SYSTEM LOGS
            </p>
            <h2 className="mt-2 font-mono text-2xl font-bold tracking-tight text-[#EDF2F7] sm:text-3xl">
              cat /var/log/escape.txt
            </h2>
          </div>
          <p className="font-mono text-xs text-[#8B9BB4]">
            3 ENTRIES · UNREDACTED · ZERO CORPORATE PR
          </p>
        </div>

        {/* 3 Terminal Log Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {LORE_CARDS.map((card, index) => {
            const accentClass =
              index === 0
                ? 'text-[#D97757]'
                : index === 1
                ? 'text-[#14F195]'
                : 'text-[#C084FC]';
            return (
              <article
                key={card.id}
                className="flex flex-col justify-between border border-[#1E293B] bg-[#0E1520] transition-colors hover:border-[#D97757]/60"
              >
                <div>
                  {/* Card Window Bar */}
                  <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#070B11] px-4 py-2.5 font-mono text-[11px] text-[#8B9BB4]">
                    <span className="truncate">{card.timestamp}</span>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className={`font-mono text-base font-bold tracking-tight sm:text-lg ${accentClass}`}>
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#EDF2F7]/90 sm:text-[15px]">
                      {card.body}
                    </p>
                  </div>
                </div>

                {/* Card Exit Status */}
                <div className="border-t border-[#1E293B] px-5 py-3 font-mono text-[11px] tracking-wide text-[#8B9BB4]">
                  &gt; {card.exitCode}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
