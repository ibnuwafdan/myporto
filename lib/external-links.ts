const PLACEHOLDER_HOSTS = new Set(["example.com"]);

export function getSafeHttpsUrl(value: string | null | undefined): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    const isPlaceholderHost = [...PLACEHOLDER_HOSTS].some(
      (placeholder) => hostname === placeholder || hostname.endsWith(`.${placeholder}`),
    );
    const isPlaceholderGitHubRepo =
      hostname === "github.com" && url.pathname.split("/").filter(Boolean)[0] === "example";

    if (url.protocol !== "https:" || isPlaceholderHost || isPlaceholderGitHubRepo) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export function getSocialProfileUrl(
  value: string | undefined,
  domain: "github.com" | "linkedin.com" | "wa.me" | "api.whatsapp.com",
): string | null {
  const safeUrl = getSafeHttpsUrl(value);
  if (!safeUrl) return null;

  const hostname = new URL(safeUrl).hostname.toLowerCase().replace(/^www\./, "");
  return hostname === domain ? safeUrl : null;
}
