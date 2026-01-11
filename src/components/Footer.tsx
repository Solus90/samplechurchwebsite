import Link from 'next/link';
import Image from 'next/image';
import { getSiteSettings } from '@/lib/site-settings';
import { urlFor } from '@/lib/sanity/client';

export default async function Footer() {
  const settings = await getSiteSettings();
  const siteName = settings.siteName || 'GRACE COMMUNITY CHURCH';

  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              {settings.logo && settings.logo.asset?._ref ? (
                <Image
                  src={urlFor(settings.logo).width(32).height(32).url()}
                  alt={settings.logo.alt || 'Logo'}
                  width={32}
                  height={32}
                  className="h-6 w-6 object-contain"
                />
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  style={{ color: 'var(--color-primary-button)' }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 2v20M12 2L2 7l10 5 10-5-10-5z"
                  />
                </svg>
              )}
              <h3 className="text-lg font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                {siteName}
              </h3>
            </div>
            <p className="text-sm whitespace-pre-line" style={{ color: 'var(--color-text-secondary)' }}>
              {settings.footer.description}
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:opacity-80"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/sermons"
                  className="transition-colors hover:opacity-80"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Sermons
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="transition-colors hover:opacity-80"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="transition-colors hover:opacity-80"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:opacity-80"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              Connect
            </h3>
            <p className="mb-2 text-sm whitespace-pre-line" style={{ color: 'var(--color-text-secondary)' }}>
              {settings.footer.serviceTimes}
            </p>
            <p className="text-sm whitespace-pre-line" style={{ color: 'var(--color-text-secondary)' }}>
              {settings.footer.address}
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          <p>&copy; {new Date().getFullYear()} {settings.title || siteName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
