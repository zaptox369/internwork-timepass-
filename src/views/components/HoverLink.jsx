import { Link } from 'react-router-dom';

export default function HoverLink({
  to,
  href,
  children,
  className = '',
  onClick,
}) {
  const baseClass = `group relative inline-block uppercase font-medium tracking-wider ${className}`;
  const underline = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-0 -bottom-1 h-[2px] w-full bg-red origin-left scale-x-0 transition-transform duration-300 ease-brutal group-hover:scale-x-100"
    />
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClass}>
        {children}
        {underline}
      </a>
    );
  }

  return (
    <Link to={to} onClick={onClick} className={baseClass}>
      {children}
      {underline}
    </Link>
  );
}
