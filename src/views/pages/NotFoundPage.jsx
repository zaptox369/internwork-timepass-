import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-24 md:py-36">
      <div className="border-t border-b border-ink py-16 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-red">
          ERROR 404 / ROUTE NOT FOUND
        </p>
        <h1 className="font-display font-bold uppercase text-[18vw] md:text-[12vw] leading-[0.8] tracking-[-0.05em] text-ink">
          404
        </h1>
        <p className="font-mono text-xs uppercase tracking-widest text-ink/70 max-w-md">
          THE REQUESTED ARCHIVE PAGE DOES NOT EXIST OR HAS BEEN REMOVED.
        </p>
        <div className="pt-2">
          <Link to="/" className="brutal-btn">
            RETURN HOME &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
