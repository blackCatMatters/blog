import { Link } from 'gatsby';
import React from 'react';
import { tagPath } from '../utils/tags';

interface TagListProps {
  tags?: readonly (string | null)[] | null;
  className?: string;
  linked?: boolean;
}

const tagClassName =
  'rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-medium text-accent-800 transition hover:bg-accent-100 dark:bg-accent-950/60 dark:text-accent-200 dark:hover:bg-accent-900/80';

export const TagList: React.FC<TagListProps> = ({
  tags,
  className = '',
  linked = false,
}) => {
  const visibleTags = tags?.filter((tag): tag is string =>
    Boolean(tag?.trim()),
  );

  if (!visibleTags?.length) {
    return null;
  }

  return (
    <ul className={`relative z-10 flex flex-wrap gap-2 ${className}`}>
      {visibleTags.map((tag) => (
        <li key={tag}>
          {linked ? (
            <Link to={tagPath(tag)} className={tagClassName}>
              {tag}
            </Link>
          ) : (
            <span className={tagClassName}>{tag}</span>
          )}
        </li>
      ))}
    </ul>
  );
};
