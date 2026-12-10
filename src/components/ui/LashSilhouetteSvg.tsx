import React from "react";
import type { ServiceItem } from "@/content/business";

type SilhouetteKey = NonNullable<ServiceItem["silhouetteKey"]>;

interface LashSilhouetteSvgProps {
  variant: SilhouetteKey;
  className?: string;
}

/**
 * Custom drawn vector Lash & Nail curve specimens inspired directly by the Chika Eyelash logo sweep.
 * Lets visitors visually feel the difference between Natural, Cat Eyes, Doll, W Lash, Anime spikes, and Russian volume.
 */
export function LashSilhouetteSvg({
  variant,
  className = "w-full h-36",
}: LashSilhouetteSvgProps) {
  // Base eyelid arc
  const lidPath = "M 32 106 Q 160 54 288 102";

  const renderStrands = () => {
    switch (variant) {
      case "natural":
        return (
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            <path d="M 52 99 Q 46 80 40 70" strokeWidth="1.7" />
            <path d="M 74 92 Q 70 70 65 57" strokeWidth="1.8" />
            <path d="M 98 85 Q 96 61 93 46" strokeWidth="1.9" />
            <path d="M 124 80 Q 124 54 123 39" strokeWidth="2" />
            <path d="M 152 78 Q 154 51 156 36" strokeWidth="2" />
            <path d="M 180 79 Q 185 53 190 38" strokeWidth="2" />
            <path d="M 208 83 Q 216 58 224 44" strokeWidth="1.9" />
            <path d="M 234 89 Q 245 66 256 54" strokeWidth="1.8" />
            <path d="M 260 96 Q 273 77 284 67" strokeWidth="1.6" />
          </g>
        );
      case "doll":
        return (
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            <path d="M 50 100 Q 45 83 41 74" strokeWidth="1.8" />
            <path d="M 72 92 Q 68 68 65 54" strokeWidth="2" />
            <path d="M 96 85 Q 93 52 92 33" strokeWidth="2.2" />
            <path d="M 120 80 Q 119 42 119 20" strokeWidth="2.4" />
            <path d="M 146 78 Q 146 38 147 16" strokeWidth="2.5" />
            <path d="M 172 78 Q 174 39 176 17" strokeWidth="2.5" />
            <path d="M 198 81 Q 202 45 206 23" strokeWidth="2.3" />
            <path d="M 224 86 Q 230 58 237 40" strokeWidth="2.1" />
            <path d="M 250 93 Q 258 72 266 60" strokeWidth="1.9" />
            <path d="M 270 98 Q 278 83 285 75" strokeWidth="1.7" />
          </g>
        );
      case "cat":
        return (
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            <path d="M 54 99 Q 51 86 48 79" strokeWidth="1.6" />
            <path d="M 78 91 Q 76 74 74 65" strokeWidth="1.8" />
            <path d="M 104 84 Q 105 64 106 52" strokeWidth="2" />
            <path d="M 132 79 Q 136 56 141 42" strokeWidth="2.1" />
            <path d="M 160 78 Q 168 51 177 35" strokeWidth="2.3" />
            <path d="M 188 80 Q 201 48 215 29" strokeWidth="2.5" />
            <path d="M 214 84 Q 232 49 252 26" strokeWidth="2.6" />
            <path d="M 240 90 Q 263 54 288 28" strokeWidth="2.7" />
            <path d="M 264 97 Q 288 65 310 42" strokeWidth="2.5" />
          </g>
        );
      case "wispy":
        return (
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            <path d="M 52 99 Q 45 78 39 67" strokeWidth="1.7" />
            <path d="M 66 95 Q 64 81 62 72" strokeWidth="1.5" />
            <path d="M 84 89 Q 79 58 76 39" strokeWidth="2.3" />
            <path d="M 102 84 Q 103 66 102 55" strokeWidth="1.6" />
            <path d="M 122 80 Q 120 46 118 24" strokeWidth="2.4" />
            <path d="M 142 78 Q 145 59 147 48" strokeWidth="1.6" />
            <path d="M 164 78 Q 168 42 172 20" strokeWidth="2.5" />
            <path d="M 184 80 Q 190 60 195 49" strokeWidth="1.6" />
            <path d="M 206 83 Q 216 48 226 27" strokeWidth="2.4" />
            <path d="M 228 87 Q 237 68 245 57" strokeWidth="1.6" />
            <path d="M 250 93 Q 266 61 282 42" strokeWidth="2.3" />
          </g>
        );
      case "w-lash":
        return (
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            {[64, 96, 128, 160, 192, 224, 254].map((x, idx) => {
              const yMap = [95, 85, 79, 78, 80, 86, 94];
              const y = yMap[idx];
              const topY = [58, 44, 35, 32, 36, 44, 56][idx];
              const tilt = (idx - 3) * 4;
              return (
                <g key={x} strokeWidth="1.75">
                  <path d={`M ${x} ${y} Q ${x - 6 + tilt} ${y - 20} ${x - 11 + tilt} ${topY}`} />
                  <path d={`M ${x} ${y} Q ${x + tilt} ${y - 22} ${x + tilt} ${topY - 3}`} />
                  <path d={`M ${x} ${y} Q ${x + 6 + tilt} ${y - 20} ${x + 11 + tilt} ${topY}`} />
                </g>
              );
            })}
          </g>
        );
      case "anime":
        return (
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            {/* Sharp converged Anime peaks with delicate base under-lashes */}
            <path d="M 56 98 L 46 62 L 66 94" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M 80 91 L 78 72" strokeWidth="1.4" />
            <path d="M 98 85 L 94 34 L 112 82" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 126 79 L 126 60" strokeWidth="1.4" />
            <path d="M 146 78 L 150 18 L 164 78" strokeWidth="2.7" strokeLinejoin="round" />
            <path d="M 180 79 L 184 59" strokeWidth="1.4" />
            <path d="M 198 81 L 212 24 L 216 85" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M 232 88 L 240 69" strokeWidth="1.4" />
            <path d="M 248 92 L 274 42 L 264 97" strokeWidth="2.3" strokeLinejoin="round" />
          </g>
        );
      case "russian":
        return (
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            {[54, 78, 102, 126, 150, 174, 198, 222, 246, 268].map((x, idx) => {
              const yMap = [99, 91, 84, 80, 78, 78, 81, 86, 92, 98];
              const y = yMap[idx];
              const h = [30, 40, 48, 54, 57, 57, 54, 48, 41, 32][idx];
              const fanTilt = (idx - 4.5) * 3.2;
              return (
                <g key={x} strokeWidth="1.55">
                  <path d={`M ${x} ${y} Q ${x - 8 + fanTilt} ${y - h * 0.6} ${x - 13 + fanTilt} ${y - h}`} />
                  <path d={`M ${x} ${y} Q ${x - 3 + fanTilt} ${y - h * 0.65} ${x - 4 + fanTilt} ${y - h - 3}`} />
                  <path d={`M ${x} ${y} Q ${x + 3 + fanTilt} ${y - h * 0.65} ${x + 4 + fanTilt} ${y - h - 3}`} />
                  <path d={`M ${x} ${y} Q ${x + 8 + fanTilt} ${y - h * 0.6} ${x + 13 + fanTilt} ${y - h}`} />
                </g>
              );
            })}
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg
      viewBox="0 0 320 132"
      className={className}
      role="img"
      aria-hidden="true"
    >
      {/* Subtle blush heart-inspired accent dot echoing the Chika logo */}
      <circle cx="286" cy="28" r="6" fill="#E8B4BC" />
      {renderStrands()}
      <path
        d={lidPath}
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
