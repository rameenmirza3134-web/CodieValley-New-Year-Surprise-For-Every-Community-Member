export const CARD_WIDTH = 1080;
export const CARD_HEIGHT = 1350;

const COLORS = {
  bgTop: "#F6F3F1",
  bgMid: "#EFEDEB",
  bgBottom: "#E8E6E4",
  charcoal: "#323133",
  charcoalMuted: "#575558",
  gold: "#CDA375",
  goldSoft: "#DCC9B3",
  goldDeep: "#7D5E36",
};

let cachedLogoPromise: Promise<HTMLImageElement | null> | null = null;

function loadLogoImage(): Promise<HTMLImageElement | null> {
  if (!cachedLogoPromise) {
    cachedLogoPromise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => {
        cachedLogoPromise = null;
        resolve(null);
      };
      img.src = "/logo.png";
    });
  }
  return cachedLogoPromise;
}

async function ensureFontsReady(): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) {
    return;
  }
  try {
    await Promise.allSettled([
      document.fonts.load('600 48px "Cinzel"'),
      document.fonts.load('500 28px "Cinzel"'),
      document.fonts.load('400 28px "DM Sans"'),
      document.fonts.load('500 24px "DM Sans"'),
      document.fonts.ready,
    ]);
  } catch {
    // Fallback fonts will be used safely if font loading fails offline.
  }
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines?: number
): string[] {
  const normalized = text.trim().replace(/\s+/g, " ");
  if (!normalized) {
    return [];
  }

  const words = normalized.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  const pushWrappedWord = (word: string) => {
    let chunk = "";
    for (const char of word) {
      const candidate = chunk + char;
      if (ctx.measureText(candidate).width > maxWidth && chunk.length > 0) {
        lines.push(chunk);
        chunk = char;
      } else {
        chunk = candidate;
      }
    }
    return chunk;
  };

  for (const word of words) {
    const candidate = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      currentLine = candidate;
      continue;
    }

    if (currentLine) {
      lines.push(currentLine);
      currentLine = "";
    }

    if (ctx.measureText(word).width > maxWidth) {
      currentLine = pushWrappedWord(word);
    } else {
      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  if (maxLines && lines.length > maxLines) {
    return lines.slice(0, maxLines);
  }

  return lines;
}

function drawSpacedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  letterSpacing: number
) {
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth =
    widths.reduce((sum, w) => sum + w, 0) +
    Math.max(0, chars.length - 1) * letterSpacing;

  let cursorX = centerX - totalWidth / 2;
  ctx.textAlign = "left";
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, cursorX, y);
    cursorX += widths[idx] + letterSpacing;
  });
  ctx.textAlign = "center";
}

function drawGoldOrbDivider(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  halfLength: number
) {
  const gap = 22;
  const orbRadius = 5.5;

  ctx.save();
  // Left tapered line
  const leftGrad = ctx.createLinearGradient(
    centerX - halfLength,
    y,
    centerX - gap,
    y
  );
  leftGrad.addColorStop(0, "rgba(205, 163, 117, 0)");
  leftGrad.addColorStop(1, "rgba(205, 163, 117, 0.9)");
  ctx.strokeStyle = leftGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - halfLength, y);
  ctx.lineTo(centerX - gap, y);
  ctx.stroke();

  // Right tapered line
  const rightGrad = ctx.createLinearGradient(
    centerX + gap,
    y,
    centerX + halfLength,
    y
  );
  rightGrad.addColorStop(0, "rgba(205, 163, 117, 0.9)");
  rightGrad.addColorStop(1, "rgba(205, 163, 117, 0)");
  ctx.strokeStyle = rightGrad;
  ctx.beginPath();
  ctx.moveTo(centerX + gap, y);
  ctx.lineTo(centerX + halfLength, y);
  ctx.stroke();

  // Soft golden pearl orb echoing the attached logo
  const orbGrad = ctx.createRadialGradient(
    centerX - 1.5,
    y - 1.5,
    0.8,
    centerX,
    y,
    orbRadius
  );
  orbGrad.addColorStop(0, "#F8EBD4");
  orbGrad.addColorStop(0.55, COLORS.gold);
  orbGrad.addColorStop(1, "#8F6C42");
  ctx.fillStyle = orbGrad;
  ctx.beginPath();
  ctx.arc(centerX, y, orbRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCornerBrackets(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  size: number
) {
  ctx.save();
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 3;

  const corners = [
    // Top-left
    [
      [x, y + size],
      [x, y],
      [x + size, y],
    ],
    // Top-right
    [
      [x + w - size, y],
      [x + w, y],
      [x + w, y + size],
    ],
    // Bottom-right
    [
      [x + w, y + h - size],
      [x + w, y + h],
      [x + w - size, y + h],
    ],
    // Bottom-left
    [
      [x + size, y + h],
      [x, y + h],
      [x, y + h - size],
    ],
  ];

  for (const pts of corners) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    ctx.lineTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.stroke();
  }
  ctx.restore();
}

