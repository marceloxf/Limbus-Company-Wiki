import { TextStyle } from 'react-native';

export type FontScale = 'small' | 'normal' | 'large';

const scaleMultipliers: Record<FontScale, number> = {
  small: 0.9,
  normal: 1,
  large: 1.15,
};

export const createTypography = (scale: FontScale = 'normal') => {
  const m = scaleMultipliers[scale];

  return {
    screenTitle: {
      fontSize: Math.round(22 * m),
      fontWeight: '800',
      letterSpacing: 1.5,
      textTransform: 'uppercase',
    } as TextStyle,

    sectionHeader: {
      fontSize: Math.round(11 * m),
      fontWeight: '700',
      letterSpacing: 1.4,
      textTransform: 'uppercase',
    } as TextStyle,

    cardTitle: {
      fontSize: Math.round(15 * m),
      fontWeight: '700',
      letterSpacing: 0.3,
    } as TextStyle,

    body: {
      fontSize: Math.round(13 * m),
      fontWeight: '400',
      lineHeight: Math.round(18 * m),
    } as TextStyle,

    caption: {
      fontSize: Math.round(11 * m),
      fontWeight: '500',
    } as TextStyle,

    statValue: {
      fontSize: Math.round(18 * m),
      fontWeight: '700',
      fontVariant: ['tabular-nums'],
    } as TextStyle,

    badge: {
      fontSize: Math.round(10 * m),
      fontWeight: '800',
      letterSpacing: 0.8,
      textTransform: 'uppercase',
    } as TextStyle,
  };
};