'use client';

import { VisualEditing } from 'next-sanity/visual-editing';

export default function VisualEditingWrapper() {
  // Visual editing will automatically enable when stega is enabled in draft mode
  // This component adds the visual editing overlays to the page
  return <VisualEditing />;
}
