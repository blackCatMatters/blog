export const tagToSlug = (tag: string) =>
  tag
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const tagPath = (tag: string) => `/tags/${tagToSlug(tag)}`;
