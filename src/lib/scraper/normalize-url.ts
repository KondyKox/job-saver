export const normalizeUrl = (raw: string): string | null => {
  try {
    const url = new URL(raw.trim());
    url.search = "";
    url.hash = "";
    if (url.pathname.length > 1) {
      url.pathname = url.pathname.replace(/\/+$/, "");
    }

    return url.toString();
  } catch (err) {
    return null;
  }
};
