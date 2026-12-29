export function Berry({
  className = "",
  outline = false,
}: {
  className?: string;
  outline?: boolean;
}) {
  return (
    <svg className={className} viewBox="0 0 64 76" fill="none" aria-hidden="true">
      <path
        d="M32 20C16 8 2 21 7 39c4 16 19 31 25 33 6-2 21-17 25-33 5-18-9-31-25-19Z"
        fill={outline ? "none" : "currentColor"}
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="m32 22-16-9 13 1-1-11 7 10 12-5-5 12 10 3-20 2"
        fill={outline ? "none" : "#588157"}
        stroke={outline ? "currentColor" : "#588157"}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {[
        [19, 30],
        [32, 34],
        [45, 30],
        [23, 43],
        [41, 43],
        [32, 51],
        [31, 62],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`m${x} ${y} -1 3`}
          stroke={outline ? "currentColor" : "#FFF8F0"}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
