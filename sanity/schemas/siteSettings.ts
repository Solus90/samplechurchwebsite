import { defineField, defineType } from 'sanity';
import { SimpleColorInput } from '../components/SimpleColorInput';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  description: 'Global site settings including site name, logo, colors, and footer content. Only one settings document should exist.',
  fields: [
    defineField({
      name: 'title',
      title: 'Site Title',
      type: 'string',
      description: 'The main site title (used in browser tab)',
      initialValue: 'Grace Community Church',
    }),
    defineField({
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      description: 'Site name displayed in navbar and footer (leave empty to use Site Title)',
      initialValue: 'GRACE COMMUNITY CHURCH',
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      description: 'Logo displayed in navbar and footer (leave empty to use default icon)',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'description',
      title: 'Site Description',
      type: 'text',
      description: 'Brief description for SEO',
    }),
    defineField({
      name: 'colors',
      title: 'Theme Colors',
      type: 'object',
      fields: [
        defineField({
          name: 'primaryButton',
          title: 'Primary Button Color',
          type: 'color',
          description: 'Color for main action buttons',
          options: {
            disableAlpha: true,
          },
          initialValue: {
            hex: '#b8860b',
          },
          components: {
            input: SimpleColorInput,
          },
        }),
        defineField({
          name: 'primaryButtonHover',
          title: 'Primary Button Hover Color',
          type: 'color',
          description: 'Color when hovering over primary buttons',
          options: {
            disableAlpha: true,
          },
          initialValue: {
            hex: '#9a7209',
          },
          components: {
            input: SimpleColorInput,
          },
        }),
        defineField({
          name: 'textPrimary',
          title: 'Primary Text Color',
          type: 'color',
          description: 'Main text color',
          options: {
            disableAlpha: true,
          },
          initialValue: {
            hex: '#2c2c2c',
          },
          components: {
            input: SimpleColorInput,
          },
        }),
        defineField({
          name: 'textSecondary',
          title: 'Secondary Text Color',
          type: 'color',
          description: 'Secondary/lighter text color',
          options: {
            disableAlpha: true,
          },
          initialValue: {
            hex: '#6b7280',
          },
          components: {
            input: SimpleColorInput,
          },
        }),
        defineField({
          name: 'background',
          title: 'Background Color',
          type: 'color',
          description: 'Main background color',
          options: {
            disableAlpha: true,
          },
          initialValue: {
            hex: '#ffffff',
          },
          components: {
            input: SimpleColorInput,
          },
        }),
      ],
    }),
    defineField({
      name: 'footer',
      title: 'Footer Settings',
      type: 'object',
      fields: [
        defineField({
          name: 'description',
          title: 'Footer Description',
          type: 'text',
          description: 'Brief description shown in the footer',
          initialValue: 'A welcoming community of faith, hope, and love.',
        }),
        defineField({
          name: 'address',
          title: 'Address',
          type: 'text',
          description: 'Physical address',
          initialValue: '123 Church Street\nCity, State 12345',
        }),
        defineField({
          name: 'serviceTimes',
          title: 'Service Times',
          type: 'string',
          description: 'Service times displayed in footer',
          initialValue: 'Join us for worship every Sunday at 9 AM & 11 AM',
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Site Settings',
        subtitle: 'Global website settings and branding',
      };
    },
  },
});
