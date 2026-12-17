import { cn } from "@/lib/utils";

const RADII = [14, 26, 38, 50, 62, 74, 86, 98];

/**
 * Cercles concentriques de la marque : le faisceau d'un phare. Se place en
 * absolu dans un parent `relative overflow-hidden` ; le centre se règle avec
 * `left` / `top` via `className`.
 */
export function Rings({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 fill-none stroke-sky",
        className,
      )}
    >
      {RADII.map((radius, index) => (
        <circle
          key={radius}
          r={radius}
          strokeWidth={0.5}
          opacity={0.7 - index * 0.07}
        />
      ))}
    </svg>
  );
}
