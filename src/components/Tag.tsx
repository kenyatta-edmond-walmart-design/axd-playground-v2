/**
 * [LD] Tag — 11 colors × 3 variants — extracted from CurrentScreen.tsx
 * Matches @livingdesign/react <Tag color="…" variant="…" />
 */

import React from 'react';
import { View, Text } from 'react-native';
import { c, sp, rad } from './tokens';

export type TagColor = 'warning' | 'brand' | 'positive' | 'negative' | 'info' | 'edited' | 'gray' | 'cyan' | 'orange' | 'pink' | 'yellow';
export type TagVariant = 'primary' | 'secondary' | 'tertiary';

export const TAG_TOKENS: Record<TagColor, { primary: { bg: string; fg: string }; secondary: { fg: string; border: string }; tertiary: { bg: string; fg: string } }> = {
  warning:  { primary: { bg: '#b36a16', fg: '#fff' }, secondary: { fg: '#b36a16', border: '#b36a16' }, tertiary: { bg: '#fef6de', fg: '#b36a16' } },
  brand:    { primary: { bg: '#0053e2', fg: '#fff' }, secondary: { fg: '#114ab6', border: '#114ab6' }, tertiary: { bg: '#e9f1fe', fg: '#114ab6' } },
  positive: { primary: { bg: '#2a8703', fg: '#fff' }, secondary: { fg: '#1d5f02', border: '#1d5f02' }, tertiary: { bg: '#eaf3e6', fg: '#1d5f02' } },
  negative: { primary: { bg: '#ea1100', fg: '#fff' }, secondary: { fg: '#a20c00', border: '#a20c00' }, tertiary: { bg: '#fde9e8', fg: '#a20c00' } },
  info:     { primary: { bg: '#0076b3', fg: '#fff' }, secondary: { fg: '#004a70', border: '#004a70' }, tertiary: { bg: '#e7f6fe', fg: '#004a70' } },
  edited:   { primary: { bg: '#63327e', fg: '#fff' }, secondary: { fg: '#63327e', border: '#63327e' }, tertiary: { bg: '#efebf2', fg: '#63327e' } },
  gray:     { primary: { bg: '#74767c', fg: '#fff' }, secondary: { fg: '#515357', border: '#515357' }, tertiary: { bg: '#f1f1f2', fg: '#515357' } },
  cyan:     { primary: { bg: '#0076b3', fg: '#fff' }, secondary: { fg: '#004a70', border: '#004a70' }, tertiary: { bg: '#e7f6fe', fg: '#004a70' } },
  orange:   { primary: { bg: '#fa6400', fg: '#fff' }, secondary: { fg: '#af2f00', border: '#af2f00' }, tertiary: { bg: '#fff0e6', fg: '#af2f00' } },
  pink:     { primary: { bg: '#cb2c90', fg: '#fff' }, secondary: { fg: '#8c1e64', border: '#8c1e64' }, tertiary: { bg: '#fce9f5', fg: '#8c1e64' } },
  yellow:   { primary: { bg: '#ffc220', fg: '#000' }, secondary: { fg: '#995213', border: '#995213' }, tertiary: { bg: '#fef6de', fg: '#995213' } },
};

const TAG_COMPAT: Record<string, { color: TagColor; variant: TagVariant }> = {
  success: { color: 'positive', variant: 'tertiary' },
  warning: { color: 'warning', variant: 'tertiary' },
  info:    { color: 'info',     variant: 'tertiary' },
  neutral: { color: 'gray',     variant: 'tertiary' },
  brand:   { color: 'brand',    variant: 'tertiary' },
};

export const Tag: React.FC<{
  children: string;
  color?: TagColor;
  variant?: TagVariant | 'success' | 'warning' | 'info' | 'neutral' | 'brand';
}> = ({ children, color, variant = 'tertiary' }) => {
  let resolvedColor: TagColor = color || 'gray';
  let resolvedVariant: TagVariant = 'tertiary';
  if (color) {
    resolvedColor = color;
    resolvedVariant = (variant === 'primary' || variant === 'secondary' || variant === 'tertiary') ? variant : 'tertiary';
  } else if (TAG_COMPAT[variant as string]) {
    resolvedColor = TAG_COMPAT[variant as string].color;
    resolvedVariant = TAG_COMPAT[variant as string].variant;
  }

  const tokens = TAG_TOKENS[resolvedColor];
  const t = tokens[resolvedVariant];
  const bg = resolvedVariant === 'secondary' ? c.white : (t as any).bg;
  const fg = (t as any).fg || (t as any).border;
  const border = resolvedVariant === 'secondary' ? (tokens.secondary as any).border : undefined;

  return (
    <View style={{
      backgroundColor: bg,
      borderRadius: 2,
      paddingHorizontal: sp._100,
      paddingVertical: sp._50,
      borderWidth: border ? 1 : 0,
      borderColor: border || 'transparent',
    }}>
      <Text style={{ color: fg, fontWeight: '400', fontSize: 12, lineHeight: 16, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{children}</Text>
    </View>
  );
};
