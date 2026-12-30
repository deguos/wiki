import { ImgHTMLAttributes } from 'react';

interface OptimizedImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'fetchPriority'> {
  src: string;
  alt: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

function resolveLocalAsset(path: string): string {
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

function toWebpAsset(resolvedPath: string): string | null {
  if (/^(https?:)?\/\//i.test(resolvedPath) || resolvedPath.startsWith('data:')) {
    return null;
  }
  if (!/\.(png|jpe?g)(\?.*)?$/i.test(resolvedPath)) {
    return null;
  }
  return resolvedPath.replace(/\.(png|jpe?g)(\?.*)?$/i, '.webp$2');
}

export function OptimizedImage({
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  ...imgProps
}: OptimizedImageProps) {
  const resolvedSrc = resolveLocalAsset(src);
  const webpSrc = toWebpAsset(resolvedSrc);

  return (
    <picture className="contents">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={resolvedSrc}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        {...imgProps}
      />
    </picture>
  );
}
