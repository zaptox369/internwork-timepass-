import { useState, useEffect } from 'react';
import { useCartController } from '../../controllers/useCartController';

export default function OpeningCurtain() {
  const { brandName } = useCartController();
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('loading'); // 'loading' -> 'flash' -> 'open' -> 'done'

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStage('done');
      return;
    }

    const duration = 720;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const tFlash = setTimeout(() => setStage('flash'), 740);
    const tOpen = setTimeout(() => setStage('open'), 920);
    const tDone = setTimeout(() => setStage('done'), 1850);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(tFlash);
      clearTimeout(tOpen);
      clearTimeout(tDone);
    };
  }, []);

  if (stage === 'done') {
    return null;
  }

  const isFlash = stage === 'flash';
  const isOpen = stage === 'open';
  const paddedProgress = String(progress).padStart(3, '0');

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[60] flex overflow-hidden select-none ${
        isOpen ? 'pointer-events-none' : ''
      }`}
    >
      {/* LEFT CURTAIN PANEL */}
      <div
        className={`relative w-1/2 h-full bg-ink overflow-hidden border-r transition-transform duration-[900ms] ease-brutal ${
          isFlash ? 'border-red' : 'border-beige/15'
        } ${isOpen ? '-translate-x-full' : 'translate-x-0'}`}
      >
        {/* Subtle architectural vertical rule */}
        <div className="absolute inset-y-0 left-1/2 w-px bg-beige/5" />

        {/* Top-left editorial stamp */}
        <div className="absolute top-6 left-6 md:top-8 md:left-10 font-mono text-[10px] uppercase tracking-[0.28em] text-beige/60">
          <span>04 // AW ARCHIVE</span>
        </div>

        {/* Left half of the split giant brand wordmark */}
        <div className="absolute top-0 left-0 w-[100vw] h-full flex flex-col items-center justify-center">
          <span className="font-display font-bold uppercase text-[13vw] md:text-[9.5vw] tracking-[-0.04em] leading-[0.82] text-beige">
            {brandName}
          </span>
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] text-red mt-4">
            ARCHITECTURAL UNIFORMS
          </span>
        </div>

        {/* Bottom-left progress bar */}
        <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-10 md:right-10 space-y-2">
          <div className="h-[2px] w-full bg-beige/15 overflow-hidden">
            <div
              className={`h-full transition-colors duration-200 ${
                isFlash ? 'bg-beige' : 'bg-red'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-beige/50">
            RAW CONSTRUCTION
          </p>
        </div>

        {/* Inner red reveal accent strip */}
        <div
          className={`absolute inset-y-0 right-0 w-[3px] transition-opacity duration-300 ${
            isOpen ? 'bg-red opacity-100' : 'bg-red opacity-0'
          }`}
        />
      </div>

      {/* RIGHT CURTAIN PANEL */}
      <div
        className={`relative w-1/2 h-full bg-ink overflow-hidden transition-transform duration-[900ms] ease-brutal ${
          isOpen ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Subtle architectural vertical rule */}
        <div className="absolute inset-y-0 right-1/2 w-px bg-beige/5" />

        {/* Top-right editorial stamp */}
        <div className="absolute top-6 right-6 md:top-8 md:right-10 font-mono text-[10px] uppercase tracking-[0.28em] text-beige/60 text-right">
          <span>BERLIN &middot; TOKYO &middot; NYC</span>
        </div>

        {/* Right half of the split giant brand wordmark */}
        <div className="absolute top-0 right-0 w-[100vw] h-full flex flex-col items-center justify-center">
          <span className="font-display font-bold uppercase text-[13vw] md:text-[9.5vw] tracking-[-0.04em] leading-[0.82] text-beige">
            {brandName}
          </span>
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] text-red mt-4">
            ARCHITECTURAL UNIFORMS
          </span>
        </div>

        {/* Bottom-right live mono counter */}
        <div className="absolute bottom-6 right-6 md:bottom-8 md:right-10 flex items-baseline gap-3 font-mono">
          <span
            className={`text-[10px] uppercase tracking-[0.25em] transition-colors duration-200 ${
              isFlash ? 'text-red font-bold' : 'text-beige/50'
            }`}
          >
            {isFlash ? '[ READY ]' : 'INDEX'}
          </span>
          <span className="text-xl md:text-2xl font-bold tracking-tight text-beige tabular-nums">
            {paddedProgress}%
          </span>
        </div>

        {/* Inner red reveal accent strip */}
        <div
          className={`absolute inset-y-0 left-0 w-[3px] transition-opacity duration-300 ${
            isOpen ? 'bg-red opacity-100' : 'bg-red opacity-0'
          }`}
        />
      </div>

      {/* Center vertical red seam flash right before parting */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-red transition-opacity duration-200 ${
          isFlash ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
