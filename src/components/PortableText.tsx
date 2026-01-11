import { PortableText as SanityPortableText } from '@portabletext/react';
import type { PortableTextBlock } from '@sanity/types';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity/client';
import { extractHexColor } from '@/lib/color-utils';

interface PortableTextProps {
  content: PortableTextBlock[] | null | undefined;
  textColors?: {
    headingColor?: any; // Can be string or {hex: string}
    bodyColor?: any;
    secondaryTextColor?: any;
  };
  siteColors?: {
    textPrimary: string;
    textSecondary: string;
    primaryButton: string;
  };
}

const components = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset?._ref) {
        return null;
      }
      return (
        <div className="my-8">
          <Image
            src={urlFor(value).width(1200).url()}
            alt={value.alt || 'Blog image'}
            width={1200}
            height={675}
            className="w-full h-auto rounded-lg"
          />
          {value.alt && (
            <p className="mt-2 text-center text-sm italic" style={{ color: 'var(--color-text-secondary)' }}>
              {value.alt}
            </p>
          )}
        </div>
      );
    },
  },
  block: {
    h1: ({ children }: any) => (
      <h1 className="mb-4 mt-8 text-4xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="mb-3 mt-6 text-3xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="mb-2 mt-4 text-2xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
        {children}
      </h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="mb-2 mt-3 text-xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
        {children}
      </h4>
    ),
    normal: ({ children }: any) => (
      <p className="mb-4 leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>
        {children}
      </p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote
        className="my-4 border-l-4 pl-4 italic"
        style={{
          borderColor: 'var(--color-primary-button)',
          color: 'var(--color-text-secondary)',
        }}
      >
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="mb-4 ml-6 list-disc space-y-2" style={{ color: 'var(--color-text-primary)' }}>
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="mb-4 ml-6 list-decimal space-y-2" style={{ color: 'var(--color-text-primary)' }}>
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }: any) => <em className="italic">{children}</em>,
    link: ({ value, children }: any) => {
      const target = value?.href?.startsWith('http') ? '_blank' : undefined;
      return (
        <a
          href={value?.href}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
          className="link-button underline transition-colors hover:opacity-80"
          style={{ color: 'var(--color-primary-button)' }}
        >
          {children}
        </a>
      );
    },
  },
};

export default function PortableText({ content, textColors, siteColors }: PortableTextProps) {
  if (!content) return null;
  
  const headingColor = extractHexColor(textColors?.headingColor) || siteColors?.textPrimary || '#2c2c2c';
  const bodyColor = extractHexColor(textColors?.bodyColor) || siteColors?.textPrimary || '#2c2c2c';
  const secondaryColor = extractHexColor(textColors?.secondaryTextColor) || siteColors?.textSecondary || '#6b7280';
  const primaryButton = siteColors?.primaryButton || '#b8860b';

  const customComponents = {
    ...components,
    block: {
      ...components.block,
      h1: ({ children }: any) => (
        <h1 className="mb-4 mt-8 text-4xl font-bold" style={{ color: headingColor }}>
          {children}
        </h1>
      ),
      h2: ({ children }: any) => (
        <h2 className="mb-3 mt-6 text-3xl font-bold" style={{ color: headingColor }}>
          {children}
        </h2>
      ),
      h3: ({ children }: any) => (
        <h3 className="mb-2 mt-4 text-2xl font-semibold" style={{ color: headingColor }}>
          {children}
        </h3>
      ),
      h4: ({ children }: any) => (
        <h4 className="mb-2 mt-3 text-xl font-semibold" style={{ color: headingColor }}>
          {children}
        </h4>
      ),
      normal: ({ children }: any) => (
        <p className="mb-4 leading-relaxed" style={{ color: bodyColor }}>
          {children}
        </p>
      ),
      blockquote: ({ children }: any) => (
        <blockquote
          className="my-4 border-l-4 pl-4 italic"
          style={{
            borderColor: primaryButton,
            color: secondaryColor,
          }}
        >
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }: any) => (
        <ul className="mb-4 ml-6 list-disc space-y-2" style={{ color: bodyColor }}>
          {children}
        </ul>
      ),
      number: ({ children }: any) => (
        <ol className="mb-4 ml-6 list-decimal space-y-2" style={{ color: bodyColor }}>
          {children}
        </ol>
      ),
    },
  };

  return (
    <div className="prose prose-lg max-w-none">
      <SanityPortableText value={content} components={customComponents} />
    </div>
  );
}
