/**
 * App Color Palette
 * 
 * Color scheme:
 * - Dusk Blue: Primary dark blue (positive actions)
 * - Powder Blue: Secondary light blue
 * - Light Cyan: Background/light elements
 * - Burnt Peach: Accent/orange-red
 * - Jet Black: Text/dark elements
 * - Coral Red: Negative actions (delete, cancel)
 */

export const Colors = {
  // Primary colors
  duskBlue: '#3d5a80',
  powderBlue: '#98c1d9',
  lightCyan: '#e0fbfc',
  burntPeach: '#ee6c4d',
  jetBlack: '#293241',
  coralRed: '#f07167',      // Negative actions

  // Semantic colors
  primary: '#3d5a80',      // dusk-blue for primary actions (add, yes, +)
  secondary: '#98c1d9',    // powder-blue for secondary elements
  accent: '#3d5a80',       // dusk-blue for positive CTAs
  background: '#F5F5F5',   // light gray for backgrounds
  surface: '#ffffff',       // white for cards/surfaces
  text: '#293241',          // jet-black for primary text
  textSecondary: '#3d5a80', // dusk-blue for secondary text
  border: '#98c1d9',       // powder-blue for borders
  error: '#f07167',         // coral-red for negative actions (delete, cancel)
  success: '#3d5a80',       // dusk-blue for success states

  // Platform-specific
  tabBarActive: '#3d5a80',   // dusk-blue
  tabBarInactive: '#98c1d9', // powder-blue
} as const;

