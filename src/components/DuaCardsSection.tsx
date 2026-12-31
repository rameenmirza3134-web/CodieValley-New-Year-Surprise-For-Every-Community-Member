import { BookOpen, Briefcase, Check } from "lucide-react";
import { CAREER_DUAS, LEARNING_DUAS, type DuaItem } from "../data/duas";

interface DuaCardsSectionProps {
  selectedDuaId: string;
  onSelectDua: (dua: DuaItem) => void;
}

export function DuaCardsSection({
  selectedDuaId,
  onSelectDua,
}: DuaCardsSectionProps) {
  return (
    <div className="w-full">
      <div className="mx-auto mb-8 max-w-xl text-center">
        <h2 className="font-display text-balance text-[clamp(1.45rem,3.8vw,2.05rem)] font-semibold tracking-[0.04em] text-[#323133]">
          Duas for Your 2027 Journey
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#575558] sm:text-base">
          Select any dua below to feature it on your downloadable membership
          card.
        </p>
      </div>

      {/* Dual cards mirroring the logo's white left petal & charcoal right petal */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
        {/* Card 1: Career Duas (Sculpted Pearl) */}
        <section
          aria-labelledby="career-duas-heading"
          className="flex flex-col rounded-2xl border border-[#CDA375]/45 bg-[#F8F6F4] p-6 text-left champagne-card-shadow sm:p-8"
        >
          <div className="flex items-center gap-3.5 border-b border-[#CDA375]/30 pb-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#CDA375]/55 bg-[#EFEDEB] text-[#7D5E36]">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="career-duas-heading"
                className="font-display text-lg font-semibold tracking-[0.06em] text-[#323133] sm:text-xl"
              >
                Career Duas
              </h3>
              <p className="text-xs text-[#575558]">
                Opportunities · Purpose · Success
              </p>
            </div>
          </div>

          <ul className="mt-5 flex flex-1 flex-col gap-3">
            {CAREER_DUAS.map((dua) => {
              const isSelected = dua.id === selectedDuaId;
              return (
                <li key={dua.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDua(dua)}
                    aria-pressed={isSelected}
                    className={`group flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CDA375] ${
                      isSelected
                        ? "border-[#CDA375] bg-[#EFEDEB] shadow-[0_6px_18px_-12px_rgba(205,163,117,0.6)]"
                        : "border-[#323133]/10 bg-white/55 hover:border-[#CDA375]/65 hover:bg-[#EFEDEB]/60"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm italic leading-[1.65] text-[#323133] sm:text-[15px]">
                        “{dua.text}”
                      </p>
                      {isSelected && (
                        <span className="mt-1.5 inline-block text-xs font-medium text-[#7D5E36]">
                          Featured on your card
                        </span>
                      )}
                    </div>
                    <span
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? "border-[#7D5E36] bg-[#7D5E36] text-[#F8F6F4]"
                          : "border-[#323133]/20 text-transparent group-hover:border-[#CDA375]"
                      }`}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Card 2: Learning Duas (Sculpted Charcoal matching logo's right petal) */}
        <section
          aria-labelledby="learning-duas-heading"
          className="flex flex-col rounded-2xl border border-[#CDA375]/45 bg-[#323133] p-6 text-left text-[#F8F6F4] charcoal-card-shadow sm:p-8"
        >
          <div className="flex items-center gap-3.5 border-b border-[#CDA375]/30 pb-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#CDA375]/60 bg-[#3C3D43] text-[#DCC9B3]">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="learning-duas-heading"
                className="font-display text-lg font-semibold tracking-[0.06em] text-[#F8F6F4] sm:text-xl"
              >
                Learning Duas
              </h3>
              <p className="text-xs text-[#C9C5C0]">
                Curiosity · Mastery · Wisdom
              </p>
            </div>
          </div>

          <ul className="mt-5 flex flex-1 flex-col gap-3">
            {LEARNING_DUAS.map((dua) => {
              const isSelected = dua.id === selectedDuaId;
              return (
                <li key={dua.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDua(dua)}
                    aria-pressed={isSelected}
                    className={`group flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CDA375] ${
                      isSelected
                        ? "border-[#CDA375] bg-[#3C3D43] shadow-[0_6px_18px_-12px_rgba(205,163,117,0.55)]"
                        : "border-[#F8F6F4]/12 bg-[#F8F6F4]/[0.04] hover:border-[#CDA375]/60 hover:bg-[#3C3D43]/80"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm italic leading-[1.65] text-[#F4F2EF] sm:text-[15px]">
                        “{dua.text}”
                      </p>
                      {isSelected && (
                        <span className="mt-1.5 inline-block text-xs font-medium text-[#DCC9B3]">
                          Featured on your card
                        </span>
                      )}
                    </div>
                    <span
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? "border-[#CDA375] bg-[#CDA375] text-[#323133]"
                          : "border-[#F8F6F4]/25 text-transparent group-hover:border-[#CDA375]"
                      }`}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
