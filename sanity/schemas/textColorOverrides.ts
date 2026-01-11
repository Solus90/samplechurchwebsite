import { defineField } from 'sanity';
import { SimpleColorInput } from '../components/SimpleColorInput';

// Reusable text color override fields
export const textColorOverrideFields = [
  defineField({
    name: 'headingColor',
    title: 'Heading/Title Color',
    type: 'color',
    description: 'Override heading/title text color. Leave empty to use site default.',
    options: {
      disableAlpha: true,
    },
    components: {
      input: SimpleColorInput,
    },
  }),
  defineField({
    name: 'bodyColor',
    title: 'Body Text Color',
    type: 'color',
    description: 'Override body text color. Leave empty to use site default.',
    options: {
      disableAlpha: true,
    },
    components: {
      input: SimpleColorInput,
    },
  }),
  defineField({
    name: 'secondaryTextColor',
    title: 'Secondary Text Color',
    type: 'color',
    description: 'Override secondary/description text color. Leave empty to use site default.',
    options: {
      disableAlpha: true,
    },
    components: {
      input: SimpleColorInput,
    },
  }),
];
