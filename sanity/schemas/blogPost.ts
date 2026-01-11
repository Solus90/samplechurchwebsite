import { defineField, defineType } from 'sanity';
import { buttonColorOverrideFields } from './buttonColorOverrides';
import { textColorOverrideFields } from './textColorOverrides';

export default defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('Blog post title is required'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('Slug is required. Click "Generate" after entering a title'),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      description: 'Pastor or author name (e.g., "Pastor John Carter")',
      validation: (Rule) => Rule.required().error('Author name is required'),
    }),
    defineField({
      name: 'authorImage',
      title: 'Author Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      description: 'Short summary shown on blog listing page',
      rows: 3,
      validation: (Rule) => Rule.max(200).warning('Excerpt should be under 200 characters'),
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        {
          type: 'block',
        },
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description: 'Important for SEO and accessibility',
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required().error('Blog post content is required'),
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Main image shown on blog listing and post page',
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Faith', value: 'faith' },
          { title: 'Ministry', value: 'ministry' },
          { title: 'Community', value: 'community' },
          { title: 'Inspiration', value: 'inspiration' },
          { title: 'Teaching', value: 'teaching' },
        ],
      },
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required().error('Published date is required'),
    }),
    defineField({
      name: 'isPublished',
      title: 'Publish This Post',
      type: 'boolean',
      description: 'Toggle to show/hide this post on the website',
      initialValue: false,
    }),
    defineField({
      name: 'textColors',
      title: 'Text Color Overrides',
      type: 'object',
      description: 'Customize text colors for this blog post (optional)',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: textColorOverrideFields,
    }),
    defineField({
      name: 'readMoreButtonColors',
      title: '"Read More" Button Color Overrides',
      type: 'object',
      description: 'Customize colors for the "Read More" button (optional)',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: buttonColorOverrideFields,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author',
      publishedAt: 'publishedAt',
      media: 'featuredImage',
    },
    prepare({ title, author, publishedAt }) {
      return {
        title,
        subtitle: `${author || 'Unknown'} - ${publishedAt ? new Date(publishedAt).toLocaleDateString() : 'No date'}`,
      };
    },
  },
  orderings: [
    {
      title: 'Published Date, Newest',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      title: 'Published Date, Oldest',
      name: 'publishedAtAsc',
      by: [{ field: 'publishedAt', direction: 'asc' }],
    },
  ],
});
