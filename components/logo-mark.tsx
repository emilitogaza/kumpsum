import type { ComponentProps } from "react";

/** The Kumpan mark (three shapes), in currentColor. */
export function LogoMark(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 750 750"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M740 0H410C404.5 0 400 4.5 400 10V340C400 345.5 404.5 350 410 350C597.8 350 750 197.8 750 10C750 4.5 745.5 0 740 0Z" />
      <path d="M175 350C271.65 350 350 271.65 350 175C350 78.3502 271.65 0 175 0C78.3502 0 0 78.3502 0 175C0 271.65 78.3502 350 175 350Z" />
      <path d="M410 400H350H10C4.5 400 0 404.5 0 410C0 597.8 152.2 750 340 750H400H740C745.5 750 750 745.5 750 740C750 552.2 597.8 400 410 400Z" />
    </svg>
  );
}
