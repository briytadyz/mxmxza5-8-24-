export const getSafeReturnPath = (
  candidate: string | null,
  origin: string,
  fallback = "/profile",
): string => {
  if (!candidate || !candidate.startsWith("/") || candidate.startsWith("//") || candidate.includes("\\")) {
    return fallback;
  }

  try {
    const expectedOrigin = new URL(origin).origin;
    const target = new URL(candidate, expectedOrigin);
    if (target.origin !== expectedOrigin) return fallback;
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return fallback;
  }
};
