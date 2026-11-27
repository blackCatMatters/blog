import React from 'react';

const linkClassName =
  'font-medium text-accent-700 underline decoration-accent-700/30 underline-offset-2 transition hover:decoration-accent-700 dark:text-accent-300 dark:decoration-accent-300/30 dark:hover:decoration-accent-300';

export const mdxComponents = {
  a: ({ className, href, ...props }: React.ComponentProps<'a'>) => {
    const external = href?.startsWith('http');

    return (
      <a
        href={href}
        {...props}
        className={[linkClassName, className].filter(Boolean).join(' ')}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      />
    );
  },
};

export const ProseContent: React.FC<React.PropsWithChildren> = ({
  children,
}) => (
  <article className="prose prose-lg prose-stone mx-auto max-w-3xl dark:prose-invert prose-headings:font-serif prose-headings:font-semibold prose-headings:tracking-tight prose-a:no-underline prose-pre:bg-stone-900 prose-pre:text-stone-100">
    {children}
  </article>
);
