import type { ReactNode } from 'react';

export type BenefitIconName =
  | 'reinforcement'
  | 'cohesion'
  | 'crack-control'
  | 'corrosion'
  | 'durability'
  | 'finish'
  | 'construction'
  | 'lightweight';

const icons: Record<BenefitIconName, ReactNode> = {
  reinforcement: (
    <>
      <path d="m20 4 14 8v16l-14 8-14-8V12l14-8Z" />
      <path d="m6 12 14 8 14-8M20 20v16" />
    </>
  ),
  cohesion: (
    <>
      <circle cx="9" cy="20" r="4" />
      <circle cx="31" cy="12" r="4" />
      <circle cx="31" cy="28" r="4" />
      <path d="m13 19 14-6m-14 8 14 6" />
    </>
  ),
  'crack-control': <path d="M21 4v9l-6 4 8 4-6 5 4 2v8" />,
  corrosion: (
    <>
      <path d="M20 4 33 9v10c0 8-6 13-13 17C13 32 7 27 7 19V9l13-5Z" />
      <path d="m14 20 4 4 8-9" />
    </>
  ),
  durability: (
    <>
      <circle cx="20" cy="20" r="15" />
      <path d="M20 11v9l6 4" />
    </>
  ),
  finish: (
    <>
      <path d="M6 13h28M9 20h22M12 27h16" />
      <path d="m15 8 5-4 5 4" />
    </>
  ),
  construction: (
    <>
      <path d="M5 20h19m0 0-7-7m7 7-7 7" />
      <path d="M27 12h8M27 28h8" />
    </>
  ),
  lightweight: (
    <>
      <path d="M34 6C22 5 10 10 8 22c-1 7 3 11 10 10C30 30 35 18 34 6Z" />
      <path d="M8 32c7-9 14-15 24-22m-14 13-1-7m8 2-1-6" />
    </>
  ),
};

export default function BenefitIcon({ name }: { name: BenefitIconName }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
