import { defineField } from 'sanity';
import { SimpleColorInput } from '../components/SimpleColorInput';

// Reusable button color override fields
export const buttonColorOverrideFields = [
  defineField({
    name: 'buttonColor',
    title: 'Button Color',
    type: 'color',
    description: 'Override button background color. Leave empty to use site default.',
    options: {
      disableAlpha: true,
    },
    components: {
      input: SimpleColorInput,
    },
  }),
  defineField({
    name: 'buttonHoverColor',
    title: 'Button Hover Color',
    type: 'color',
    description: 'Override button hover color. Leave empty to use site default.',
    options: {
      disableAlpha: true,
    },
    components: {
      input: SimpleColorInput,
    },
  }),
  defineField({
    name: 'buttonTextColor',
    title: 'Button Text Color',
    type: 'color',
    description: 'Override button text color. Leave empty to use site default.',
    options: {
      disableAlpha: true,
    },
    components: {
      input: SimpleColorInput,
    },
  }),
];
