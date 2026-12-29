import { useId } from "react";

/** Original decorative strawberry botany, not a claim about the café's sourcing. */
export function Botanical({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 700 640" fill="none" aria-hidden="true">
      <defs>
        <g id={`${id}-leaf`} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M0 0C-45-17-96-73-83-139c50 7 96 66 83 139Z" />
          <path d="M0 0-74-125M-18-30l-30-9M-31-52l-36-14M-44-74l-30-12M-59-100l-19-9M-18-30l5-31M-32-53l4-34M-45-76l1-31" />
          <path d="m-6-9-11-3 1-10-12-2-1-12-12-1-1-12-12-3 1-13-10-4 1-13-9-7 2-12-7-9 3-15" />
        </g>
        <g
          id={`${id}-berry`}
          stroke="var(--sketch-accent, currentColor)"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M0 12c-27-25-58-6-49 24 9 29 35 57 49 67 14-10 40-38 49-67C58 6 27-13 0 12Z" />
          <path d="m0 14-23-17 19 5-3-22L4-3 23-13 14 7l21 1L11 20-1 14-17 8 5-16" />
          {[
            [-27, 29],
            [-9, 32],
            [14, 29],
            [31, 30],
            [-23, 47],
            [-3, 47],
            [20, 47],
            [-12, 64],
            [9, 64],
            [0, 81],
          ].map(([x, y], i) => (
            <path key={i} d={`m${x} ${y} -1 5`} />
          ))}
        </g>
        <g id={`${id}-flower`} stroke="var(--sketch-accent, currentColor)" strokeWidth="1.6">
          <path d="M0-9c-14-28-36-5-13 8-30 0-24 30-1 13-8 30 22 30 20 1 19 23 37 0 10-12 31-12 8-36-8-11Z" />
          <circle r="8" />
          <circle r="3" />
        </g>
      </defs>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M85 623c89-110 171-175 243-290 68-111 68-181 187-297M243 421c-83-71-87-159-140-228M309 361c93-42 183-36 279-8M366 266c-2-88-13-132-62-193M338 317c71-54 115-114 132-190M180 493c-41-52-84-58-128-67M268 397c-1-65 16-104 49-142" />
        <path d="M408 300c50-21 80-59 83-102M200 386c-38-32-78-45-120-42M290 206c-49-22-68-43-82-77" />
      </g>
      <use href={`#${id}-leaf`} transform="translate(237 413) rotate(-32) scale(1.1)" />
      <use href={`#${id}-leaf`} transform="translate(269 382) rotate(83) scale(1.2)" />
      <use href={`#${id}-leaf`} transform="translate(365 273) rotate(-10) scale(1.15)" />
      <use href={`#${id}-leaf`} transform="translate(379 249) rotate(92) scale(.95)" />
      <use href={`#${id}-leaf`} transform="translate(466 136) rotate(77) scale(.9)" />
      <use href={`#${id}-leaf`} transform="translate(135 514) rotate(18) scale(.85)" />
      <use href={`#${id}-leaf`} transform="translate(119 236) rotate(-40) scale(.78)" />
      <use href={`#${id}-leaf`} transform="translate(510 333) rotate(110) scale(.92)" />
      <use href={`#${id}-berry`} transform="translate(311 237) rotate(-15) scale(.95)" />
      <use href={`#${id}-berry`} transform="translate(513 352) rotate(18) scale(1.1)" />
      <use href={`#${id}-berry`} transform="translate(88 344) rotate(-24) scale(.73)" />
      <use href={`#${id}-flower`} transform="translate(506 50) rotate(12) scale(1.25)" />
      <use href={`#${id}-flower`} transform="translate(308 78) scale(.9)" />
      <use href={`#${id}-flower`} transform="translate(100 183) rotate(23)" />
      <use href={`#${id}-flower`} transform="translate(588 352) scale(.82)" />
      <use href={`#${id}-flower`} transform="translate(55 429) scale(.68)" />
    </svg>
  );
}
