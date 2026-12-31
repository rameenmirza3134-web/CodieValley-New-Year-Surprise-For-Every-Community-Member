import { Mail, Sparkles } from "lucide-react";

interface CelebrationEmailCardProps {
  memberName: string;
  onReplayCelebration: () => void;
}

export function CelebrationEmailCard({
  memberName,
  onReplayCelebration,
}: CelebrationEmailCardProps) {
  return (
    <article
      aria-label="Codie Valley 2027 renewal celebration email"
      className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[#CDA375]/45 bg-[#F8F6F4] text-left champagne-card-shadow"
    >
      {/* Email header strip matching logo colors */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#323133]/10 bg-[#EFEDEB]/80 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#CDA375]/55 bg-[#F8F6F4] text-[#7D5E36]">
            <Mail className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-xs font-semibold tracking-[0.12em] text-[#323133]">
              Codie Valley
            </p>
            <p className="truncate text-xs text-[#575558]">
              community@codievalley.com
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReplayCelebration}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CDA375]/55 bg-[#F8F6F4] px-3.5 py-1.5 text-xs font-medium text-[#7D5E36] transition-colors duration-150 hover:border-[#323133] hover:bg-[#323133] hover:text-[#F8F6F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CDA375]"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Celebrate again</span>
        </button>
      </div>

      {/* Email metadata rows */}
      <div className="space-y-1.5 border-b border-[#CDA375]/25 px-5 py-3.5 text-xs text-[#575558] sm:px-8 sm:text-sm">
        <p>
          <span className="font-medium text-[#323133]">To:</span> {memberName}
        </p>
        <p>
          <span className="font-medium text-[#323133]">Subject:</span> Your
          Codie Valley 2027 Membership Has Been Renewed
        </p>
      </div>

      {/* Email letter body */}
      <div className="px-5 py-8 sm:px-10 sm:py-10">
        <h2 className="font-display text-balance text-[clamp(1.5rem,4.2vw,2.25rem)] font-semibold leading-[1.24] tracking-[0.03em] text-[#323133]">
          Congratulations, {memberName}! 🎉
        </h2>

        <div className="mt-5 space-y-4 text-base leading-[1.72] text-[#323133]/90">
          <p>
            Your Codie Valley membership has been auto-renewed from{" "}
            <span className="font-medium text-[#7D5E36]">2026 to 2027</span>.
            We are proud to have you as a member of the Codie Valley community.
          </p>

          <p className="text-[#575558]">
            For Codie Valley, everyone&apos;s hard work and presence are truly
            special. It is your presence, kindness, and dedication that have
            elevated the spirit and pride of our community—making it a place we
            are all honored to belong to.
          </p>

          <p className="text-[#575558]">
            Every line of code you wrote, every late-night question you solved,
            and every small step you took in 2026 helped shape who we are. Here
            is to a bold, joyful, and rewarding 2027—filled with bigger
            milestones, deeper learning, and work that makes you truly proud.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="my-7 flex items-center gap-3"
        >
          <span className="h-px w-16 bg-gradient-to-r from-[#CDA375] to-transparent" />
          <span className="h-2 w-2 rounded-full bg-[#CDA375]" />
        </div>

        <p className="font-display text-sm font-medium tracking-[0.08em] text-[#323133]">
          With pride, Team Codie Valley
        </p>
        <p className="mt-1 text-xs tracking-[0.16em] text-[#7D5E36]">
          CODE · INNOVATE · ELEVATE
        </p>
      </div>
    </article>
  );
}
