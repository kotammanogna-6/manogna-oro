import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/9]',
  fallbackTitle = 'The Crease Archive',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex items-center justify-center bg-surface-muted border border-rule ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            className="text-pavilion/60"
          >
            <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 10C18 16 22 24 28 30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
            <path d="M10 12C16 18 20 26 26 32" stroke="#8C2420" strokeWidth="1.2" strokeOpacity="0.65" />
          </svg>
          <span className="font-serif text-sm text-ink-secondary">{fallbackTitle}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface-muted ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover block"
      />
    </div>
  );
}
