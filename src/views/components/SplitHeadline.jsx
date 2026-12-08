export default function SplitHeadline({
  lineOne = 'ARCHIVE',
  lineTwo = '04 FORM',
  alignPrefix = '',
  className = '',
}) {
  return (
    <h1
      className={`font-display font-bold uppercase text-[14vw] sm:text-[16vw] md:text-[13.5vw] tracking-[-0.05em] leading-[0.75] select-none ${className}`}
    >
      <span className="block text-beige whitespace-nowrap">{lineOne}</span>
      <span
        className={`block text-red whitespace-nowrap ${
          alignPrefix ? '' : 'pl-[20vw]'
        }`}
      >
        {alignPrefix && (
          <span aria-hidden="true" className="invisible select-none">
            {alignPrefix}
          </span>
        )}
        {lineTwo}
      </span>
    </h1>
  );
}
