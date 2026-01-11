import client from './sanity/client';
import { siteSettingsQuery } from './sanity/queries';

// Default colors matching the golden-brown theme
const defaultColors = {
  primaryButton: '#b8860b',
  primaryButtonHover: '#9a7209',
  textPrimary: '#2c2c2c',
  textSecondary: '#6b7280',
  background: '#ffffff',
};

export interface SiteColors {
  primaryButton: string;
  primaryButtonHover: string;
  textPrimary: string;
  textSecondary: string;
  background: string;
}

export interface ColorOverrides {
  buttonColor?: string;
  buttonHoverColor?: string;
  textColor?: string;
  secondaryTextColor?: string;
}

export interface NavbarSettings {
  siteName: string;
  logo?: {
    asset?: {
      url: string;
    };
    alt?: string;
  };
}

// Helper function to get colors with overrides
export function getColorsWithOverrides(
  defaultColors: SiteColors,
  overrides?: ColorOverrides
): SiteColors {
  return {
    primaryButton: overrides?.buttonColor || defaultColors.primaryButton,
    primaryButtonHover: overrides?.buttonHoverColor || defaultColors.primaryButtonHover,
    textPrimary: overrides?.textColor || defaultColors.textPrimary,
    textSecondary: overrides?.secondaryTextColor || defaultColors.textSecondary,
    background: defaultColors.background,
  };
}

export async function getSiteSettings() {
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      const settings = await client.fetch(siteSettingsQuery);
      
      // Extract hex color from color input format {hex: '#b8860b'} or use string directly
      // When querying with {hex}, Sanity returns the hex directly as a string
      
      return {
        title: settings?.title || 'Grace Community Church',
        description: settings?.description || '',
        siteName: settings?.siteName || settings?.title || 'GRACE COMMUNITY CHURCH',
        logo: settings?.logo,
        colors: {
          // When querying with {hex}, Sanity returns the hex directly as a string
          primaryButton: settings?.colors?.primaryButton || defaultColors.primaryButton,
          primaryButtonHover: settings?.colors?.primaryButtonHover || defaultColors.primaryButtonHover,
          textPrimary: settings?.colors?.textPrimary || defaultColors.textPrimary,
          textSecondary: settings?.colors?.textSecondary || defaultColors.textSecondary,
          background: settings?.colors?.background || defaultColors.background,
        },
        footer: {
          description: settings?.footer?.description || 'A welcoming community of faith, hope, and love.',
          address: settings?.footer?.address || '123 Church Street\nCity, State 12345',
          serviceTimes: settings?.footer?.serviceTimes || 'Join us for worship every Sunday at 9 AM & 11 AM',
        },
      };
    }
  } catch (error) {
    console.error('Error fetching site settings:', error);
  }

  return {
    title: 'Grace Community Church',
    description: '',
    siteName: 'GRACE COMMUNITY CHURCH',
    logo: null,
    colors: defaultColors,
    footer: {
      description: 'A welcoming community of faith, hope, and love.',
      address: '123 Church Street\nCity, State 12345',
      serviceTimes: 'Join us for worship every Sunday at 9 AM & 11 AM',
    },
  };
}
