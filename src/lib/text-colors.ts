import { getSiteSettings } from './site-settings';

export interface TextColorOverrides {
  headingColor?: string;
  bodyColor?: string;
  secondaryTextColor?: string;
}

// Helper function to get text colors with overrides
export async function getTextColorsWithOverrides(
  overrides?: TextColorOverrides
): Promise<{
  headingColor: string;
  bodyColor: string;
  secondaryTextColor: string;
}> {
  const settings = await getSiteSettings();
  
  return {
    headingColor: overrides?.headingColor || settings.colors.textPrimary,
    bodyColor: overrides?.bodyColor || settings.colors.textPrimary,
    secondaryTextColor: overrides?.secondaryTextColor || settings.colors.textSecondary,
  };
}
