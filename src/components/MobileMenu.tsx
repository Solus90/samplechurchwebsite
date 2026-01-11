'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 transition-colors hover:opacity-80"
        style={{ color: 'var(--color-text-secondary)' }}
        aria-label="Toggle menu"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-16 border-b bg-white shadow-lg">
          <nav className="flex flex-col p-4 space-y-4">
            <Link
              href="/"
              className="text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--color-text-secondary)' }}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--color-text-secondary)' }}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/sermons"
              className="text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--color-text-secondary)' }}
              onClick={() => setIsOpen(false)}
            >
              Sermons
            </Link>
            <Link
              href="/ministries"
              className="text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--color-text-secondary)' }}
              onClick={() => setIsOpen(false)}
            >
              Ministries
            </Link>
          <Link
            href="/events"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
            onClick={() => setIsOpen(false)}
          >
            Events
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
            onClick={() => setIsOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--color-text-secondary)' }}
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/give"
            className="mt-4 rounded-lg px-4 py-2 text-center text-sm font-medium text-white transition-colors"
            style={{ backgroundColor: 'var(--color-primary-button)' }}
            onClick={() => setIsOpen(false)}
          >
            Give
          </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
