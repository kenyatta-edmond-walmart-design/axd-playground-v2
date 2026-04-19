/**
 * Card — White surface container with shadow or border
 * ─────────────────────────────────────────────────────────────────────────────
 * Ported from mw-home into 3205 canonical component library.
 *
 * Two variants:
 *   elevated: drop shadow (default)
 *   outlined: 1px border
 */
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { color, spacing, radius, shadow } from '../sandbox/bridgeTokens';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'elevated' | 'outlined';
  shadowLevel?: 'sm' | 'md';
  borderRadius?: number;
  padding?: number;
  marginHorizontal?: number;
  marginBottom?: number;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'elevated',
  shadowLevel = 'sm',
  borderRadius: br = radius.lg,
  padding: pd = spacing.lg,
  marginHorizontal = spacing.lg,
  marginBottom = spacing.md,
  style,
}) => {
  const isOutlined = variant === 'outlined';
  const shadowStyle = isOutlined ? {} : (shadowLevel === 'md' ? shadow.cardLifted : shadow.card);

  return (
    <View
      style={[
        s.base,
        shadowStyle,
        { borderRadius: br, padding: pd, marginHorizontal, marginBottom },
        isOutlined && s.outlined,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const s = StyleSheet.create({
  base: { backgroundColor: color.bgSurface },
  outlined: { borderWidth: 1, borderColor: color.divider },
});
