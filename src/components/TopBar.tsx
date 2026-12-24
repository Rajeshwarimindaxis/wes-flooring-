import { Mail, Phone } from 'lucide-react';
import { SITE_CONTACT, SOCIAL_ACCOUNTS } from '@/lib/siteConfig';

export default function TopBar() {
  return (
    <div className="bg-[var(--primary)] text-white border-b border-[var(--primary-dark)]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        {/* Email & Phone */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="inline-flex items-center gap-1.5 hover:text-white/85 transition-colors font-medium"
          >
            <Mail className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{SITE_CONTACT.email}</span>
          </a>
          <span className="hidden sm:inline text-white/50">|</span>
          <a
            href={`tel:${SITE_CONTACT.phoneRaw}`}
            className="inline-flex items-center gap-1.5 hover:text-white/85 transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{SITE_CONTACT.phoneDisplay}</span>
          </a>
        </div>

        {/* Linked Social Icons */}
        <div className="flex items-center gap-2 ml-auto">
          {SOCIAL_ACCOUNTS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow us on ${social.name}`}
              title={social.name}
              className="p-1.5 rounded-full bg-white/15 hover:bg-[var(--brand-dark)] text-white transition-all duration-200 hover:scale-110"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d={social.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

