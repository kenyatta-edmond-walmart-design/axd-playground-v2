/**
 * AX Design Tokens & SVG Helpers
 * Shared across all AX component files.
 *
 * Production equivalents:
 *   import { colors, spacing } from '@walmart/gtp-shared-components-3/utils';
 */

import React from 'react';
import { Image } from 'react-native';

// =============================================================================
// COLOR TOKENS  (ax-design-tokens.mdc)
// =============================================================================

export const c = {
  blue5:   '#f0f5ff',  blue10:  '#e9f1fe',  blue20:  '#c9dcfd',
  blue80:  '#2e70eb',  blue100: '#0053e2',  blue110: '#114ab6',
  gray5:   '#f8f8f8',  gray10:  '#f1f1f2',  gray20:  '#e3e4e5',
  gray40:  '#c7c8cb',  gray80:  '#909196',  gray100: '#74767c',
  gray120: '#5d5e63',  gray140: '#46474a',  gray160: '#2e2f32',
  success: '#059669',  warning: '#F59E0B',  error:   '#DC2626',
  green10: '#eaf3e6',  green100:'#2a8703',  orange10:'#fff0e6',
  spark100:'#ffc220',  white:   '#ffffff',  black:   '#000000',
  navy:    '#001E60',
};

// =============================================================================
// SPACING & RADIUS SCALES
// =============================================================================

export const sp = { _25: 2, _50: 4, _100: 8, _150: 12, _200: 16, _250: 20, _300: 24, _400: 32, _500: 40, _600: 48 };
export const rad = { tag: 4, card: 8, xlarge: 16, pill: 999 };

// =============================================================================
// SVG ICON HELPERS  (data-URI, works in react-native-web)
// =============================================================================

export type IconProps = { color?: string; size?: number };

export const SvgIcon: React.FC<{ d: string; color?: string; size?: number; viewBox?: string }> = ({
  d, color = c.gray160, size = 24, viewBox = '0 0 24 24',
}) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}" fill="none"><path d="${d}" fill="${encodeURIComponent(color)}"/></svg>`;
  return React.createElement(Image, { source: { uri: `data:image/svg+xml,${svg}` }, style: { width: size, height: size } });
};

// =============================================================================
// COMMON ICONS  (24×24 viewBox)
// =============================================================================

export const HomeIcon: React.FC<IconProps> = ({ color, size }) => React.createElement(SvgIcon, { color, size, d: "M12 3l9 8h-3v9h-5v-5h-2v5H6v-9H3l9-8z" });
export const CalendarIcon: React.FC<IconProps> = ({ color, size }) => React.createElement(SvgIcon, { color, size, d: "M7 2v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2V2h-2v2H9V2H7zm12 6H5v12h14V8zM7 10h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z" });
export const CheckCircleIcon: React.FC<IconProps> = ({ color, size }) => React.createElement(SvgIcon, { color, size, d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-5l6-6-1.4-1.4L11 12.2 8.4 9.6 7 11l4 4z" });
export const GridIcon: React.FC<IconProps> = ({ color, size }) => React.createElement(SvgIcon, { color, size, d: "M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z" });
export const UserIcon: React.FC<IconProps> = ({ color, size }) => React.createElement(SvgIcon, { color, size, d: "M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" });
