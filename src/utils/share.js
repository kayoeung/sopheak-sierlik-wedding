/**
 * Returns the clean invitation URL without personal `?g=` query tokens,
 * safe for GitHub Pages project subpaths.
 */
export function getCleanBaseUrl() {
  if (typeof window === "undefined") return "";
  return `${window.location.origin}${window.location.pathname}`;
}

/**
 * Copies text with a hidden-textarea fallback for mobile in-app browsers
 * (Telegram, Facebook Messenger, older iOS WebViews).
 */
export async function copyTextSafely(text) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy execCommand method
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

/**
 * Triggers a download for a static asset (such as ./invite.ics or ./images/khqr-aba.png).
 * Uses Blob download when supported, falling back to direct anchor/open for
 * Telegram and Messenger in-app browsers on iOS/Android.
 */
export async function downloadAsset(url, filename, options = {}) {
  const { openOnFail = true, detectImageExt = false } = options;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const blob = await response.blob();

    let finalName = filename;
    if (detectImageExt) {
      if (blob.type === "image/jpeg" && finalName.endsWith(".png")) {
        finalName = finalName.replace(/\.png$/i, ".jpg");
      } else if (blob.type === "image/webp" && !finalName.endsWith(".webp")) {
        finalName = finalName.replace(/\.[a-z]+$/i, ".webp");
      }
    }

    const isIOS =
      typeof navigator !== "undefined" &&
      (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

    // In-app browsers on iOS often block synthetic blob downloads for images.
    const isInApp =
      typeof navigator !== "undefined" &&
      /FBAN|FBAV|Messenger|Instagram|Line|Telegram/i.test(navigator.userAgent);

    if (isIOS && isInApp && detectImageExt) {
      window.open(url, "_blank", "noopener,noreferrer");
      return "opened";
    }

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = finalName;
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
    return "downloaded";
  } catch {
    if (openOnFail && typeof window !== "undefined") {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return "opened";
    }
    return "failed";
  }
}

/**
 * Formats an integer to Khmer numerals when displaying ceremonial dates/counts.
 */
const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];

export function toKhmerNumerals(value) {
  return String(value).replace(/\d/g, (digit) => KHMER_DIGITS[Number(digit)]);
}
