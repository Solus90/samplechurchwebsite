import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'pageContent',
  title: 'Page Content',
  type: 'document',
  description: 'Content for specific website pages like About, Contact, Sermons, etc. Each page should have one content document.',
  fields: [
    defineField({
      name: 'page',
      title: 'Which Page?',
      type: 'string',
      description: 'IMPORTANT: Select which website page this content is for. Each page should only have ONE content document. If a page already has content, edit the existing document instead of creating a new one.',
      options: {
        list: [
          { title: 'About Page (/about)', value: 'about' },
          { title: 'Contact Page (/contact)', value: 'contact' },
          { title: 'Sermons Page (/sermons)', value: 'sermons' },
          { title: 'Ministries Page (/ministries)', value: 'ministries' },
          { title: 'Give Page (/give)', value: 'give' },
          { title: 'Blog Page (/blog)', value: 'blog' },
        ],
      },
      validation: (Rule) => Rule.required().error('Please select which page this content is for'),
    }),
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('Page title is required'),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Brief description shown at the top of the page',
    }),
    defineField({
      name: 'content',
      title: 'Main Content',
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
        },
      ],
    }),
    defineField({
      name: 'contactInfo',
      title: 'Contact Information (for Contact page)',
      type: 'object',
      fields: [
        defineField({
          name: 'address',
          title: 'Address',
          type: 'string',
        }),
        defineField({
          name: 'phone',
          title: 'Phone',
          type: 'string',
        }),
        defineField({
          name: 'email',
          title: 'Email',
          type: 'string',
        }),
        defineField({
          name: 'serviceTimes',
          title: 'Service Times',
          type: 'text',
        }),
      ],
    }),
  ],
  preview: {
    select: {
      page: 'page',
      title: 'title',
    },
    prepare({ page, title }) {
      return {
        title: title || `Page: ${page}`,
        subtitle: page ? `/${page}` : '',
      };
    },
  },
});
