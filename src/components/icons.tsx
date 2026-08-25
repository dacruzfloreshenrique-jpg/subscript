import type { SVGProps } from "react";
import type { SubscriptionCategory } from "../types/subscription";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 18, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export const DropletIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.5c3.6 4.5 6 7.7 6 10.6a6 6 0 1 1-12 0c0-2.9 2.4-6.1 6-10.6z" />
  </svg>
);

export const DropletSolidIcon = ({ size = 22, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
    <path
      d="M12 2.6c3.9 4.9 6.5 8.4 6.5 11.5a6.5 6.5 0 1 1-13 0c0-3.1 2.6-6.6 6.5-11.5z"
      fill="currentColor"
    />
    <path d="M8.6 14.6a3.5 3.5 0 0 0 2.5 3.4" stroke="#0b1810" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const PlusIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const PencilIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17l-1 3z" />
    <path d="M13.5 6.5l3 3" />
  </svg>
);

export const TrashIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
  </svg>
);

export const XIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const MenuIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const ArrowDownIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 4v16m0 0l-6-6m6 6l6-6" />
  </svg>
);

export const LockIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const ShareIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3v13m0-13L8 7m4-4l4 4" />
    <path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export const CopyIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </svg>
);

export const ScissorsIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="6.5" cy="6.5" r="2.5" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <path d="M8.7 8.2L20 19M8.7 15.8L20 5" />
  </svg>
);

export const SparkIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z" />
  </svg>
);

/* ------- category glyphs (simple, stroke-based) ------- */

const CATEGORY_PATHS: Record<SubscriptionCategory, React.ReactNode> = {
  entertainment: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </>
  ),
  software: (
    <>
      <path d="M8 9l-3.5 3L8 15M16 9l3.5 3L16 15M13 7l-2 10" />
    </>
  ),
  productivity: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </>
  ),
  fitness: (
    <>
      <path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11" />
    </>
  ),
  education: (
    <>
      <path d="M12 4L2.5 8.5 12 13l9.5-4.5L12 4z" />
      <path d="M6.5 10.8V16c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-5.2M21.5 8.5V14" />
    </>
  ),
  shopping: (
    <>
      <path d="M5 8h14l-1.2 12H6.2L5 8z" />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
    </>
  ),
  news: (
    <>
      <path d="M4 5h13a2 2 0 0 1 2 2v11a2 2 0 0 0 2-2V8" />
      <path d="M4 5v13a2 2 0 0 0 2 2h13M8 9h5M8 13h7M8 16.5h7" />
    </>
  ),
  gaming: (
    <>
      <path d="M6.5 7h11a4.5 4.5 0 0 1 4.4 5.4l-.7 3.6a2.6 2.6 0 0 1-4.5 1.2L15 15H9l-1.7 2.2a2.6 2.6 0 0 1-4.5-1.2l-.7-3.6A4.5 4.5 0 0 1 6.5 7z" />
      <path d="M8 10.5v2M7 11.5h2M15.5 10.7h.01M17.5 12.3h.01" />
    </>
  ),
  "cloud-storage": (
    <>
      <path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 8.6 4.3 4.3 0 0 1 17.5 18H7z" />
    </>
  ),
  other: (
    <>
      <circle cx="5.5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="18.5" cy="12" r="1" />
    </>
  ),
};

export function CategoryIcon({
  category,
  size,
  ...props
}: IconProps & { category: SubscriptionCategory }) {
  return <svg {...base({ size, ...props })}>{CATEGORY_PATHS[category] ?? CATEGORY_PATHS.other}</svg>;
}
