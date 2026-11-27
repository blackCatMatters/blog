const WORDS_PER_MINUTE = 200;

const stripMarkdown = (markdown: string) =>
  markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[#>*_~]/g, ' ');

export const readingTimeFromMarkdown = (markdown?: string | null) => {
  if (!markdown?.trim()) {
    return 1;
  }

  const words = stripMarkdown(markdown).trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return 1;
  }

  return Math.max(1, Math.round(words.length / WORDS_PER_MINUTE));
};