export interface DrawMembershipCardOptions {
  memberName: string;
  dua: string;
}

export async function drawMembershipCard(
  canvas: HTMLCanvasElement,
  { memberName, dua }: DrawMembershipCardOptions
): Promise<void> {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;

  const [, logo] = await Promise.all([ensureFontsReady(), loadLogoImage()]);

  const centerX = CARD_WIDTH / 2;

  // 1. Studio off-white base matching the exact logo lighting (#F6F3F1 -> #EFEDEB -> #E8E6E4)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, CARD_HEIGHT);
  bgGrad.addColorStop(0, COLORS.bgTop);
  bgGrad.addColorStop(0.45, COLORS.bgMid);
  bgGrad.addColorStop(1, COLORS.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // Subtle champagne ambient warmth near top & bottom
  const topGlow = ctx.createRadialGradient(centerX, 275, 40, centerX, 275, 430);
  topGlow.addColorStop(0, "rgba(205, 163, 117, 0.16)");
  topGlow.addColorStop(0.6, "rgba(220, 201, 179, 0.08)");
  topGlow.addColorStop(1, "rgba(239, 237, 235, 0)");
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  const bottomGlow = ctx.createRadialGradient(
    centerX,
    CARD_HEIGHT - 160,
    20,
    centerX,
    CARD_HEIGHT - 160,
    420
  );
  bottomGlow.addColorStop(0, "rgba(205, 163, 117, 0.14)");
  bottomGlow.addColorStop(1, "rgba(239, 237, 235, 0)");
  ctx.fillStyle = bottomGlow;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // 3. Double architectural frame with champagne gold corner accents
  ctx.save();
  ctx.strokeStyle = "rgba(205, 163, 117, 0.72)";
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, CARD_WIDTH - 104, CARD_HEIGHT - 104);

  ctx.strokeStyle = "rgba(50, 49, 51, 0.14)";
  ctx.lineWidth = 1;
  ctx.strokeRect(68, 68, CARD_WIDTH - 136, CARD_HEIGHT - 136);
  ctx.restore();

  drawCornerBrackets(ctx, 44, 44, CARD_WIDTH - 88, CARD_HEIGHT - 88, 34);

  // 4. Logo framed seamlessly in a matching studio plaque (zero redraw, zero recolor)
  if (logo && logo.naturalWidth > 0 && logo.naturalHeight > 0) {
    const maxLogoW = 310;
    const maxLogoH = 278;
    const scale = Math.min(
      maxLogoW / logo.naturalWidth,
      maxLogoH / logo.naturalHeight
    );
    const drawW = logo.naturalWidth * scale;
    const drawH = logo.naturalHeight * scale;
    const logoX = centerX - drawW / 2;
    const logoY = 126 + (maxLogoH - drawH) / 2;

    // Gentle soft halo + hairline border so the exact logo lighting feels intentional
    const padX = 18;
    const padY = 12;
    const frameX = logoX - padX;
    const frameY = logoY - padY;
    const frameW = drawW + padX * 2;
    const frameH = drawH + padY * 2;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, frameW, frameH, 20);
    const plateGrad = ctx.createLinearGradient(0, frameY, 0, frameY + frameH);
    plateGrad.addColorStop(0, "#F7F3F2");
    plateGrad.addColorStop(0.55, "#F1F0EE");
    plateGrad.addColorStop(1, "#E8E8E8");
    ctx.fillStyle = plateGrad;
    ctx.shadowColor = "rgba(205, 163, 117, 0.28)";
    ctx.shadowBlur = 32;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(205, 163, 117, 0.42)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.clip();
    ctx.drawImage(logo, logoX, logoY, drawW, drawH);
    ctx.restore();
  }

  // 5. Card Title: MEMBERSHIP CARD 2027
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";

  ctx.fillStyle = COLORS.charcoal;
  ctx.font = '600 40px "Cinzel", Georgia, serif';
  const titleLines = wrapTextLines(ctx, "MEMBERSHIP CARD 2027", 820);
  titleLines.forEach((line, i) => {
    drawSpacedCenteredText(ctx, line, centerX, 488 + i * 50, 3.5);
  });

  drawGoldOrbDivider(ctx, centerX, 554, 190);

  // 6. Member Name (dynamic scaling + safe wrapping for up to 30 chars)
  const displayName = memberName.trim() || "Codie Valley Member";
  const nameMaxWidth = 820;

  let nameFontSize = 64;
  ctx.font = `600 ${nameFontSize}px "Cinzel", Georgia, serif`;
  let nameLines = wrapTextLines(ctx, displayName, nameMaxWidth);

  while (nameLines.length > 2 && nameFontSize > 40) {
    nameFontSize -= 4;
    ctx.font = `600 ${nameFontSize}px "Cinzel", Georgia, serif`;
    nameLines = wrapTextLines(ctx, displayName, nameMaxWidth);
  }

  // If still single long word that wrapped weirdly, gently tighten down to fit nicely
  if (nameLines.length === 1 && ctx.measureText(nameLines[0]).width > nameMaxWidth) {
    while (ctx.measureText(nameLines[0]).width > nameMaxWidth && nameFontSize > 34) {
      nameFontSize -= 2;
      ctx.font = `600 ${nameFontSize}px "Cinzel", Georgia, serif`;
    }
  }

  const nameBlockHeight = (nameLines.length - 1) * (nameFontSize * 1.18);
  const nameCenterY = nameLines.length === 1 ? 660 : 656;
  const nameStartY = nameCenterY - nameBlockHeight / 2;

  ctx.fillStyle = COLORS.charcoal;
  ctx.font = `600 ${nameFontSize}px "Cinzel", Georgia, serif`;
  nameLines.forEach((line, idx) => {
    ctx.fillText(line, centerX, nameStartY + idx * (nameFontSize * 1.18));
  });

  // 7. Community Member label
  const roleY = nameStartY + nameBlockHeight + (nameLines.length === 1 ? 64 : 58);
  ctx.fillStyle = COLORS.charcoalMuted;
  ctx.font = '500 24px "DM Sans", system-ui, sans-serif';
  drawSpacedCenteredText(ctx, "Community Member", centerX, roleY, 3);

  // 8. Auto-renewed: 2026 → 2027 (framed by thin hairline rules)
  const renewalCenterY = roleY + 78;
  ctx.save();
  ctx.strokeStyle = "rgba(205, 163, 117, 0.58)";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(centerX - 245, renewalCenterY - 30);
  ctx.lineTo(centerX + 245, renewalCenterY - 30);
  ctx.moveTo(centerX - 245, renewalCenterY + 30);
  ctx.lineTo(centerX + 245, renewalCenterY + 30);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = COLORS.goldDeep;
  ctx.font = '600 24px "DM Sans", system-ui, sans-serif';
  ctx.fillText("Auto-renewed: 2026 → 2027", centerX, renewalCenterY);

  // 9. Selected Dua (wrapped smoothly with generous breathing room)
  const duaMaxWidth = 760;
  ctx.font = 'italic 400 29px "DM Sans", Georgia, serif';
  const duaText = `“${dua.trim()}”`;
  const duaLines = wrapTextLines(ctx, duaText, duaMaxWidth);
  const duaLineHeight = 46;
  const duaBlockHeight = Math.max(0, duaLines.length - 1) * duaLineHeight;

  const availableTop = renewalCenterY + 72;
  const footerTop = CARD_HEIGHT - 186;
  const duaCenterY = (availableTop + footerTop) / 2;
  const duaStartY = duaCenterY - duaBlockHeight / 2;

  ctx.fillStyle = COLORS.charcoal;
  ctx.font = 'italic 400 29px "DM Sans", Georgia, serif';
  duaLines.forEach((line, idx) => {
    ctx.fillText(line, centerX, duaStartY + idx * duaLineHeight);
  });

  // 10. Signature footer: "With pride, Team Codie Valley"
  ctx.save();
  ctx.strokeStyle = "rgba(205, 163, 117, 0.58)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(centerX - 90, CARD_HEIGHT - 178);
  ctx.lineTo(centerX + 90, CARD_HEIGHT - 178);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = COLORS.charcoalMuted;
  ctx.font = '500 24px "Cinzel", Georgia, serif';
  drawSpacedCenteredText(
    ctx,
    "With pride, Team Codie Valley",
    centerX,
    CARD_HEIGHT - 130,
    1.8
  );
}

function toFileSlug(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "member";
}

export function downloadCanvasAsPng(
  canvas: HTMLCanvasElement,
  memberName: string
): Promise<void> {
  const filename = `codie-valley-membership-2027-${toFileSlug(memberName)}.png`;

  return new Promise((resolve) => {
    const triggerDownload = (href: string, revokeAfter?: () => void) => {
      const link = document.createElement("a");
      link.download = filename;
      link.href = href;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (revokeAfter) {
        window.setTimeout(revokeAfter, 1500);
      }
      resolve();
    };

    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          triggerDownload(url, () => URL.revokeObjectURL(url));
        } else {
          triggerDownload(canvas.toDataURL("image/png"));
        }
      }, "image/png");
    } else {
      triggerDownload(canvas.toDataURL("image/png"));
    }
  });
}
