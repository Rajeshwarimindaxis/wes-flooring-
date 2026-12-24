// c:\Users\shind_\Downloads\DWI\flooring-site\src\app\products\[slug]\layout.tsx
import type { ReactNode } from 'react';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: 'self-leveling-epoxy-flooring-system' },
    { slug: 'decorative-flooring-system' },
    { slug: 'epoxy-resurfacing-floor-repair' },
    { slug: 'pu-concrete-flooring' },
    { slug: 'antistatic-flooring-system' },
    { slug: 'micro-topping' },
    { slug: 'industrial-commercial-wall-coating' },
    { slug: 'sealant-application-services' },
    { slug: 'waterproofing' },
    { slug: 'sinage-marking' },
    { slug: 'epu-flooring-system' },
    { slug: 'pu-dust-proof-staircase-coating' },
    { slug: 'pu-car-park-coating' },
    { slug: 'pu-waterproof-coating' },
    { slug: 'food-grade-epoxy-flooring' },
    { slug: 'densification-polished-concrete' },
    { slug: 'cementious-self-leveling-underlay' },
  ];
}

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}