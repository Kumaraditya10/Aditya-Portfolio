import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top_left,rgba(57,120,255,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(85,214,232,0.12),transparent_50%),#0B1220] p-8 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#131D2D] text-[#55D6E8]">
          <Layers className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-4 font-display text-sm font-medium text-[#F5F7FA]">{fallbackTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-[#929CAB]">Architecture visual preview</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
