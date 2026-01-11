// Utility function to extract hex color from Sanity color input format
// Color input can be either: string ('#b8860b') or object ({hex: '#b8860b'})
// When querying with {hex}, Sanity returns the hex directly as a string

export function extractHexColor(color: any): string | undefined {
  if (!color) return undefined;
  if (typeof color === 'string') {
    // If it's already a string (hex value), return it
    if (color.startsWith('#')) return color;
    // If it's a nested string (from query), return as-is
    return color;
  }
  if (typeof color === 'object') {
    // Handle color picker format: {hex: '#b8860b', ...}
    if (color.hex) return color.hex;
    // Handle direct hex property access
    if ('hex' in color) return (color as any).hex;
  }
  return undefined;
}
