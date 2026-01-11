import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from './MobileMenu';
import { getSiteSettings } from '@/lib/site-settings';
import { urlFor } from '@/lib/sanity/client';

export default async function Header() {
  const settings = await getSiteSettings();
  const siteName = settings.siteName || 'GRACE COMMUNITY CHURCH';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 relative">
        <Link href="/" className="flex items-center gap-2">
          {settings.logo && settings.logo.asset?._ref ? (
            <Image
              src={urlFor(settings.logo).width(32).height(32).url()}
              alt={settings.logo.alt || 'Logo'}
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
          ) : (
            <svg
              className="h-8 w-8"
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
          <span className="text-lg md:text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
            {siteName}
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            About
          </Link>
          <Link
            href="/sermons"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Sermons
          </Link>
          <Link
            href="/ministries"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Ministries
          </Link>
          <Link
            href="/events"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Events
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Contact
          </Link>
          <Link
            href="/give"
            className="give-button rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors"
            style={{ backgroundColor: 'var(--color-primary-button)' }}
          >
            Give
          </Link>
        </div>
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
