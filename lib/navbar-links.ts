export function resolveNavbarHref(slug: string) {
  const value = slug.trim();
  if (!value || /[\u0000-\u001f\\]/.test(value)) return null;

  if (/^[a-z][a-z\d+.-]*:/i.test(value)) {
    try {
      const url = new URL(value);
      if (url.protocol === "http:" || url.protocol === "https:") {
        return { href: value, external: true };
      }
    } catch {
      return null;
    }
    return null;
  }

  if (value.startsWith("//")) return null;
  return {
    href:
      value.startsWith("/") || value.startsWith("#") || value.startsWith("?")
        ? value
        : `/${value}`,
    external: false,
  };
}

export function isExternalNavbarUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
