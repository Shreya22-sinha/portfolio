import { useId } from "react";

/** Monogram: Archivo ExtraBold "S" on a sky-to-navy blue tile. Same drawing as app/icon.svg. */
export const S_PATH =
  "M20.28 30.66Q18.34 30.66 16.63 30.32Q14.91 29.98 13.61 29.2Q12.3 28.41 11.55 27.14Q10.8 25.87 10.8 24Q10.8 23.88 10.8 23.73Q10.8 23.59 10.83 23.5L16.02 23.5Q16.02 23.59 16.01 23.72Q15.99 23.86 15.99 23.95Q15.99 24.91 16.49 25.49Q16.98 26.07 17.88 26.33Q18.78 26.59 19.98 26.59Q20.64 26.59 21.21 26.52Q21.78 26.46 22.23 26.32Q22.68 26.16 23.03 25.94Q23.38 25.71 23.54 25.4Q23.7 25.09 23.7 24.66Q23.7 23.98 23.18 23.52Q22.66 23.07 21.77 22.77Q20.88 22.48 19.77 22.2Q18.66 21.94 17.46 21.63Q16.27 21.34 15.15 20.88Q14.04 20.44 13.16 19.75Q12.27 19.05 11.75 18.02Q11.22 16.98 11.22 15.52Q11.22 13.89 11.91 12.71Q12.61 11.53 13.82 10.78Q15.04 10.03 16.63 9.68Q18.21 9.34 20.02 9.34Q21.78 9.34 23.33 9.7Q24.88 10.05 26.07 10.82Q27.27 11.59 27.95 12.74Q28.63 13.89 28.65 15.52L28.65 15.88L23.49 15.88L23.49 15.67Q23.49 14.97 23.12 14.45Q22.74 13.93 21.99 13.61Q21.24 13.3 20.13 13.3Q19.02 13.3 18.26 13.5Q17.49 13.71 17.09 14.11Q16.68 14.5 16.68 15.04Q16.68 15.7 17.21 16.12Q17.73 16.54 18.63 16.84Q19.53 17.13 20.64 17.39Q21.75 17.64 22.94 17.93Q24.13 18.21 25.23 18.65Q26.34 19.09 27.24 19.76Q28.14 20.44 28.67 21.43Q29.2 22.41 29.2 23.82Q29.2 26.29 28.04 27.79Q26.88 29.29 24.86 29.98Q22.84 30.66 20.28 30.66Z";

export default function Logo({ size = 36 }: { size?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className="shrink-0 drop-shadow-[0_4px_14px_rgba(90,170,255,0.4)]">
      <defs>
        <linearGradient id={`lg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fd0ff" />
          <stop offset="0.55" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id={`hl-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill={`url(#lg-${id})`} />
      <rect width="40" height="40" rx="12" fill={`url(#hl-${id})`} />
      <path d={S_PATH} fill="#f5faff" />
      <circle cx="31.5" cy="8.5" r="2.2" fill="#c4f1ff" />
    </svg>
  );
}
