/**
 * Decode the guest name from the `?g=` URL-safe Base64 query parameter.
 * Supports full UTF-8 Khmer and mixed Khmer/English strings.
 */
export function getGuestName(lang = "kh") {
  const fallback = lang === "en" ? "Honored Guest" : "ភ្ញៀវកិត្តិយស";

  if (typeof window === "undefined") {
    return fallback;
  }

  const params = new URLSearchParams(window.location.search);
  const token = params.get("g");

  if (!token) {
    return fallback;
  }

  try {
    const base64 = token.replace(/-/g, "+").replace(/_/g, "/");
    const padLength = (4 - (base64.length % 4)) % 4;
    const padded = base64 + "=".repeat(padLength);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const decoded = new TextDecoder("utf-8").decode(bytes).trim();
    return decoded || fallback;
  } catch {
    return fallback;
  }
}
