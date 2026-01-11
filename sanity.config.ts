import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool } from 'sanity/presentation';
import { colorInput } from '@sanity/color-input';
import { schemaTypes } from './sanity/schemas';
import { betterErrorsPlugin } from './sanity/plugins/betterErrors';
import { publishButtonFixPlugin } from './sanity/plugins/publishButtonFix';
import { structure } from './sanity/structure';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

if (!projectId) {
  throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable');
}

// Get the site URL for previews
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';

// Define singleton types that should only have one document
const singletonTypes = new Set(['homepage', 'siteSettings']);

export default defineConfig({
  name: 'church-website',
  title: 'Church Website',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool({ structure }),
    presentationTool({
      previewUrl: {
        draftMode: {
          enable: '/api/draft',
        },
      },
    }),
    colorInput(),
    betterErrorsPlugin,
    publishButtonFixPlugin()
  ],
  schema: {
    types: schemaTypes,
    // Filter out singleton types from the "New document" menu to prevent duplicates
    templates: (prev) =>
      prev.filter((template) => !singletonTypes.has(template.schemaType)),
  },
  document: {
    // Customize actions for singleton documents to prevent accidental deletion
    actions: (input, context) => {
      if (singletonTypes.has(context.schemaType)) {
        // For singletons, only allow essential actions (prevent delete)
        return input.filter((action) => {
          if (!action || !action.action) return false;
          return ['publish', 'discardChanges', 'restore', 'unpublish'].includes(action.action);
        });
      }
      return input;
    },
  },
});
