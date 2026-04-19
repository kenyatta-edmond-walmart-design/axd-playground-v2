/**
 * Button — Living Design 3.5 compliant button component
 * ─────────────────────────────────────────────────────────────────────────────
 * Ported from mw-home into 3205 canonical component library.
 *
 * Variants: filled | outline
 * Colors:   blue (primary) | navy | dark
 * Sizes:    sm (32px) | md (40px) | lg (48px)
 */
import React from 'react';
import { Text, StyleSheet, Pressable, ViewStyle, View } from 'react-native';
import { color, font } from '../sandbox/bridgeTokens';

export type ButtonVariant = 'filled' | 'outline';
export type ButtonColor   = 'blue' | 'navy' | 'dark';
export type ButtonSize    = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  buttonColor?: ButtonColor;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  badge?: number;
  fullWidth?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

const SIZE_MAP: Record<ButtonSize, { height: number; paddingHorizontal: number; fontSize: number; lineHeight: number }> = {
  sm: { height: 32, paddingHorizontal: 16, fontSize: 14, lineHeight: 20 },
  md: { height: 40, paddingHorizontal: 24, fontSize: 16, lineHeight: 24 },
  lg: { height: 48, paddingHorizontal: 24, fontSize: 18, lineHeight: 24 },
};

const resolveColors = (variant: ButtonVariant, buttonColor: ButtonColor) => {
  if (variant === 'filled') {
    switch (buttonColor) {
      case 'navy': return { bg: color.brandDark, text: color.textOnDark, border: 'transparent' };
      case 'dark': return { bg: color.textPrimary, text: color.textOnDark, border: 'transparent' };
      default:     return { bg: color.brandInteractive, text: color.textOnDark, border: 'transparent' };
    }
  }
  switch (buttonColor) {
    case 'dark': return { bg: 'transparent', text: color.textPrimary, border: color.textPrimary };
    case 'navy': return { bg: 'transparent', text: color.brandDark, border: color.brandDark };
    default:     return { bg: 'transparent', text: color.brandInteractive, border: color.brandInteractive };
  }
};

const LD_PILL_RADIUS = 1000;
const LD_ICON_GAP = 8;

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'filled',
  buttonColor = 'blue',
  size = 'md',
  icon,
  iconPosition = 'left',
  badge,
  fullWidth = false,
  onPress,
  style,
}) => {
  const colors = resolveColors(variant, buttonColor);
  const sizeConfig = SIZE_MAP[size];
  const isOutline = variant === 'outline';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[
        s.base,
        {
          backgroundColor: colors.bg,
          borderColor: colors.border,
          borderWidth: isOutline ? 1.5 : 0,
          height: sizeConfig.height,
          paddingHorizontal: sizeConfig.paddingHorizontal,
          borderRadius: LD_PILL_RADIUS,
        },
        fullWidth && s.fullWidth,
        style,
      ]}
    >
      {icon && iconPosition === 'left' && <View style={s.iconWrap}>{icon}</View>}
      <Text style={[s.label, { color: colors.text, fontSize: sizeConfig.fontSize, lineHeight: sizeConfig.lineHeight }]}>
        {label}
      </Text>
      {icon && iconPosition === 'right' && <View style={s.iconWrap}>{icon}</View>}
      {badge !== undefined && badge > 0 && (
        <View style={s.badge}>
          <Text style={s.badgeText}>{badge}</Text>
        </View>
      )}
    </Pressable>
  );
};

const s = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: LD_ICON_GAP,
    alignSelf: 'flex-start',
  },
  fullWidth: {
    alignSelf: 'stretch',
    width: '100%',
  },
  label: {
    fontFamily: font.family.sans,
    fontWeight: font.weight.bold,
  },
  iconWrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: color.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginLeft: 4,
  },
  badgeText: {
    color: color.textOnDark,
    fontSize: font.size.xs,
    fontWeight: font.weight.bold,
  },
});
