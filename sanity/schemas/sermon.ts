import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'sermon',
  title: 'Sermon',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('Sermon title is required'),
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
      name: 'pastor',
      title: 'Pastor',
      type: 'string',
      description: 'e.g., "Pastor John Carter"',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
      description: 'YouTube or Vimeo URL',
    }),
    defineField({
      name: 'youtubeVideoId',
      title: 'YouTube Video ID',
      type: 'string',
      description: 'Alternatively, just the YouTube video ID',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      validation: (Rule) => Rule.required().error('Sermon date is required'),
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured Sermon',
      type: 'boolean',
      description: 'Show as latest sermon on homepage',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      pastor: 'pastor',
      date: 'date',
      media: 'image',
    },
    prepare({ title, pastor, date }) {
      return {
        title,
        subtitle: `${pastor || 'Unknown'} - ${date ? new Date(date).toLocaleDateString() : 'No date'}`,
      };
    },
  },
});
