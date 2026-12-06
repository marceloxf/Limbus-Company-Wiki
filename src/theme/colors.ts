export const sinColors = {
  wrath: '#D9383A',
  lust: '#E86F3A',
  sloth: '#E5B842',
  gluttony: '#63A845',
  gloom: '#3D84A8',
  pride: '#4A5899',
  envy: '#8B52A1',
} as const;

export const rarityColors = {
  '00': '#D9383A',
  '000': '#E5B842',
  ZAYIN: '#52A869',
  TETH: '#4A7BC7',
  HE: '#E5B842',
  WAW: '#8B52A1',
  ALEPH: '#D9383A',
} as const;

export const darkColors = {
  background: '#0D0D0F',
  surface: '#151518',
  surfaceElevated: '#1E1E24',
  surfaceHighlight: '#27272F',
  border: '#26262E',
  borderActive: '#D9383A',
  textPrimary: '#F4F4F6',
  textSecondary: '#A1A1AA',
  textMuted: '#686873',
  primary: '#D9383A',
  primaryHover: '#B82C2E',
  onPrimary: '#FFFFFF',
  shadow: '#000000',
  accentGold: '#E5B842',
  success: '#4CAF50',
  warning: '#E5B842',
  danger: '#D9383A',
  overlay: 'rgba(13, 13, 15, 0.85)',
  sins: sinColors,
  rarities: rarityColors,
};

export const lightColors: typeof darkColors = {
  background: '#F4F4F6',
  surface: '#FFFFFF',
  surfaceElevated: '#EAEAEF',
  surfaceHighlight: '#DFDFE6',
  border: '#D4D4DC',
  borderActive: '#D9383A',
  textPrimary: '#121215',
  textSecondary: '#52525B',
  textMuted: '#8E8E9A',
  primary: '#D9383A',
  primaryHover: '#B82C2E',
  onPrimary: '#FFFFFF',
  shadow: '#000000',
  accentGold: '#C99B26',
  success: '#2E7D32',
  warning: '#C99B26',
  danger: '#D9383A',
  overlay: 'rgba(244, 244, 246, 0.85)',
  sins: sinColors,
  rarities: rarityColors,
};

export type AppColors = typeof darkColors;