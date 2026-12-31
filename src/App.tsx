import { FormEvent, useCallback, useRef, useState } from "react";
import { Check, Download } from "lucide-react";
import { pickRandomDuaItem, type DuaItem } from "./data/duas";
import {
  AmbientBalloons,
  CelebrationOverlay,
} from "./components/CelebrationBalloons";
import { RoamingFairies } from "./components/RoamingFairies";
import { CelebrationEmailCard } from "./components/CelebrationEmailCard";
import { DuaCardsSection } from "./components/DuaCardsSection";
import { MembershipCardPreview } from "./components/MembershipCardPreview";
import { downloadCanvasAsPng } from "./utils/drawMembershipCard";

const MAX_NAME_LENGTH = 30;

function GoldDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-[260px] items-center justify-center gap-3"
    >
      <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#CDA375]/90" />
      <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#F8EBD4] via-[#CDA375] to-[#8F6C42] shadow-[0_0_10px_rgba(205,163,117,0.6)]" />
      <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#CDA375]/90" />
    </div>
  );
}

export default function App() {
  const [nameInput, setNameInput] = useState("");
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [selectedDua, setSelectedDua] = useState<DuaItem | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [logoFailed, setLogoFailed] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [celebrationKey, setCelebrationKey] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const emailSectionRef = useRef<HTMLElement | null>(null);
  const cardSectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleCanvasReady = useCallback((canvas: HTMLCanvasElement | null) => {
    canvasRef.current = canvas;
  }, []);

  const triggerCelebration = () => {
    setCelebrationKey((k) => k + 1);
  };

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = nameInput.trim().slice(0, MAX_NAME_LENGTH);

    if (!cleaned) {
      setErrorMessage("Please enter your name to continue.");
      inputRef.current?.focus();
      return;
    }

    setErrorMessage(null);
    setSubmittedName(cleaned);
    setSelectedDua(pickRandomDuaItem());
    setDownloaded(false);
    triggerCelebration();

    window.setTimeout(() => {
      emailSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 90);
  };

  const handleSelectDua = (dua: DuaItem) => {
    setSelectedDua(dua);
    setDownloaded(false);
  };

  const handleScrollToCard = () => {
    cardSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleDownload = async () => {
    if (!canvasRef.current || !submittedName || isDownloading) {
      return;
    }
    setIsDownloading(true);
    try {
      await downloadCanvasAsPng(canvasRef.current, submittedName);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2400);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleChangeName = () => {
    inputRef.current?.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#F6F3F1] via-[#EFEDEB] to-[#E8E6E4] text-[#323133]">
      {/* Subtle ambient champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[560px] champagne-glow-backdrop opacity-80"
      />

      {/* Quiet edge balloons matching exact logo palette */}
      <AmbientBalloons />

      {/* Graceful fairy-tale fairies roaming continuously across the screen */}
      <RoamingFairies />

      {/* Celebratory floating balloons, fireworks & confetti burst */}
      <CelebrationOverlay burstKey={celebrationKey} />

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 sm:px-8 lg:px-12">
        {/* 1. Hero: Seamless logo plaque, Happy New Year 2027, Name input & Continue */}
        <section
          aria-labelledby="hero-heading"
          className="flex min-h-[100svh] w-full flex-col items-center justify-center py-12 text-center sm:py-16"
        >
          <div className="relative mb-7 flex items-center justify-center sm:mb-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-full champagne-glow-backdrop"
            />
            {logoFailed ? (
              <div className="logo-frame-surface relative flex h-32 w-32 items-center justify-center rounded-2xl border border-[#CDA375]/45 font-display text-2xl font-semibold text-[#323133]">
                CV
              </div>
            ) : (
              <div className="logo-frame-surface relative overflow-hidden rounded-2xl border border-[#CDA375]/40 p-3 sm:p-4">
                <img
                  src="/logo.png"
                  alt="Codie Valley logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="block h-44 w-auto max-w-[240px] rounded-xl object-contain sm:h-52 sm:max-w-[290px]"
                />
              </div>
            )}
          </div>

          <h1
            id="hero-heading"
            className="font-display max-w-2xl text-balance text-[clamp(2.05rem,5.8vw,3.5rem)] font-semibold leading-[1.14] tracking-[0.06em] text-[#323133]"
          >
            Happy New Year 2027
          </h1>

          <div className="my-6 w-full sm:my-7">
            <GoldDivider />
          </div>

          <p className="mb-8 max-w-md text-base leading-relaxed text-[#575558] sm:mb-9">
            Enter your name below to celebrate your renewed Codie Valley
            membership, explore duas for 2027, and download your card.
          </p>

          <form
            onSubmit={handleContinue}
            noValidate
            className="w-full max-w-sm space-y-4 sm:max-w-md"
          >
            <div className="text-left">
              <div className="mb-2 flex items-baseline justify-between">
                <label
                  htmlFor="member-name"
                  className="text-sm font-medium text-[#323133]"
                >
                  Your name
                </label>
                <span className="text-xs tabular-nums text-[#575558]">
                  {nameInput.length} / {MAX_NAME_LENGTH}
                </span>
              </div>
              <input
                ref={inputRef}
                id="member-name"
                name="memberName"
                type="text"
                value={nameInput}
                maxLength={MAX_NAME_LENGTH}
                autoComplete="name"
                placeholder="Enter your name"
                onChange={(e) => {
                  setNameInput(e.target.value.slice(0, MAX_NAME_LENGTH));
                  if (errorMessage) {
                    setErrorMessage(null);
                  }
                }}
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={errorMessage ? "name-error" : undefined}
                className="min-h-[50px] w-full rounded-xl border border-[#323133]/20 bg-[#F8F6F4] px-4 py-3 text-base text-[#323133] placeholder:text-[#575558]/60 shadow-sm transition-colors duration-150 focus:border-[#CDA375] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#CDA375]/40"
              />
              {errorMessage && (
                <p
                  id="name-error"
                  role="alert"
                  className="mt-2 text-xs font-medium text-[#8C2D2D]"
                >
                  {errorMessage}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#323133] px-8 py-3 font-display text-sm font-medium tracking-[0.14em] text-[#F8F6F4] shadow-[0_14px_30px_-14px_rgba(50,49,51,0.58)] transition-all duration-150 hover:bg-[#3C3D43] hover:shadow-[0_16px_34px_-12px_rgba(205,163,117,0.58)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CDA375] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFEDEB]"
            >
              Continue
            </button>
          </form>
        </section>

        {/* 2, 3, 4 & 5: Revealed after Continue */}
        {submittedName && selectedDua && (
          <>
            <div className="h-px w-full max-w-3xl bg-[#CDA375]/40" />

            {/* 2. Celebration Renewal Email */}
            <section
              ref={emailSectionRef}
              aria-live="polite"
              className="animate-gentle-reveal w-full scroll-mt-10 py-16 sm:py-24"
            >
              <CelebrationEmailCard
                memberName={submittedName}
                onReplayCelebration={triggerCelebration}
              />
            </section>

            <div className="h-px w-full max-w-3xl bg-[#CDA375]/40" />

            {/* 3. Two Rich Dua Boxes: Career (Pearl) & Learning (Charcoal) */}
            <section className="animate-gentle-reveal flex w-full flex-col items-center py-16 sm:py-24">
              <DuaCardsSection
                selectedDuaId={selectedDua.id}
                onSelectDua={handleSelectDua}
              />

              {/* 4. Scroll Down Hint */}
              <button
                type="button"
                onClick={handleScrollToCard}
                className="mt-12 inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium tracking-[0.04em] text-[#7D5E36] transition-colors duration-150 hover:text-[#323133] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CDA375]"
              >
                Scroll down ↓
              </button>
            </section>

            <div className="h-px w-full max-w-3xl bg-[#CDA375]/40" />

            {/* 5. Membership Card Preview & Download */}
            <section
              ref={cardSectionRef}
              aria-labelledby="download-heading"
              className="flex w-full scroll-mt-10 flex-col items-center py-16 text-center sm:py-24"
            >
              <MembershipCardPreview
                memberName={submittedName}
                dua={selectedDua.text}
                onCanvasReady={handleCanvasReady}
              />

              <h2
                id="download-heading"
                className="font-display mt-14 text-balance text-[clamp(1.5rem,4vw,2.2rem)] font-semibold leading-[1.2] tracking-[0.05em] text-[#323133]"
              >
                Download your membership card
              </h2>

              <div className="mt-7 flex w-full max-w-xs flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#323133] px-8 py-3 font-display text-sm font-medium tracking-[0.12em] text-[#F8F6F4] shadow-[0_14px_30px_-14px_rgba(50,49,51,0.58)] transition-all duration-150 hover:bg-[#3C3D43] hover:shadow-[0_16px_34px_-12px_rgba(205,163,117,0.58)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CDA375] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFEDEB]"
                >
                  {downloaded ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[#CDA375]"
                        aria-hidden="true"
                      />
                      <span>Card Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download
                        className="h-4 w-4 text-[#CDA375]"
                        aria-hidden="true"
                      />
                      <span>
                        {isDownloading ? "Preparing..." : "Download Card"}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleChangeName}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap px-3 text-sm text-[#575558] underline-offset-4 transition-colors duration-150 hover:text-[#323133] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CDA375]"
                >
                  Change name
                </button>
              </div>
            </section>
          </>
        )}

        <footer className="w-full border-t border-[#323133]/12 py-8 text-center text-xs text-[#575558]">
          <span>Codie Valley</span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>2027</span>
        </footer>
      </main>
    </div>
  );
}
