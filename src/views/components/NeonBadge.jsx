export default function NeonBadge({ label = 'Quick View' }) {
  return (
    <span className="pointer-events-none absolute top-3 right-3 z-10 bg-red text-beige text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 opacity-0 translate-y-1 transition-all duration-300 ease-brutal group-hover:opacity-100 group-hover:translate-y-0">
      {label}
    </span>
  );
}
