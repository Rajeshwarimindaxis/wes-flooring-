'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  variant?: 'hero' | 'light';
  className?: string;
}

const ROUTE_LABELS: Record<string, string> = {
  about: 'About Us',
  'products-services': 'Products & Services',
  products: 'Products & Services',
  industries: 'Industries',
  projects: 'Gallery',
  contact: 'Contact Us',
  'certificates-awards': 'Certificate & Awards',
  'customer-reviews': 'Customer Reviews',
};

function formatSegment(segment: string): string {
  if (ROUTE_LABELS[segment]) {
    return ROUTE_LABELS[segment];
  }
  return segment
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export default function Breadcrumb({ items, variant = 'hero', className = '' }: BreadcrumbProps) {
  const pathname = usePathname();

  if (pathname === '/') {
    return null;
  }

  const resolvedItems: BreadcrumbItem[] = (() => {
    if (items && items.length > 0) {
      return items[0].href === '/' ? items : [{ label: 'Home', href: '/' }, ...items];
    }

    const segments = pathname.split('/').filter(Boolean);
    const trail: BreadcrumbItem[] = [{ label: 'Home', href: '/' }];

    segments.forEach((segment, idx) => {
      const isLast = idx === segments.length - 1;
      const href = segment === 'products' ? '/products-services' : `/${segments.slice(0, idx + 1).join('/')}`;
      trail.push({
        label: formatSegment(segment),
        href: isLast ? undefined : href,
      });
    });

    return trail;
  })();

  const isHero = variant === 'hero';

  return (
    <nav aria-label="Breadcrumb" className={`flex justify-center ${className}`}>
      <ol
        className={`inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-sm ${
          isHero
            ? 'bg-black/45 backdrop-blur-md border border-white/20 text-white'
            : 'bg-gray-100/90 border border-gray-200 text-gray-700'
        }`}
      >
        {resolvedItems.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === resolvedItems.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5 sm:gap-2">
              {index > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 flex-shrink-0 ${isHero ? 'text-white/60' : 'text-gray-400'}`}
                  aria-hidden="true"
                />
              )}

              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                    isHero
                      ? 'text-white/85 hover:text-[#ff7854]'
                      : 'text-gray-600 hover:text-[var(--primary)]'
                  }`}
                >
                  {isFirst && (
                    <Home
                      className={`w-3.5 h-3.5 flex-shrink-0 ${
                        isHero ? 'text-[#ff7854]' : 'text-[var(--primary)]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-semibold ${isHero ? 'text-white' : 'text-[var(--brand-dark)]'}`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
