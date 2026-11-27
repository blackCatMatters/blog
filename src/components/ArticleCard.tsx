import { Link } from 'gatsby';
import { GatsbyImage, IGatsbyImageData, getImage } from 'gatsby-plugin-image';
import React from 'react';
import { TagList } from './TagList';

export interface ArticleCardProps {
  slug: string;
  title: string;
  author?: string | null;
  date?: string | null;
  isoDate?: string | null;
  readingTime?: number | null;
  excerpt?: string | null;
  description?: string | null;
  tags?: readonly (string | null)[] | null;
  featuredImage?: {
    childImageSharp?: { gatsbyImageData: IGatsbyImageData } | null;
  } | null;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  slug,
  title,
  author,
  date,
  isoDate,
  readingTime,
  excerpt,
  description,
  tags,
  featuredImage,
}) => {
  const image = featuredImage?.childImageSharp
    ? getImage(featuredImage.childImageSharp)
    : null;
  const summary = description || excerpt;
  const hasMeta = Boolean(author || date || readingTime);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:border-accent-200 hover:shadow-md motion-safe:hover:-translate-y-0.5 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-accent-800">
      {image && (
        <div className="relative aspect-video overflow-hidden bg-stone-950">
          <GatsbyImage
            image={image}
            alt=""
            className="!absolute inset-0 h-full w-full transition duration-300 motion-safe:group-hover:scale-[1.02]"
            objectFit="cover"
            objectPosition="50% 50%"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <TagList tags={tags} linked />
        <h2 className="font-serif text-xl font-semibold leading-snug text-stone-900 group-hover:text-accent-800 dark:text-stone-50 dark:group-hover:text-accent-200">
          <Link
            to={`/article/${slug}`}
            className="rounded-sm after:absolute after:inset-0"
          >
            {title}
          </Link>
        </h2>
        {hasMeta && (
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {author && <span>{author}</span>}
            {date && (
              <span>
                {author ? ' · ' : null}
                <time dateTime={isoDate ?? undefined}>{date}</time>
              </span>
            )}
            {readingTime ? (
              <span>
                {author || date ? ' · ' : null}
                {readingTime} min read
              </span>
            ) : null}
          </p>
        )}
        {summary && (
          <p className="line-clamp-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            {summary}
          </p>
        )}
      </div>
    </article>
  );
};
