const trimTrailingSlashes = (value: string) => value.replace(/\/+$/, '');

export const absoluteUrl = (siteUrl?: string | null, path = '/') => {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path.endsWith('/') ? path : `${path}/`;
  }

  const base = trimTrailingSlashes(siteUrl || '');
  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (normalized === '/') {
    return `${base}/`;
  }

  return `${base}${trimTrailingSlashes(normalized)}/`;
};

export const assetUrl = (siteUrl?: string | null, path?: string | null) => {
  if (!path) {
    return undefined;
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  const base = trimTrailingSlashes(siteUrl || '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};
