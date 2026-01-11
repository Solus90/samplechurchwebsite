'use client';

export default function ColorProvider({ children }: { children: React.ReactNode }) {
  // CSS variables are set in the layout, so this is just a wrapper
  return <>{children}</>;
}
