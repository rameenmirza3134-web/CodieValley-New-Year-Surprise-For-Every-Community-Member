import { useEffect, useRef, useState } from "react";
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  drawMembershipCard,
} from "../utils/drawMembershipCard";

interface MembershipCardPreviewProps {
  memberName: string;
  dua: string;
  onCanvasReady?: (canvas: HTMLCanvasElement | null) => void;
}

export function MembershipCardPreview({
  memberName,
  dua,
  onCanvasReady,
}: MembershipCardPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let cancelled = false;
    setIsReady(false);

    drawMembershipCard(canvas, { memberName, dua }).then(() => {
      if (!cancelled) {
        setIsReady(true);
        onCanvasReady?.(canvas);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [memberName, dua, onCanvasReady]);

  return (
    <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[460px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[36px] champagne-glow-backdrop opacity-90 sm:-inset-10"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] border border-[#CDA375]/45 bg-[#EFEDEB] champagne-card-shadow">
        <canvas
          ref={canvasRef}
          width={CARD_WIDTH}
          height={CARD_HEIGHT}
          role="img"
          aria-label={`Codie Valley 2027 Membership Card for ${memberName}`}
          className={`block h-full w-full transition-opacity duration-300 ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#EFEDEB] text-sm text-[#575558]">
            Preparing your card...
          </div>
        )}
      </div>
    </div>
  );
}
