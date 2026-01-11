import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import client from '@/lib/sanity/client';
import { blogPostBySlugQuery, blogPostsQuery } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/client';
import PortableText from '@/components/PortableText';
import { getSiteSettings } from '@/lib/site-settings';
import ButtonWithColors from '@/components/ButtonWithColors';
import { extractHexColor } from '@/lib/color-utils';

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  author: string;
  authorImage?: any;
  excerpt?: string;
  content: any[];
  featuredImage?: any;
  publishedAt: string;
  categories?: string[];
  textColors?: {
    headingColor?: string;
    bodyColor?: string;
    secondaryTextColor?: string;
  };
  readMoreButtonColors?: {
    buttonColor?: string;
    buttonHoverColor?: string;
    buttonTextColor?: string;
  };
}

export async function generateStaticParams() {
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      const posts = await client.fetch(blogPostsQuery);
      return posts.map((post: BlogPost) => ({
        slug: post.slug.current,
      }));
    }
  } catch (error) {
    console.error('Error generating static params:', error);
  }
  return [];
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post: BlogPost | null = null;
  
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      post = await client.fetch(blogPostBySlugQuery, { slug });
    }
  } catch (error) {
    console.error('Error fetching blog post:', error);
  }

  if (!post) {
    notFound();
  }

  const settings = await getSiteSettings();

  return (
    <article className="container mx-auto px-4 py-20">
      <div className="mx-auto max-w-4xl">
        {/* Back to Blog */}
        <ButtonWithColors
          href="/blog"
          variant="text"
          size="sm"
          colorOverrides={post.readMoreButtonColors}
          defaultColor={settings.colors.primaryButton}
          defaultHoverColor={settings.colors.primaryButtonHover}
          className="mb-8 inline-flex items-center gap-2"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Blog
        </ButtonWithColors>

        {/* Categories */}
        {post.categories && post.categories.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {post.categories.map((category, index) => (
              <span
                key={index}
                className="rounded-full px-3 py-1 text-xs font-medium text-white"
                style={{ backgroundColor: 'var(--color-primary-button)' }}
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 
          className="mb-4 text-4xl font-bold md:text-5xl"
          style={{ color: extractHexColor(post.textColors?.headingColor) || settings.colors.textPrimary }}
        >
          {post.title}
        </h1>

        {/* Author and Date */}
        <div className="mb-8 flex items-center gap-4 border-b border-gray-200 pb-6">
          {post.authorImage && (
            <div className="relative h-12 w-12 overflow-hidden rounded-full">
              <Image
                src={urlFor(post.authorImage).width(100).height(100).url()}
                alt={post.author}
                width={100}
                height={100}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div>
            <p 
              className="font-semibold"
              style={{ color: extractHexColor(post.textColors?.headingColor) || settings.colors.textPrimary }}
            >
              {post.author}
            </p>
            <time
              dateTime={post.publishedAt}
              className="text-sm"
              style={{ color: extractHexColor(post.textColors?.secondaryTextColor) || settings.colors.textSecondary }}
            >
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>
        </div>

        {/* Featured Image */}
        {post.featuredImage && (
          <div className="mb-8 aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={urlFor(post.featuredImage).width(1200).height(675).url()}
              alt={post.title}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Excerpt */}
        {post.excerpt && (
          <p 
            className="mb-8 text-xl italic"
            style={{ color: extractHexColor(post.textColors?.secondaryTextColor) || settings.colors.textSecondary }}
          >
            {post.excerpt}
          </p>
        )}

        {/* Content */}
        {post.content && post.content.length > 0 ? (
          <PortableText 
            content={post.content} 
            textColors={post.textColors}
            siteColors={settings.colors}
          />
        ) : (
          <p style={{ color: extractHexColor(post.textColors?.secondaryTextColor) || settings.colors.textSecondary }}>
            Content coming soon...
          </p>
        )}

        {/* Back to Blog Footer */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <ButtonWithColors
            href="/blog"
            variant="text"
            colorOverrides={post.readMoreButtonColors}
            defaultColor={settings.colors.primaryButton}
            defaultHoverColor={settings.colors.primaryButtonHover}
            className="inline-flex items-center gap-2"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </ButtonWithColors>
        </div>
      </div>
    </article>
  );
}
