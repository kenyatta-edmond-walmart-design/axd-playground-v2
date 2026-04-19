/**
 * Divider — Thin or section-width separator line
 * ─────────────────────────────────────────────────────────────────────────────
 * Ported from mw-home into 3205 canonical component library.
 * Horizontal (default) or vertical. Thin (1px) or section (8px).
 */
import React from 'react';
import { View } from 'react-native';
import { color } from '../sandbox/bridgeTokens';

export interface DividerProps {
  direction?: 'horizontal' | 'vertical';
  variant?: 'thin' | 'section';
  marginHorizontal?: number;
  marginVertical?: number;
  dividerColor?: string;
}

export const Divider: React.FC<DividerProps> = ({
  direction = 'horizontal',
  variant = 'thin',
  marginHorizontal = 0,
  marginVertical = 0,
  dividerColor = color.divider,
}) => {
  const isVertical = direction === 'vertical';
  const thickness = variant === 'section' ? 8 : 1;
  const bgColor = variant === 'section' ? color.bgSubtle : dividerColor;

  return (
    <View
      style={[
        isVertical
          ? { width: thickness, alignSelf: 'stretch', marginHorizontal }
          : { height: thickness, marginHorizontal, marginVertical },
        { backgroundColor: bgColor },
      ]}
    />
  );
};
