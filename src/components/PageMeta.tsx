import { useEffect } from 'react';

interface PageMetaProps {
  title?: string;
  description: string;
}

const DEFAULT_TITLE = 'Md Mobashir Reza | Portfolio';

export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    const resolvedTitle =
      !title || title === 'Portfolio' || title === DEFAULT_TITLE
        ? DEFAULT_TITLE
        : `${title} | Md Mobashir Reza`;

    document.title = resolvedTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', resolvedTitle);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
