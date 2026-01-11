import { defineField, defineType } from 'sanity';
import { buttonColorOverrideFields } from './buttonColorOverrides';
import { textColorOverrideFields } from './textColorOverrides';

export default defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  // This is a singleton document - only one homepage should exist
  // The structure tool will handle making it a single document to edit
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Main Heading',
          type: 'string',
          description: 'e.g., "Grow in Faith, Share His Love"',
          validation: (Rule) => Rule.required().error('Main Heading is required for the hero section'),
        }),
        defineField({
          name: 'textColors',
          title: 'Text Color Overrides',
          type: 'object',
          description: 'Customize text colors for this section (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: textColorOverrideFields,
        }),
        defineField({
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          description: 'e.g., "Join Us This Sunday"',
          initialValue: 'Join Us This Sunday',
        }),
        defineField({
          name: 'buttonLink',
          title: 'Button Link',
          type: 'string',
          description: 'e.g., "/contact"',
          initialValue: '/contact',
        }),
        defineField({
          name: 'buttonColors',
          title: 'Button Color Overrides',
          type: 'object',
          description: 'Customize colors for this button (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: buttonColorOverrideFields,
        }),
        defineField({
          name: 'backgroundImage',
          title: 'Background Image',
          type: 'image',
          options: {
            hotspot: true,
          },
        }),
      ],
    }),
    defineField({
      name: 'serviceTimes',
      title: 'Service Times Card',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          initialValue: 'Service Times',
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'string',
          initialValue: 'Sundays at 9 AM & 11 AM',
        }),
        defineField({
          name: 'textColors',
          title: 'Text Color Overrides',
          type: 'object',
          description: 'Customize text colors for this card (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: textColorOverrideFields,
        }),
        defineField({
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Learn More',
        }),
        defineField({
          name: 'buttonLink',
          title: 'Button Link',
          type: 'string',
          initialValue: '/about',
        }),
        defineField({
          name: 'buttonColors',
          title: 'Button Color Overrides',
          type: 'object',
          description: 'Customize colors for this button (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: buttonColorOverrideFields,
        }),
      ],
    }),
    defineField({
      name: 'getConnected',
      title: 'Get Connected Card',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          initialValue: 'Get Connected',
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'string',
          initialValue: 'Find a Group & Get Involved',
        }),
        defineField({
          name: 'textColors',
          title: 'Text Color Overrides',
          type: 'object',
          description: 'Customize text colors for this card (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: textColorOverrideFields,
        }),
        defineField({
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Learn More',
        }),
        defineField({
          name: 'buttonLink',
          title: 'Button Link',
          type: 'string',
          initialValue: '/ministries',
        }),
        defineField({
          name: 'buttonColors',
          title: 'Button Color Overrides',
          type: 'object',
          description: 'Customize colors for this button (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: buttonColorOverrideFields,
        }),
      ],
    }),
    defineField({
      name: 'liveStream',
      title: 'Live Stream Section',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          initialValue: 'Grace Community Church Live',
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          initialValue: 'Join us live every Sunday at 9 AM & 11 AM',
        }),
        defineField({
          name: 'youtubeVideoId',
          title: 'YouTube Video ID',
          type: 'string',
          description: 'The YouTube video ID (e.g., dQw4w9WgXcQ) or YouTube live stream ID',
        }),
        defineField({
          name: 'subtitle',
          title: 'Subtitle',
          type: 'text',
          initialValue: 'Experience our services live on YouTube and stay connected in real-time.',
        }),
        defineField({
          name: 'textColors',
          title: 'Text Color Overrides',
          type: 'object',
          description: 'Customize text colors for this section (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: textColorOverrideFields,
        }),
      ],
    }),
    defineField({
      name: 'planVisit',
      title: 'Plan a Visit Card',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          initialValue: 'Plan a Visit',
        }),
        defineField({
          name: 'subtitle',
          title: 'Subtitle',
          type: 'string',
          initialValue: 'What to Expect',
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
          name: 'textColors',
          title: 'Text Color Overrides',
          type: 'object',
          description: 'Customize text colors for this card (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: textColorOverrideFields,
        }),
        defineField({
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Learn More',
        }),
        defineField({
          name: 'buttonLink',
          title: 'Button Link',
          type: 'string',
          initialValue: '/about',
        }),
        defineField({
          name: 'buttonColors',
          title: 'Button Color Overrides',
          type: 'object',
          description: 'Customize colors for this button (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: buttonColorOverrideFields,
        }),
      ],
    }),
    defineField({
      name: 'latestSermon',
      title: 'Latest Sermon Card',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          initialValue: 'Latest Sermon',
        }),
        defineField({
          name: 'sermonTitle',
          title: 'Sermon Title',
          type: 'string',
          initialValue: 'Walking in His Light',
        }),
        defineField({
          name: 'pastor',
          title: 'Pastor Name',
          type: 'string',
          initialValue: 'By Pastor John Carter',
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
          name: 'textColors',
          title: 'Text Color Overrides',
          type: 'object',
          description: 'Customize text colors for this card (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: textColorOverrideFields,
        }),
        defineField({
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Watch Now',
        }),
        defineField({
          name: 'buttonLink',
          title: 'Button Link',
          type: 'string',
          initialValue: '/sermons',
        }),
        defineField({
          name: 'buttonColors',
          title: 'Button Color Overrides',
          type: 'object',
          description: 'Customize colors for this button (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: buttonColorOverrideFields,
        }),
      ],
    }),
    defineField({
      name: 'upcomingEvents',
      title: 'Upcoming Events Card',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          initialValue: 'Upcoming Events',
        }),
        defineField({
          name: 'subtitle',
          title: 'Subtitle',
          type: 'string',
          initialValue: 'Upcoming Events',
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
          name: 'textColors',
          title: 'Text Color Overrides',
          type: 'object',
          description: 'Customize text colors for this card (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: textColorOverrideFields,
        }),
        defineField({
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          initialValue: 'View All Events',
        }),
        defineField({
          name: 'buttonLink',
          title: 'Button Link',
          type: 'string',
          initialValue: '/events',
        }),
        defineField({
          name: 'buttonColors',
          title: 'Button Color Overrides',
          type: 'object',
          description: 'Customize colors for this button (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: buttonColorOverrideFields,
        }),
      ],
    }),
    defineField({
      name: 'welcomeMessage',
      title: 'Welcome Message Section',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          initialValue: 'Welcome to Grace Community Church',
        }),
        defineField({
          name: 'content',
          title: 'Content',
          type: 'text',
          description: 'The welcome message text',
        }),
        defineField({
          name: 'textColors',
          title: 'Text Color Overrides',
          type: 'object',
          description: 'Customize text colors for this section (optional)',
          options: {
            collapsible: true,
            collapsed: true,
          },
          fields: textColorOverrideFields,
        }),
      ],
    }),
    defineField({
      name: 'colorOverrides',
      title: 'Color Overrides (Optional)',
      type: 'object',
      description: 'Override default colors for the homepage. Leave empty to use site defaults.',
      fields: [
        defineField({
          name: 'buttonColor',
          title: 'Button Color',
          type: 'string',
          description: 'Override button color for homepage (e.g., #b8860b)',
          validation: (Rule) => Rule.regex(/^#[0-9A-Fa-f]{6}$/).error('Please enter a valid hex color (e.g., #b8860b)'),
        }),
        defineField({
          name: 'buttonHoverColor',
          title: 'Button Hover Color',
          type: 'string',
          description: 'Override button hover color (e.g., #9a7209)',
          validation: (Rule) => Rule.regex(/^#[0-9A-Fa-f]{6}$/).error('Please enter a valid hex color'),
        }),
        defineField({
          name: 'textColor',
          title: 'Text Color',
          type: 'string',
          description: 'Override text color for homepage (e.g., #2c2c2c)',
          validation: (Rule) => Rule.regex(/^#[0-9A-Fa-f]{6}$/).error('Please enter a valid hex color'),
        }),
        defineField({
          name: 'secondaryTextColor',
          title: 'Secondary Text Color',
          type: 'string',
          description: 'Override secondary text color (e.g., #6b7280)',
          validation: (Rule) => Rule.regex(/^#[0-9A-Fa-f]{6}$/).error('Please enter a valid hex color'),
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Homepage Content',
        subtitle: 'Edit the main homepage of your website',
      };
    },
  },
});
