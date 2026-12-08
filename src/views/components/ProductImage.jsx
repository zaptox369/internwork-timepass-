import { useState } from 'react';

export default function ProductImage({
  src,
  alt,
  className = '',
  lazy = true,
  hoverZoom = true,
  grayscale = false,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-line flex flex-col items-center justify-center p-4 text-center border border-ink/10 ${className}`}
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
          IMAGE UNAVAILABLE
        </span>
        <span className="font-display text-xs uppercase text-ink/40 mt-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover transition-transform duration-300 ease-brutal ${
        grayscale ? 'brutal-img' : 'contrast-[1.06]'
      } ${hoverZoom ? 'group-hover:scale-105' : ''} ${className}`}
    />
  );
}
