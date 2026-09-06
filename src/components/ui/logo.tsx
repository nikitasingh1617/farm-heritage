import { cn } from "@/lib/utils";
import logoMark from "@/assets/logo.png";

/**
 * Farm Heritage brand mark — the full client artwork (emblem, wordmark,
 * ribbon and service icons), shown in full with nothing cropped. The
 * source art sits on a white card, so it's given a light plate wherever it
 * lands on a dark surface (the footer, the transparent hero navbar) to stay
 * legible without ever touching or recolouring the logo itself.
 */
export function Logo({
  className,
  plate = true,
}: {
  className?: string;
  plate?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex aspect-square h-full shrink-0 items-center justify-center",
        plate && "rounded-2xl bg-ivory p-1 shadow-[0_1px_2px_rgb(0_0_0_/_0.06),0_4px_16px_rgb(0_0_0_/_0.08)] ring-1 ring-forest/6",
        className,
      )}
    >
      <img
        src={logoMark}
        alt="Farm Heritage Producer Company Limited"
        className="h-full w-full object-contain"
      />
    </span>
  );
}
