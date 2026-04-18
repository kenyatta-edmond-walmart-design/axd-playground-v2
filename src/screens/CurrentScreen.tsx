/**
 * AX Components — Visual Validation Overview
 * Full desktop layout matching LD Kit overview pattern:
 *   - Sticky left sidebar (280px) with search + collapsible nav sections
 *   - Main content: section dividers (title + count badge + line)
 *   - Responsive card grid (auto-fill, minmax 375px)
 *   - Preview cards: light #F7F7F8 preview area + white label below
 *
 * Token sources:
 *   - ax-design-tokens.mdc  (LD primitive + semantic tokens)
 *   - allspark HubFramework/Utils/theme.ts
 */

import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView as RNScrollView } from 'react-native';
import { LdIconShowcase } from './LdIconShowcase';
import { IllustrationShowcase, ILLUSTRATION_SECTIONS, TOTAL_ILLUSTRATION_COUNT } from './IllustrationShowcase';
import type { IllustrationSectionId } from './IllustrationShowcase';
import { ICON_COUNT } from './ldIcons';
import { AX_ICON_COUNT } from './axIcons';
import { ColorsShowcase, PALETTES, TOTAL_TOKENS } from './ColorsShowcase';
import { ScreensShowcase, SCREEN_COUNT } from './ScreensShowcase';
import { TypographyShowcase } from './TypographyShowcase';

// ── [AX] App Header component (Figma node 180:235725) ───────────────────────
import { AxAppHeaderDemo, AxAppHeader } from './AxAppHeader';

// ── [AX] MegaNav — slide-in drawer (Figma node 123:11999) ──────────────────
import { MegaNav } from './MegaNav';

// ── Team Illustration data (for Team Switcher) ──────────────────────────────
import { TEAM_NAMES, TEAM_ILLUSTRATION_SVGS } from './teamIllustrationData';
import { GOAL_ILLUSTRATION_SVGS } from './goalIllustrationData';

// =============================================================================
// DESIGN TOKENS  (ax-design-tokens.mdc)
// =============================================================================

const c = {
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

const sp = { _25: 2, _50: 4, _100: 8, _150: 12, _200: 16, _250: 20, _300: 24, _400: 32, _500: 40, _600: 48 };
const rad = { tag: 4, card: 8, xlarge: 16, pill: 999 };

// =============================================================================
// SVG ICON HELPER  (data-URI, works in react-native-web)
// =============================================================================

type IconProps = { color?: string; size?: number };

const SvgIcon: React.FC<{ d: string; color?: string; size?: number }> = ({
  d, color = c.gray160, size = 24,
}) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><path d="${d}" fill="${encodeURIComponent(color)}"/></svg>`;
  return <Image source={{ uri: `data:image/svg+xml,${svg}` }} style={{ width: size, height: size }} />;
};

// AX icon helper — 1024×1024 viewBox (IcoMoon paths from axIcons.ts)
const AxSvgIcon: React.FC<{ d: string; color?: string; size?: number }> = ({
  d, color = c.gray160, size = 24,
}) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024" fill="none"><path d="${d}" fill="${color}"/></svg>`;
  return <Image source={{ uri: `data:image/svg+xml,${encodeURIComponent(svg)}` }} style={{ width: size, height: size }} />;
};

const HomeIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 3l9 8h-3v9h-5v-5h-2v5H6v-9H3l9-8z" />;
const CalendarIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M7 2v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2V2h-2v2H9V2H7zm12 6H5v12h14V8zM7 10h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z" />;
const CheckCircleIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18a8 8 0 110-16 8 8 0 010 16zm-1-5l6-6-1.4-1.4L11 12.2 8.4 9.6 7 11l4 4z" />;
const CheckCircleFillIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-4-4 1.4-1.4L11 14.2l5.6-5.6L18 10l-7 7z" />;
const GridIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z" />;
const UserIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />;
const BellIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6V11c0-3.07-1.63-5.64-4.5-6.32V4a1.5 1.5 0 00-3 0v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />;
const ClockIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18a8 8 0 110-16 8 8 0 010 16zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />;
const StarIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2zm0 3.7L9.97 9.74l-4.36.63 3.15 3.07-.74 4.35L12 15.4l3.98 2.39-.74-4.35 3.15-3.07-4.36-.63L12 5.7z" />;
const StarFillIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />;
const MenuIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />;
const ArrowRightIcon: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8z" />;
const SearchSvg: React.FC<IconProps> = ({ color, size }) => <SvgIcon color={color} size={size} d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 001.48-5.34c-.47-2.78-2.79-5-5.59-5.34A6.505 6.505 0 004.06 9.54a6.5 6.5 0 005.34 1.48l.27.28v.79l5 4.99L16.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />;

// ── LD 3.5 Icons (16×16 viewBox, multi-path) — real paths from ldIcons.ts ────
const LdSvgIcon: React.FC<{ paths: string[]; color?: string; size?: number; viewBox?: string }> = ({
  paths, color = c.gray160, size = 16, viewBox = '0 0 16 16',
}) => {
  const pathEls = paths.map(d => `<path d="${d}" fill="${color}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}" fill="none">${pathEls}</svg>`;
  return <Image source={{ uri: `data:image/svg+xml,${encodeURIComponent(svg)}` }} style={{ width: size, height: size }} />;
};

const LdLocationIcon: React.FC<IconProps> = ({ color, size = 16 }) => <LdSvgIcon paths={['M6.25 6.75C6.25 5.7835 7.0335 5 8 5V4C6.48122 4 5.25 5.23122 5.25 6.75C5.25 8.26878 6.48122 9.5 8 9.5C9.51878 9.5 10.75 8.26878 10.75 6.75H9.75C9.75 7.7165 8.9665 8.5 8 8.5C7.0335 8.5 6.25 7.7165 6.25 6.75Z', 'M7.29141 14.6182L7.29722 14.6234H7.29141L7.5005 14.8085C7.63633 14.9317 7.81341 15 7.9971 15C8.18078 15 8.35786 14.9317 8.49369 14.8085L8.70278 14.6234L8.7522 14.5794C10.4519 13.0667 13.7442 10.0971 13.7442 6.98567C13.7791 6.21254 13.6564 5.44037 13.3835 4.71579C13.1105 3.9912 12.693 3.32923 12.1562 2.76982C11.6194 2.21042 10.9743 1.76519 10.26 1.46101C9.54565 1.15682 8.77685 1 8 1C7.22315 1 6.45435 1.15682 5.74001 1.46101C5.02568 1.76519 4.38062 2.21042 3.84379 2.76982C3.30695 3.32923 2.88947 3.9912 2.61654 4.71579C2.34361 5.44037 2.2209 6.21254 2.25581 6.98567C2.25581 9.53434 4.46487 11.9878 6.19814 13.6234C6.59911 14.0017 6.97461 14.3363 7.29141 14.6182ZM7.96194 13.8763C7.11552 13.1232 5.91801 12.0525 4.92968 10.801C3.92552 9.52943 3.25581 8.21669 3.25581 6.98567V6.96311L3.25479 6.94057C3.226 6.30294 3.3272 5.66604 3.55236 5.06828C3.77752 4.47051 4.12203 3.92413 4.5653 3.46223C5.00858 3.00031 5.54143 2.63246 6.1318 2.38106C6.72218 2.12967 7.35771 2 8 2C8.64229 2 9.27782 2.12966 9.8682 2.38106C10.4586 2.63246 10.9914 3.00031 11.4347 3.46223C11.878 3.92413 12.2225 4.47051 12.4476 5.06828C12.6728 5.66604 12.774 6.30294 12.7452 6.94057L12.7442 6.96311V6.98567C12.7442 8.21669 12.0745 9.52943 11.0703 10.801C10.0823 12.0521 8.88528 13.1225 8.03891 13.8755L8.03806 13.8763L7.99991 13.9101L7.96194 13.8763Z']} color={color} size={size} />;
const LdUserIcon16: React.FC<IconProps> = ({ color, size = 16 }) => <LdSvgIcon paths={['M8 9.5C9.45869 9.5 10.8572 10.0799 11.8887 11.1113C12.9201 12.1428 13.5 13.5413 13.5 15H12.5C12.5 13.8065 12.0256 12.6623 11.1816 11.8184C10.3377 10.9744 9.19347 10.5 8 10.5C6.80653 10.5 5.66227 10.9744 4.81836 11.8184C3.97445 12.6623 3.5 13.8065 3.5 15H2.5C2.5 13.5413 3.07988 12.1428 4.11133 11.1113C5.14278 10.0799 6.54131 9.5 8 9.5ZM8 2C8.92826 2 9.81823 2.36901 10.4746 3.02539C11.131 3.68177 11.5 4.57174 11.5 5.5C11.5 6.19219 11.2947 6.86879 10.9102 7.44434C10.5257 8.01977 9.97919 8.46847 9.33984 8.7334C8.70035 8.99828 7.99627 9.06762 7.31738 8.93262C6.63845 8.79757 6.01487 8.46409 5.52539 7.97461C5.03591 7.48513 4.70243 6.86155 4.56738 6.18262C4.43238 5.50373 4.50172 4.79965 4.7666 4.16016C5.03153 3.52081 5.48023 2.97434 6.05566 2.58984C6.63121 2.20531 7.30781 2 8 2ZM8.4873 3.04785C8.00249 2.95151 7.49965 3.00127 7.04297 3.19043C6.58629 3.37967 6.19554 3.7003 5.9209 4.11133C5.64635 4.52237 5.5 5.0057 5.5 5.5C5.5 6.16304 5.76358 6.79874 6.23242 7.26758C6.70126 7.73642 7.33696 8 8 8C8.4943 8 8.97763 7.85364 9.38867 7.5791C9.7997 7.30446 10.1203 6.91371 10.3096 6.45703C10.4987 6.00035 10.5485 5.49751 10.4521 5.0127C10.3557 4.52774 10.1172 4.08205 9.76758 3.73242C9.41795 3.38279 8.97226 3.14431 8.4873 3.04785Z']} color={color} size={size} />;
const LdClockIcon16: React.FC<IconProps> = ({ color, size = 16 }) => <LdSvgIcon paths={['M9 8.5V4H8V8H5V9H8.5C8.77614 9 9 8.77614 9 8.5Z', 'M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8ZM14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8Z']} color={color} size={size} />;
const LdTagIcon: React.FC<IconProps> = ({ color, size = 16 }) => <LdSvgIcon paths={['M12 6C12 7.10457 11.1046 8 10 8C8.89543 8 8 7.10457 8 6C8 4.89543 8.89543 4 10 4C11.1046 4 12 4.89543 12 6ZM11 6C11 5.44772 10.5523 5 10 5C9.44772 5 9 5.44772 9 6C9 6.55228 9.44772 7 10 7C10.5523 7 11 6.55228 11 6Z', 'M8.49992 1C8.36732 1 8.24014 1.05268 8.14637 1.14645L1.49992 7.79289C1.1094 8.18342 1.1094 8.81658 1.49992 9.20711L6.79282 14.5C7.18334 14.8905 7.81651 14.8905 8.20703 14.5L14.8535 7.85355C14.9472 7.75979 14.9999 7.63261 14.9999 7.5V1.5C14.9999 1.22386 14.7761 1 14.4999 1H8.49992ZM2.20703 8.5L8.70703 2H13.9999V7.29289L7.49992 13.7929L2.20703 8.5Z']} color={color} size={size} />;

// ── AX Icons (1024 viewBox) for BottomNav ────────────────────────────────────
const BulletListIcon: React.FC<IconProps> = ({ color, size }) => <AxSvgIcon color={color} size={size} d="M151.273 842.667h-60.121v-60.121h60.121v60.121zM932.848 842.667h-721.455v-60.121h721.455v60.121zM151.273 542.061h-60.121v-60.121h60.121v60.121zM932.848 542.061h-721.455v-60.121h721.455v60.121zM151.273 241.455h-60.121v-60.121h60.121v60.121zM932.848 241.455h-721.455v-60.121h721.455v60.121z" />;
const AxCalendarIcon: React.FC<IconProps> = ({ color, size }) => <AxSvgIcon color={color} size={size} d="M160 832c0 17.673 14.327 32 32 32h640c17.673 0 32-14.327 32-32v-352h64v352c0 53.018-42.982 96-96 96h-640c-53.019 0-96-42.982-96-96v-352h64v352zM352 128h320v-64h64v64h160c17.673 0 32 14.327 32 32v224c0 17.673-14.327 32-32 32h-768c-17.673 0-32-14.327-32-32v-224c0-17.673 14.327-32 32-32h160v-64h64v64zM160 352h704v-160h-128v64h-64v-64h-320v64h-64v-64h-128v160z" />;
const YourTeamIcon: React.FC<IconProps> = ({ color, size }) => <AxSvgIcon color={color} size={size} d="M662.417 673.583c135.031 0.004 245.116 110.093 245.124 245.124h-60.791c-0.009-101.751-82.581-184.286-184.333-184.29-101.756 0-184.329 82.539-184.333 184.29h-60.793c0.007-135.031 110.090-245.124 245.126-245.124zM361.625 451.541c42.23 0.004 83.819 10.859 120.291 31.334l-30.084 52.501 0.67 0.623c-27.517-15.356-58.882-23.663-90.876-23.667-101.755 0-184.325 82.539-184.334 184.29h-60.791c0.009-135.031 110.090-245.082 245.125-245.082zM662.417 326.708c88.316 0.004 160.623 72.349 160.623 160.669-0.004 88.307-72.311 160.619-160.623 160.623-88.316 0-160.661-72.311-160.666-160.623 0-88.322 72.346-160.669 160.666-160.669zM662.417 386.875c-55.676 0-100.493 44.161-100.501 99.832 0 55.68 45.461 100.501 100.501 100.501 55.036-0.004 99.831-45.461 99.831-100.501-0.004-55.031-44.8-99.828-99.831-99.832zM361.625 105.292c88.312 0.009 160.623 72.312 160.623 160.625 0 88.315-72.311 160.617-160.623 160.625-88.32 0-160.667-72.305-160.667-160.625 0.003-88.318 72.348-160.625 160.667-160.625zM361.625 165.458c-55.039 0-99.873 44.78-99.875 100.458 0 55.68 44.835 100.5 99.875 100.5 55.033-0.009 99.832-44.825 99.832-100.5 0-55.673-44.8-100.45-99.832-100.458z" />;

// =============================================================================
// PREVIEW COMPONENT IMPLEMENTATIONS  (visual approximations)
// =============================================================================

// ── AssociateAvatar — Figma node 17898:206736 ───────────────────────────────
// Roles: associate, lead, area-manager, store-manager, human-resources, market-manager, placeholder
// Sizes: Large (64px), Small (40px)
// States: Photo, Initials (no-photo), Placeholder (user icon)
// Clock status: 12px outer ring (2px bg padding) + 8px dot, positioned top-right

// Placeholder user icon SVGs (LD 3.5 User)
const PLACEHOLDER_SMALL = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 11 13" fill="none"><path d="M5.5 7.5C6.959 7.5 8.357 8.08 9.389 9.111C10.42 10.143 11 11.541 11 13H10C10 11.807 9.526 10.662 8.682 9.818C7.838 8.975 6.693 8.5 5.5 8.5C4.307 8.5 3.162 8.975 2.318 9.818C1.475 10.662 1 11.807 1 13H0C0 11.541 .58 10.143 1.611 9.111C2.643 8.08 4.041 7.5 5.5 7.5ZM5.5 0C6.428 0 7.318.369 7.975 1.025C8.631 1.682 9 2.572 9 3.5C9 4.192 8.795 4.869 8.41 5.444C8.026 6.02 7.479 6.468 6.84 6.733C6.2 6.998 5.496 7.068 4.817 6.933C4.139 6.798 3.515 6.465 3.025 5.976C2.536 5.486 2.202 4.862 2.067 4.183C1.932 3.504 2.002 2.8 2.267 2.161C2.532 1.522 2.98.974 3.556.59C4.131.205 4.808 0 5.5 0ZM5.987 1.048C5.503.952 5 1.001 4.543 1.19C4.086 1.38 3.696 1.7 3.421 2.111C3.146 2.522 3 3.006 3 3.5C3 4.163 3.264 4.799 3.732 5.268C4.201 5.736 4.837 6 5.5 6C5.994 6 6.478 5.854 6.889 5.579C7.3 5.304 7.62 4.914 7.81 4.457C7.999 4 8.049 3.498 7.952 3.013C7.856 2.528 7.617 2.082 7.268 1.732C6.918 1.383 6.472 1.144 5.987 1.048Z" fill="%232E2F32"/></svg>`;
const PLACEHOLDER_LARGE = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 22 26" fill="none"><path d="M11 15C13.917 15 16.715 16.16 18.778 18.223C20.841 20.286 22 23.084 22 26H20C20 23.614 19.052 21.325 17.364 19.637C15.676 17.949 13.387 17 11 17C8.613 17 6.324 17.949 4.636 19.637C2.948 21.325 2 23.614 2 26H0C0 23.084 1.159 20.286 3.222 18.223C5.285 16.16 8.083 15 11 15ZM11 0C12.857 0 14.637.738 15.95 2.051C17.263 3.364 18 5.145 18 7.001C18 8.385 17.589 9.739 16.82 10.89C16.051 12.041 14.958 12.938 13.679 13.468C12.4 13.998 10.993 14.136 9.635 13.866C8.277 13.596 7.029 12.929 6.05 11.95C5.071 10.971 4.405 9.724 4.135 8.366C3.865 7.008 4.003 5.6 4.533 4.321C5.063 3.042 5.96 1.95 7.111 1.181C8.262.411 9.616 0 11 0ZM11.976 2.097C11.006 1.904 10 2.003 9.087 2.381C8.173 2.759 7.392 3.4 6.843 4.223C6.293 5.045 6 6.012 6 7.001C6 8.327 6.527 9.599 7.465 10.536C8.403 11.474 9.674 12.001 11 12.001C11.989 12.001 12.956 11.708 13.778 11.158C14.6 10.609 15.241 9.828 15.619 8.914C15.998 8.001 16.097 6.995 15.904 6.025C15.711 5.055 15.234 4.164 14.535 3.465C13.836 2.766 12.945 2.29 11.976 2.097Z" fill="%232E2F32"/></svg>`;
const placeholderSmUri = `data:image/svg+xml,${PLACEHOLDER_SMALL}`;
const placeholderLgUri = `data:image/svg+xml,${PLACEHOLDER_LARGE}`;

type AvatarRole = 'associate' | 'lead' | 'area-manager' | 'store-manager' | 'human-resources' | 'market-manager' | 'placeholder';

const AssociateAvatar: React.FC<{
  associateName: string;
  isClockedIn: boolean;
  size?: 'small' | 'large';
  imageUrl?: string;
  role?: AvatarRole;
}> = ({ associateName, isClockedIn, size = 'large', imageUrl, role = 'associate' }) => {
  const dim = size === 'small' ? 40 : 64;                           // Figma: Small=40, Large=64
  const isPlaceholder = role === 'placeholder' || !associateName;
  const initials = associateName
    ? associateName.toUpperCase().split(/\s/).slice(0, 3).map(w => w[0]).join('')
    : '';
  const iconDim = size === 'small' ? 16 : 32;

  return (
    <View style={{ width: dim, height: dim }}>
      {/* Inner circle — clips photo/content */}
      <View style={{
        width: dim, height: dim, borderRadius: dim / 2, overflow: 'hidden',
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: isPlaceholder ? '#f1f1f2' : '#e9f1fe',       // gray-subtle vs brand-subtle
      }}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={{ width: dim, height: dim, borderRadius: dim / 2 }} />
        ) : isPlaceholder ? (
          <Image
            source={{ uri: size === 'small' ? placeholderSmUri : placeholderLgUri }}
            style={{ width: iconDim, height: iconDim }}
          />
        ) : (
          <Text style={{
            color: '#114ab6',                                           // text-onfill-brand-subtle
            fontWeight: '400',                                          // heading/large/alt
            fontSize: size === 'small' ? 16 : 24,
            lineHeight: size === 'small' ? 24 : 32,
          }}>{initials}</Text>
        )}
      </View>
      {/* Clock status — 12px ring, 8px dot — outside clipped area */}
      {!isPlaceholder && (
        <View style={{
          position: 'absolute',
          right: size === 'small' ? 0 : 2,
          top: size === 'small' ? 0 : 2,
          width: 12, height: 12, borderRadius: 6,
          backgroundColor: '#f8f8f8',                                 // background-subtle
          padding: 2,
        }}>
          <View style={{
            width: 8, height: 8, borderRadius: 4, borderWidth: 1,
            ...(isClockedIn
              ? { backgroundColor: '#6DD400', borderColor: '#1D5F02' }   // green fill + stroke
              : { backgroundColor: 'transparent', borderColor: '#46474a' }), // gray-120 outline
          }} />
        </View>
      )}
    </View>
  );
};

// ── TimeChip ─────────────────────────────────────────────────────────────────
enum TIME_CHIP_VARIANT { CLOCKEDIN = 'clocked-in', CLOCKEDOUT = 'clocked-out', MEAL = 'meal' }
const TimeChip: React.FC<{ variant: TIME_CHIP_VARIANT; onPress: () => void; duration?: number; size?: 'small' | 'medium' }> = ({ variant, onPress, duration, size = 'small' }) => {
  const fmt = (m?: number) => !m ? '' : ` ${Math.floor(m / 60)}h ${m % 60}m`;
  const label = variant === TIME_CHIP_VARIANT.CLOCKEDIN ? `Clocked In${fmt(duration)}` : variant === TIME_CHIP_VARIANT.CLOCKEDOUT ? 'Clocked Out' : `Break${fmt(duration)}`;
  const bg = variant === TIME_CHIP_VARIANT.CLOCKEDIN ? c.green10 : variant === TIME_CHIP_VARIANT.CLOCKEDOUT ? c.gray10 : c.orange10;
  const fg = variant === TIME_CHIP_VARIANT.CLOCKEDIN ? c.green100 : variant === TIME_CHIP_VARIANT.CLOCKEDOUT ? c.gray120 : c.warning;
  return (
    <TouchableOpacity onPress={onPress} style={{ backgroundColor: bg, borderRadius: rad.pill, paddingHorizontal: sp._150, paddingVertical: sp._50 }}>
      <Text style={{ color: fg, fontWeight: '700', fontSize: size === 'small' ? 12 : 14 }}>{label}</Text>
    </TouchableOpacity>
  );
};

// ── Header ───────────────────────────────────────────────────────────────────
const Header: React.FC<{ headerTitle: React.ReactNode; AssociateAvatar?: React.ReactNode; headerRight?: React.ReactNode }> = ({ headerTitle, AssociateAvatar: av, headerRight }) => (
  <View style={{ height: 64, backgroundColor: c.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: sp._200, borderBottomWidth: 1, borderBottomColor: c.gray20 }}>
    {av ? <View style={{ marginRight: sp._150 }}>{av}</View> : null}
    <View style={{ flex: 1 }}>{typeof headerTitle === 'string' ? <Text style={{ fontSize: 18, fontWeight: '700', color: c.gray160 }}>{headerTitle}</Text> : headerTitle}</View>
    {headerRight ? <View>{headerRight}</View> : null}
  </View>
);

// ── Tag (LD 3.5) — 11 colors × 3 variants ──────────────────────────────────
// Matches @livingdesign/react <Tag color="…" variant="…" />
// Token source: @livingdesign/tokens Tag component tokens

type TagColor = 'warning' | 'brand' | 'positive' | 'negative' | 'info' | 'edited' | 'gray' | 'cyan' | 'orange' | 'pink' | 'yellow';
type TagVariant = 'primary' | 'secondary' | 'tertiary';

// All values are exact LD primitive color tokens from @livingdesign/tokens (Colors page).
// Pattern: primary = 100-step bg + white text | secondary = white bg + 130-step text/border | tertiary = 10-step bg + 130-step text
const TAG_TOKENS: Record<TagColor, { primary: { bg: string; fg: string }; secondary: { fg: string; border: string }; tertiary: { bg: string; fg: string } }> = {
  warning:  { primary: { bg: '#b36a16', fg: '#fff' }, secondary: { fg: '#b36a16', border: '#b36a16' }, tertiary: { bg: '#fef6de', fg: '#b36a16' } },  // Spark 130 / Spark 10
  brand:    { primary: { bg: '#0053e2', fg: '#fff' }, secondary: { fg: '#114ab6', border: '#114ab6' }, tertiary: { bg: '#e9f1fe', fg: '#114ab6' } },  // Blue 100 / Blue 110 / Blue 10
  positive: { primary: { bg: '#2a8703', fg: '#fff' }, secondary: { fg: '#1d5f02', border: '#1d5f02' }, tertiary: { bg: '#eaf3e6', fg: '#1d5f02' } },  // Green 100 / Green 130 / Green 10
  negative: { primary: { bg: '#ea1100', fg: '#fff' }, secondary: { fg: '#a20c00', border: '#a20c00' }, tertiary: { bg: '#fde9e8', fg: '#a20c00' } },  // Red 100 / Red 130 / Red 10
  info:     { primary: { bg: '#0076b3', fg: '#fff' }, secondary: { fg: '#004a70', border: '#004a70' }, tertiary: { bg: '#e7f6fe', fg: '#004a70' } },  // Cyan 100 / Cyan 130 / Cyan 10
  edited:   { primary: { bg: '#63327e', fg: '#fff' }, secondary: { fg: '#63327e', border: '#63327e' }, tertiary: { bg: '#efebf2', fg: '#63327e' } },  // Purple 100 / Purple 100 / Purple 10
  gray:     { primary: { bg: '#74767c', fg: '#fff' }, secondary: { fg: '#515357', border: '#515357' }, tertiary: { bg: '#f1f1f2', fg: '#515357' } },  // Gray 100 / Gray 130 / Gray 10
  cyan:     { primary: { bg: '#0076b3', fg: '#fff' }, secondary: { fg: '#004a70', border: '#004a70' }, tertiary: { bg: '#e7f6fe', fg: '#004a70' } },  // Cyan 100 / Cyan 130 / Cyan 10
  orange:   { primary: { bg: '#fa6400', fg: '#fff' }, secondary: { fg: '#af2f00', border: '#af2f00' }, tertiary: { bg: '#fff0e6', fg: '#af2f00' } },  // Orange 100 / Orange 130 / Orange 10
  pink:     { primary: { bg: '#cb2c90', fg: '#fff' }, secondary: { fg: '#8c1e64', border: '#8c1e64' }, tertiary: { bg: '#fce9f5', fg: '#8c1e64' } },  // Pink 100 / Pink 130 / Pink 10
  yellow:   { primary: { bg: '#ffc220', fg: '#000' }, secondary: { fg: '#995213', border: '#995213' }, tertiary: { bg: '#fef6de', fg: '#995213' } },  // Spark 100 / Spark 140 / Spark 10
};

// Backward-compat alias map: old variant names → { color, variant }
const TAG_COMPAT: Record<string, { color: TagColor; variant: TagVariant }> = {
  success: { color: 'positive', variant: 'tertiary' },
  warning: { color: 'warning', variant: 'tertiary' },
  info:    { color: 'info',     variant: 'tertiary' },
  neutral: { color: 'gray',     variant: 'tertiary' },
  brand:   { color: 'brand',    variant: 'tertiary' },
};

const Tag: React.FC<{
  children: string;
  color?: TagColor;
  variant?: TagVariant | 'success' | 'warning' | 'info' | 'neutral' | 'brand';
}> = ({ children, color, variant = 'tertiary' }) => {
  // Resolve backward-compat: if no color prop, treat variant as old-style name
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
      borderRadius: rad.tag,
      paddingHorizontal: sp._100,
      paddingVertical: sp._25,
      borderWidth: border ? 1 : 0,
      borderColor: border || 'transparent',
    }}>
      <Text style={{ color: fg, fontWeight: '400', fontSize: 12, lineHeight: 16, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{children}</Text>
    </View>
  );
};

// ── Metric ────────────────────────────────────────────────────────────────────
const Metric: React.FC<{ value: string; variant?: string; title?: string; label?: string; timescope?: string; valueUnit?: string; otherUnit?: string; isLoading?: boolean }> = ({
  value, variant = 'neutral', title, label, timescope, valueUnit, otherUnit, isLoading,
}) => {
  const trendColor = variant?.startsWith('positive') ? c.success : variant?.startsWith('negative') ? c.error : c.gray120;
  const arrow = variant === 'positiveUp' || variant === 'negativeUp' ? '↑' : variant === 'positiveDown' || variant === 'negativeDown' ? '↓' : '';
  if (isLoading) {
    return (
      <View style={{ flex: 1, padding: sp._150, backgroundColor: c.white, borderRadius: rad.card, borderWidth: 1, borderColor: c.gray20 }}>
        <View style={{ height: 34, width: '70%', backgroundColor: c.gray20, borderRadius: rad.tag, marginBottom: sp._100 }} />
        <View style={{ height: 12, width: '50%', backgroundColor: c.gray10, borderRadius: rad.tag }} />
      </View>
    );
  }
  return (
    <View style={{ flex: 1, padding: sp._150, backgroundColor: c.white, borderRadius: rad.card, borderWidth: 1, borderColor: c.gray20 }}>
      {timescope ? <Text style={{ fontSize: 12, color: c.gray120, marginBottom: sp._50 }}>{timescope}</Text> : null}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: sp._25 }}>
        <Text style={{ fontSize: 26, fontWeight: '700', color: c.gray160 }}>{value}</Text>
        {valueUnit ? <Text style={{ fontSize: 18, fontWeight: '700', color: c.gray160, paddingBottom: 2 }}>{valueUnit}</Text> : null}
        {otherUnit ? <Text style={{ fontSize: 12, color: c.gray120, paddingBottom: 2 }}>{otherUnit}</Text> : null}
      </View>
      {title ? <Text style={{ fontSize: 12, color: c.gray120, marginTop: sp._50 }}>{title}</Text> : null}
      {label ? <Text style={{ fontSize: 12, color: trendColor, fontWeight: '700', marginTop: sp._25 }}>{arrow ? `${arrow} ` : ''}{label}</Text> : null}
    </View>
  );
};

// ── Outcome Metric Card (AX) — Figma node 229:17676 ─────────────────────────
// Composite: SectionHeader + MetricGroup (3 metrics with dividers) + primary Button
// Uses LD semantic tokens: heading/medium, heading/large, body/small, caption

// Arrow icons for metric trends (from Figma — green #2a8703 = Green 100)
const ARROW_UP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M7.5 1.15C7.7 0.95 8.01 0.95 8.21 1.15L12.71 5.65L12 6.35L8.35 2.71V15H7.35V2.71L3.71 6.35L3 5.65L7.5 1.15Z" fill="#2a8703"/></svg>`;
const arrowUpUri = `data:image/svg+xml,${encodeURIComponent(ARROW_UP_SVG)}`;
const ARROW_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8.35 13.29L12 9.65L12.71 10.35L8.21 14.85C8.01 15.05 7.7 15.05 7.5 14.85L3 10.35L3.71 9.65L7.35 13.29V1H8.35V13.29Z" fill="#2a8703"/></svg>`;
const arrowDownUri = `data:image/svg+xml,${encodeURIComponent(ARROW_DOWN_SVG)}`;

interface OutcomeMetric {
  value: string;
  valueUnit?: string;
  label: string;
  timescope: string;
  trendValue: string;
  trendUnit?: string;
  trendDirection: 'up' | 'down';
  trendSentiment: 'positive' | 'negative';
}

const OutcomeMetricItem: React.FC<{ metric: OutcomeMetric }> = ({ metric }) => {
  const trendColor = metric.trendSentiment === 'positive' ? '#2a8703' : '#ea1100'; // Green 100 / Red 100
  return (
    <View style={{ flex: 1 }}>
      {/* Timeframe */}
      <Text style={{ fontSize: 12, lineHeight: 16, color: '#515357', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.timescope}</Text>
      {/* Value */}
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', lineHeight: 32, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.value}</Text>
        {metric.valueUnit ? <Text style={{ fontSize: 24, fontWeight: '400', lineHeight: 32, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.valueUnit}</Text> : null}
      </View>
      {/* Label */}
      <Text style={{ fontSize: 14, lineHeight: 20, color: '#515357', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.label}</Text>
      {/* Trend */}
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingTop: 4 }}>
        <Image
          source={{ uri: metric.trendDirection === 'up' ? arrowUpUri : arrowDownUri }}
          style={{ width: 16, height: 16 }}
        />
        <Text style={{ fontSize: 12, lineHeight: 16, color: trendColor, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.trendValue}</Text>
        {metric.trendUnit ? <Text style={{ fontSize: 12, lineHeight: 16, color: trendColor, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.trendUnit}</Text> : null}
      </View>
    </View>
  );
};

const OutcomeMetricCard: React.FC<{
  title: string;
  metrics: OutcomeMetric[];
  buttonLabel?: string;
  onButtonPress?: () => void;
}> = ({ title, metrics, buttonLabel, onButtonPress }) => (
  <View style={{
    backgroundColor: c.white,
    borderRadius: 8,
    padding: 16,
    gap: 16,
  }}>
    {/* Section Header */}
    <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{title}</Text>

    {/* Metric Group — horizontal row with dividers */}
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {metrics.map((m, i) => (
        <React.Fragment key={i}>
          {i > 0 && <View style={{ width: 1, backgroundColor: c.gray20, alignSelf: 'stretch' }} />}
          <OutcomeMetricItem metric={m} />
        </React.Fragment>
      ))}
    </View>

    {/* Primary Button */}
    {buttonLabel ? (
      <TouchableOpacity
        onPress={onButtonPress}
        style={{
          backgroundColor: '#0053e2', // Blue 100
          borderRadius: 1000,
          paddingVertical: 12,
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonLabel}</Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

// ── Team Metric Card (AX) — Figma node 229:17677 ────────────────────────────
// Navigable card: AttributeSmall (facility icon + store name) + body summary text + chevron-right
// Uses LD semantic tokens: body/small (14px), body/medium (16px), borderRadius/100 (8px), space/200 (16px)

// Facility icon — from LD 3.5 icon set (Figma node 158:18087)
const FACILITY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 14 12.98" fill="none"><path d="M6.33 0.257C6.71-0.086 7.29-0.086 7.67 0.257L10.69 2.977H12C13.1 2.977 14 3.873 14 4.977V10.977C14 12.082 13.1 12.977 12 12.977H8V8.977H6V12.977H2C0.896 12.977 0 12.082 0 10.977V4.977C0 3.873 0.895 2.977 2 2.977H3.309L6.33 0.257ZM3.691 3.977H2C1.448 3.977 1 4.425 1 4.977V10.977C1 11.53 1.448 11.977 2 11.977H5V7.977H9V11.977H12C12.552 11.977 13 11.53 13 10.977V4.977C13 4.425 12.552 3.977 12 3.977H10.309L7 1L3.691 3.977Z" fill="#2e2f32"/></svg>`;
const facilityIconUri = `data:image/svg+xml,${encodeURIComponent(FACILITY_SVG)}`;

// Chevron-right medium (24px) — from LD 3.5 icon set (Figma node 158:16913)
const CHEVRON_RIGHT_DARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 10.5 18" fill="none"><path d="M10.251 8.435C10.41 8.58 10.5 8.785 10.5 9C10.5 9.215 10.41 9.42 10.251 9.565L1.038 18L0 16.869L8.596 9L0 1.13L1.038 0L10.251 8.435Z" fill="#2e2f32"/></svg>`;
const chevronRightDarkUri = `data:image/svg+xml,${encodeURIComponent(CHEVRON_RIGHT_DARK_SVG)}`;

interface TeamMetricCardProps {
  /** Icon element or URI — defaults to facility icon */
  icon?: string;
  /** Store/team attribute label (e.g. "Store #100") */
  attributeLabel: string;
  /** Summary text (body/medium) */
  message: string;
  /** Optional press handler — shows chevron when provided */
  onPress?: () => void;
}

const TeamMetricCard: React.FC<TeamMetricCardProps> = ({ icon, attributeLabel, message, onPress }) => {
  const content = (
    <View style={{
      backgroundColor: c.white,
      borderRadius: 8,                         // ld-primitive-scale-borderradius-100
      padding: 16,                             // ld-primitive-scale-space-200
      gap: 16,                                 // ld-primitive-scale-space-200
      overflow: 'hidden',
    }}>
      {/* Content row: main content + chevron */}
      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
        {/* Main content: attribute + metrics text */}
        <View style={{ flex: 1, gap: 4, minWidth: 0 }}>
          {/* AttributeSmall: icon + label */}
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={{ marginRight: 4, paddingTop: 2 }}>
              <Image
                source={{ uri: icon || facilityIconUri }}
                style={{ width: 16, height: 16 }}
                resizeMode="contain"
              />
            </View>
            <Text style={{
              fontSize: 14,                    // body/small size
              lineHeight: 20,                  // body/small lineHeight
              color: c.gray160,                // ld-semantic-color-text
              fontFamily: 'EverydaySans, system-ui, sans-serif',
            }}>{attributeLabel}</Text>
          </View>

          {/* Metrics summary text */}
          <Text style={{
            fontSize: 16,                      // body/medium size
            lineHeight: 24,                    // body/medium lineHeight
            color: c.gray160,                  // ld-semantic-color-text
            fontFamily: 'EverydaySans, system-ui, sans-serif',
          }}>{message}</Text>
        </View>

        {/* Chevron-right (medium 24px) — indicates navigable */}
        <Image
          source={{ uri: chevronRightDarkUri }}
          style={{ width: 24, height: 24, flexShrink: 0 }}
          resizeMode="contain"
        />
      </View>
    </View>
  );

  if (onPress) {
    return <TouchableOpacity onPress={onPress} activeOpacity={0.7}>{content}</TouchableOpacity>;
  }
  return content;
};

// ── Today's Freight (AX Widget) — Figma node 202:361760 ─────────────────────
// Widget Header (heading/large + body/medium subtitle) + Truck Goal Illustration (80px)
// AttributeLarge rows (truck icon blue + bold value + description)
// Optional warning Alert + secondary Button CTA
// Uses LD semantic tokens: heading/large (24px/32), body/medium (16px/24), body/small (14px/20)

// Truck icon (blue, 24px) — from LD 3.5 icon set for freight attributes
const TRUCK_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 21 15" fill="none"><path d="M12 0C12.828 0 13.5 0.672 13.5 1.5V2.25H14.628C15.097 2.25 15.539 2.469 15.822 2.842L18.223 6H19.5C20.328 6 21 6.672 21 7.5V11.25C21 12.078 20.328 12.75 19.5 12.75H17.905C17.572 14.044 16.398 15 15 15C13.602 15 12.428 14.044 12.095 12.75H8.905C8.572 14.044 7.398 15 6 15C4.602 15 3.428 14.044 3.095 12.75H1.5C0.672 12.75 0 12.078 0 11.25V1.5C0 0.672 0.672 0 1.5 0H12ZM6 10.5C5.172 10.5 4.5 11.172 4.5 12C4.5 12.828 5.172 13.5 6 13.5C6.828 13.5 7.5 12.828 7.5 12C7.5 11.172 6.828 10.5 6 10.5ZM15 10.5C14.172 10.5 13.5 11.172 13.5 12C13.5 12.828 14.172 13.5 15 13.5C15.828 13.5 16.5 12.828 16.5 12C16.5 11.172 15.828 10.5 15 10.5ZM1.5 11.25H3.095C3.428 9.956 4.602 9 6 9C7.398 9 8.572 9.956 8.905 11.25H12.095C12.428 9.956 13.602 9 15 9C16.398 9 17.572 9.956 17.905 11.25H19.5V7.5H18.223C17.754 7.5 17.312 7.28 17.028 6.907L14.628 3.75H13.5V7.5H12V1.5H1.5V11.25Z" fill="#0053E2"/></svg>`;
const truckIconUri = `data:image/svg+xml,${encodeURIComponent(TRUCK_ICON_SVG)}`;

// Warning alert icon (16px) — for freight alert banner
const ALERT_WARNING_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 14 13" fill="none"><path d="M6.144 0.512C6.517-0.171 7.482-0.171 7.855 0.512L13.875 11.521C14.237 12.184 13.766 13 13.019 13H0.98C0.234 13-0.238 12.184 0.125 11.521L6.144 0.512ZM0.98 12.004H13.019L7 0.995L0.98 12.004ZM6.999 9.059C7.205 9.059 7.378 9.125 7.519 9.258C7.666 9.39 7.74 9.562 7.74 9.773C7.74 9.997 7.666 10.172 7.519 10.299C7.378 10.419 7.205 10.479 6.999 10.479C6.787 10.479 6.61 10.419 6.469 10.299C6.327 10.172 6.257 9.997 6.257 9.773C6.257 9.562 6.327 9.39 6.469 9.258C6.61 9.125 6.787 9.059 6.999 9.059ZM7.475 8.462H6.531L6.319 4.633H7.678L7.475 8.462Z" fill="#995213"/></svg>`;
const alertWarningUri = `data:image/svg+xml,${encodeURIComponent(ALERT_WARNING_SVG)}`;

// Truck goal illustration (80×80 circle) — from goalIllustrationData.ts library
const truckGoalUri = GOAL_ILLUSTRATION_SVGS['Truck'] || '';

interface FreightAttribute {
  boldValue: string;
  description: string;
}

interface TodaysFreightProps {
  /** Attribute rows: each has a bold value + description */
  attributes: FreightAttribute[];
  /** Optional alert message (warning style) */
  alertMessage?: string;
  /** Button label */
  buttonLabel?: string;
  /** Button press handler */
  onButtonPress?: () => void;
}

const TodaysFreight: React.FC<TodaysFreightProps> = ({ attributes, alertMessage, buttonLabel = "View today's freight", onButtonPress }) => (
  <View style={{
    backgroundColor: c.white,
    paddingHorizontal: 16,                      // ld-primitive-scale-space-200
    paddingVertical: 24,                        // ld-primitive-scale-space-300
  }}>
    <View style={{ gap: 16 }}>
      {/* Header row: title/subtitle + truck illustration */}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {/* Content container: Widget Header + Attributes */}
        <View style={{ flex: 1, gap: 8 }}>
          {/* [AX] Widget Header */}
          <View style={{ gap: 4 }}>
            <Text style={{
              fontSize: 24,                     // heading/large size
              fontWeight: '700',                // heading/large weight
              lineHeight: 32,                   // heading/large lineHeight
              color: c.gray160,
              fontFamily: 'EverydaySans, system-ui, sans-serif',
            }}>Today's freight</Text>
            <Text style={{
              fontSize: 16,                     // body/medium size
              lineHeight: 24,                   // body/medium lineHeight
              color: c.gray160,
              fontFamily: 'EverydaySans, system-ui, sans-serif',
            }}>See trucks arriving in your store.</Text>
          </View>

          {/* Tracking + attributes */}
          <View style={{ paddingTop: 8, gap: 4 }}>
            {attributes.map((attr, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                <Image source={{ uri: truckIconUri }} style={{ width: 24, height: 24, flexShrink: 0 }} resizeMode="contain" />
                <View style={{ flex: 1, flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                  <Text style={{
                    fontSize: 16,               // body/medium size
                    fontWeight: '700',           // body/medium weight-alt (bold)
                    lineHeight: 24,
                    color: c.gray160,
                    fontFamily: 'EverydaySans, system-ui, sans-serif',
                  }}>{attr.boldValue}</Text>
                  <Text style={{
                    fontSize: 16,
                    lineHeight: 24,
                    color: c.gray160,
                    fontFamily: 'EverydaySans, system-ui, sans-serif',
                  }}>{attr.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Truck Goal Illustration — 80px rounded */}
        <Image
          source={{ uri: truckGoalUri }}
          style={{ width: 80, height: 80, borderRadius: 40, flexShrink: 0 }}
          resizeMode="cover"
        />
      </View>

      {/* Optional Alert (warning variant) */}
      {alertMessage ? (
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          backgroundColor: '#fff9e9',           // ld-semantic-color-fill-warning-subtle
          borderWidth: 1,
          borderColor: '#995213',               // ld-semantic-color-border-warning
          borderRadius: 4,                      // ld-primitive-scale-borderradius-50
          paddingHorizontal: 12,
          paddingVertical: 8,
          overflow: 'hidden',
        }}>
          {/* Left accent tab */}
          <View style={{
            position: 'absolute',
            left: -1,
            top: -1,
            bottom: -1,
            width: 4,
            backgroundColor: '#995213',
            borderTopLeftRadius: 4,
            borderBottomLeftRadius: 4,
          }} />
          <Image source={{ uri: alertWarningUri }} style={{ width: 16, height: 16, flexShrink: 0 }} resizeMode="contain" />
          <Text style={{
            flex: 1,
            fontSize: 14,                       // body/small size
            lineHeight: 20,                     // body/small lineHeight
            color: '#662b0d',                   // ld-semantic-color-text-onfill-warning-subtle
            fontFamily: 'EverydaySans, system-ui, sans-serif',
          }}>{alertMessage}</Text>
        </View>
      ) : null}

      {/* Secondary Button — "View today's freight" */}
      <TouchableOpacity
        onPress={onButtonPress}
        style={{
          backgroundColor: c.white,
          borderWidth: 1,
          borderColor: c.gray160,               // ld-semantic-color-action-border-secondary
          borderRadius: 1000,                   // pill
          height: 40,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 24,
        }}
      >
        <Text style={{
          fontSize: 16,                         // body/medium size
          fontWeight: '700',                    // action weight
          lineHeight: 24,
          color: c.gray160,                     // ld-semantic-color-action-text-onfill-secondary
          fontFamily: 'EverydaySans, system-ui, sans-serif',
        }}>{buttonLabel}</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// ── Success Bottom Sheet (MW Core) — Figma node 24251:31267 ────────────────
// Two variants: "1st shift" (simple: confetti + title + subtitle + primary button)
//               "3rd shift" (with "Up next" card: goal category, title, time, assignee + View details + link)
// Confetti: colorful geometric shapes (blue, pink, yellow, light blue) scattered behind content

// Confetti decoration — simplified inline SVG with geometric shapes
const CONFETTI_SHAPES = [
  { x: 10, y: 8, w: 12, h: 12, rotate: 25, color: '#0053E2' },
  { x: 85, y: 15, w: 8, h: 8, rotate: 45, color: '#cb2c90' },
  { x: 60, y: 5, w: 10, h: 10, rotate: -15, color: '#a9ddf7' },
  { x: 30, y: 20, w: 6, h: 6, rotate: 60, color: '#ffc220' },
  { x: 75, y: 30, w: 14, h: 8, rotate: -30, color: '#0053E2' },
  { x: 15, y: 35, w: 8, h: 14, rotate: 20, color: '#cb2c90' },
  { x: 50, y: 12, w: 10, h: 6, rotate: -45, color: '#a9ddf7' },
  { x: 90, y: 40, w: 6, h: 10, rotate: 35, color: '#ffc220' },
  { x: 40, y: 38, w: 8, h: 8, rotate: 0, color: '#0053E2' },
  { x: 5, y: 25, w: 10, h: 10, rotate: -20, color: '#a9ddf7' },
  { x: 70, y: 8, w: 6, h: 12, rotate: 50, color: '#ffc220' },
  { x: 95, y: 25, w: 10, h: 6, rotate: -10, color: '#cb2c90' },
  { x: 25, y: 5, w: 8, h: 8, rotate: 15, color: '#0053E2' },
  { x: 55, y: 35, w: 12, h: 6, rotate: -55, color: '#a9ddf7' },
  { x: 45, y: 25, w: 6, h: 6, rotate: 40, color: '#cb2c90' },
];

const ConfettiDecoration: React.FC = () => (
  <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120, opacity: 0.5, overflow: 'hidden' }} pointerEvents="none">
    {CONFETTI_SHAPES.map((s, i) => (
      <View
        key={i}
        style={{
          position: 'absolute',
          left: `${s.x}%`,
          top: `${s.y}%`,
          width: s.w,
          height: s.h,
          backgroundColor: s.color,
          borderRadius: s.w > s.h ? 1 : 2,
          transform: [{ rotate: `${s.rotate}deg` }],
        }}
      />
    ))}
  </View>
);

interface SuccessBottomSheetProps {
  /** Variant: simple or with "Up next" card */
  variant: '1st shift' | '3rd shift';
  /** Whether to show confetti decoration */
  confetti?: boolean;
  /** Title text */
  title?: string;
  /** Subtitle text */
  subtitle?: string;
  /** Primary button label */
  buttonLabel?: string;
  /** "Up next" goal data (for 3rd shift variant) */
  upNextGoal?: {
    category: string;
    title: string;
    timeEstimate: string;
    assignee: string;
  };
  /** Press handlers */
  onButtonPress?: () => void;
  onClose?: () => void;
  onViewDetails?: () => void;
  onBackToActions?: () => void;
}

const SuccessBottomSheetContent: React.FC<SuccessBottomSheetProps> = ({
  variant,
  confetti = true,
  title = 'Action complete!',
  subtitle = 'You completed an action and helped your team.',
  buttonLabel = 'Back to my actions',
  upNextGoal,
  onButtonPress,
  onClose,
  onViewDetails,
  onBackToActions,
}) => (
  <View style={{
    backgroundColor: c.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    overflow: 'hidden',
    position: 'relative',
  }}>
    {/* Confetti */}
    {confetti ? <ConfettiDecoration /> : null}

    {/* Close X — top right */}
    <TouchableOpacity
      onPress={onClose}
      style={{ position: 'absolute', top: 16, right: 16, width: 32, height: 32, alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
    >
      <Image source={{ uri: closeIconUri }} style={{ width: 16, height: 16 }} />
    </TouchableOpacity>

    {/* Title + subtitle (centered) */}
    <View style={{ alignItems: 'center', paddingHorizontal: 48, paddingTop: 40, paddingBottom: 16 }}>
      <Text style={{
        fontSize: 24,                            // heading/large size
        fontWeight: '700',
        lineHeight: 32,
        color: c.gray160,
        textAlign: 'center',
        fontFamily: 'EverydaySans, system-ui, sans-serif',
        marginBottom: 8,
      }}>{title}</Text>
      <Text style={{
        fontSize: 16,                            // body/medium size
        lineHeight: 24,
        color: c.gray160,
        textAlign: 'center',
        fontFamily: 'EverydaySans, system-ui, sans-serif',
      }}>{subtitle}</Text>
    </View>

    {/* 3rd shift variant: "Up next" card */}
    {variant === '3rd shift' && upNextGoal ? (
      <View style={{ backgroundColor: '#E9F1FE', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, gap: 16 }}>
        {/* Section header */}
        <Text style={{
          fontSize: 18,                          // heading/small size
          fontWeight: '700',
          lineHeight: 24,
          color: c.gray160,
          fontFamily: 'EverydaySans, system-ui, sans-serif',
        }}>Up next</Text>

        {/* Goal card */}
        <View style={{
          backgroundColor: c.white,
          borderRadius: 8,
          padding: 16,
          borderWidth: 1,
          borderColor: c.gray20,
          gap: 6,
        }}>
          {/* Category + tag */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{upNextGoal.category}</Text>
            <Tag color="brand" variant="tertiary">Up next</Tag>
          </View>
          {/* Goal title with Sidekick logo */}
          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            <View style={{ width: 16, height: 16, alignItems: 'center', justifyContent: 'center' }}>
              <Image source={{ uri: sidekickLogoUri }} style={{ width: 11, height: 16 }} resizeMode="contain" />
            </View>
            <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.blue100, fontFamily: 'EverydaySans, system-ui, sans-serif', flex: 1 }}>{upNextGoal.title}</Text>
          </View>
          {/* Time estimate */}
          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            <LdClockIcon16 color={c.gray100} size={16} />
            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{upNextGoal.timeEstimate}</Text>
          </View>
          {/* Assignee */}
          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            <LdUserIcon16 color={c.gray100} size={16} />
            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{upNextGoal.assignee}</Text>
          </View>
        </View>

        {/* View details primary button */}
        <TouchableOpacity
          onPress={onViewDetails}
          style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 12, alignItems: 'center' }}
        >
          <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>View details</Text>
        </TouchableOpacity>

        {/* "Back to my actions" link */}
        <TouchableOpacity onPress={onBackToActions} style={{ alignItems: 'center', paddingVertical: 8 }}>
          <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray160, textDecorationLine: 'underline', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonLabel}</Text>
        </TouchableOpacity>
      </View>
    ) : (
      /* 1st shift variant: simple primary button */
      <View style={{ paddingHorizontal: 16 }}>
        <TouchableOpacity
          onPress={onButtonPress}
          style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 12, alignItems: 'center' }}
        >
          <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonLabel}</Text>
        </TouchableOpacity>
      </View>
    )}

    {/* Bottom padding */}
    <View style={{ height: 24 }} />
  </View>
);

// ── BottomSheet (LD 3.5) — Figma node 9541:2212 ────────────────────────────
// Preview approximation — production uses BottomSheet from @walmart/gtp-shared-components-3
// Slides up from bottom with scrim overlay, swipe-to-dismiss, close handle, title, actions

// Close icon (X) for bottom sheet header — 16px
const CLOSE_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12.854 3.854L12.146 3.146L8 7.293L3.854 3.146L3.146 3.854L7.293 8L3.146 12.146L3.854 12.854L8 8.707L12.146 12.854L12.854 12.146L8.707 8L12.854 3.854Z" fill="#2e2f32"/></svg>`;
const closeIconUri = `data:image/svg+xml,${encodeURIComponent(CLOSE_ICON_SVG)}`;

interface BottomSheetProps {
  /** Whether the bottom sheet is visible */
  isOpen: boolean;
  /** Title displayed in the header */
  title?: React.ReactNode;
  /** Callback when close is requested */
  onClose: () => void;
  /** Action buttons at the bottom (typically ButtonGroup) */
  actions?: React.ReactNode;
  /** Whether to show the swipe-down close handle */
  showCloseHandle?: boolean;
  /** Whether to hide the close X button */
  hideCloseIcon?: boolean;
  /** Disable default content padding (for full-bleed content that manages its own padding) */
  noPadding?: boolean;
  /** Content */
  children: React.ReactNode;
}

const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  title,
  onClose,
  actions,
  showCloseHandle = false,
  hideCloseIcon = false,
  noPadding = false,
  children,
}) => {
  if (!isOpen) return null;
  return (
    <View style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 1000,
    }}>
      {/* Scrim / backdrop */}
      <TouchableOpacity
        activeOpacity={1}
        onPress={onClose}
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',    // ld-component-bottom-sheet-scrim-bg
        }}
      />

      {/* Sheet container */}
      <View style={{
        position: 'absolute',
        left: 0, right: 0, bottom: 0,
        backgroundColor: c.white,
        borderTopLeftRadius: 20,                     // ld-component-bottom-sheet-container-border-radius
        borderTopRightRadius: 20,
        paddingTop: 8,
        // Shadow / elevation
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        maxHeight: '80%',
      }}>
        {/* Close handle (optional) */}
        {showCloseHandle ? (
          <View style={{
            alignSelf: 'center',
            height: 4,
            width: 32,
            backgroundColor: '#c1c2c3',              // gray-30
            borderRadius: 4,
            marginBottom: 8,
          }} />
        ) : null}

        {/* Header: close button + title */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingBottom: 8,
          paddingTop: title ? 8 : 0,
        }}>
          {!hideCloseIcon ? (
            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 16, right: 16, bottom: 16, left: 16 }}
              style={{
                width: 32,
                height: 32,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: -6,
              }}
            >
              <Image source={{ uri: closeIconUri }} style={{ width: 16, height: 16 }} />
            </TouchableOpacity>
          ) : null}
          {title ? (
            <View style={{ flex: 1, justifyContent: 'flex-start' }}>
              {typeof title === 'string' ? (
                <Text style={{
                  fontSize: 18,                      // ld-component-bottom-sheet-title-font-size
                  fontWeight: '700',
                  lineHeight: 24,
                  color: c.gray160,
                  textAlign: 'left',
                  paddingLeft: 8,                    // ld-component-bottom-sheet-title-padding-start
                  fontFamily: 'EverydaySans, system-ui, sans-serif',
                }}>{title}</Text>
              ) : title}
            </View>
          ) : null}
        </View>

        {/* Scrollable content */}
        <RNScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: noPadding ? 0 : 16, paddingBottom: actions ? 0 : 24 }} bounces={false}>
          {children}
        </RNScrollView>

        {/* Actions (ButtonGroup) */}
        {actions ? (
          <View style={{ paddingHorizontal: 16, paddingBottom: 24, paddingTop: 16 }}>
            {actions}
          </View>
        ) : null}
      </View>
    </View>
  );
};

// ── Segmented Control (LD 3.5 + AX) — Figma node 202:367666 ────────────────
// LD Segmented: gray-20 pill bg, white selected segment, rounded 4px
// AX Segmented Control Group: bordered segments, 2px activated vs 1px default, rounded 8px

// LD Segmented (gtp-shared-components-3) — pill-toggle style
const LdSegmented: React.FC<{
  segments: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
  size?: 'small' | 'large';
  disabled?: boolean;
}> = ({ segments, selectedIndex, onChange, size = 'small', disabled = false }) => {
  const paddingV = size === 'small' ? 4 : 8;
  return (
    <View style={{
      flexDirection: 'row',
      borderRadius: 4,
      padding: 2,
      backgroundColor: c.gray20,               // ld-semantic-color-input-fill (unselected bg)
      alignItems: 'stretch',
    }} accessibilityRole="radiogroup">
      {segments.map((label, i) => {
        const isSelected = selectedIndex === i;
        const isDisabled = disabled;
        return (
          <TouchableOpacity
            key={i}
            onPress={() => !isDisabled && onChange(i)}
            activeOpacity={0.7}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected, disabled: isDisabled }}
            style={{
              flex: 1,
              borderRadius: 4,
              paddingVertical: paddingV,
              justifyContent: 'center',
              backgroundColor: isSelected ? c.white : 'transparent',
            }}
          >
            <Text style={{
              fontSize: 14,                     // body/small size
              lineHeight: 20,                   // body/small lineHeight
              fontWeight: isSelected ? '700' : '400',
              color: isDisabled ? '#abacad' : c.gray160,  // gray50 when disabled
              textAlign: 'center',
              fontFamily: 'EverydaySans, system-ui, sans-serif',
            }}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

// AX Segmented Control Group — bordered button-group style (Figma node 202:367666)
const AxSegmentedControl: React.FC<{
  segments: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
}> = ({ segments, selectedIndex, onChange }) => {
  const count = segments.length;
  return (
    <View style={{ flexDirection: 'row' }} accessibilityRole="radiogroup">
      {segments.map((label, i) => {
        const isSelected = selectedIndex === i;
        const isFirst = i === 0;
        const isLast = i === count - 1;
        return (
          <TouchableOpacity
            key={i}
            onPress={() => onChange(i)}
            activeOpacity={0.7}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            style={{
              flex: 1,
              backgroundColor: c.white,
              borderWidth: isSelected ? 2 : 1,  // activated: 2px, default: 1px
              borderColor: c.gray160,            // ld-semantic-color-input-border
              paddingVertical: 12,               // ld-primitive-scale-space-150
              paddingHorizontal: 16,             // ld-primitive-scale-space-200
              minHeight: 44,
              minWidth: 44,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: isLast ? 0 : -0.5,   // overlap borders
              borderTopLeftRadius: isFirst ? 8 : 0,
              borderBottomLeftRadius: isFirst ? 8 : 0,
              borderTopRightRadius: isLast ? 8 : 0,
              borderBottomRightRadius: isLast ? 8 : 0,
              zIndex: isSelected ? 1 : 0,        // selected on top for border overlap
            }}
          >
            <Text style={{
              fontSize: 14,                     // body/small size
              lineHeight: 20,                   // body/small lineHeight
              fontWeight: isSelected ? '700' : '400',  // bold when activated
              color: c.gray160,                 // ld-semantic-color-input-text-onfill
              textAlign: 'center',
              fontFamily: 'EverydaySans, system-ui, sans-serif',
            }}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

// ── Insight (AX) — Figma node 19376:96628 ────────────────────────────────────
// Matches allspark Insight.tsx: padV 8, padH 12, borderRadius 8, gap 8, icon 15×15
// Variants: intelligence-informed (blue10 bg, sidekick logo) | non-intelligent (gray10 bg, lightbulb)

// Sidekick logo — uses colorMagic gradient tokens (#0053E2 → #3D90EC → #79CDF6)
const SIDEKICK_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="11" height="16" viewBox="0 0 10.88 16" fill="none"><path d="M2.383 15.32a2.32 2.32 0 010-3.281l6.562-6.562.984.984a3.281 3.281 0 010 4.594l-4.265 4.265a2.32 2.32 0 01-3.281 0z" fill="url(#a)"/><path d="M.951 9.538a3.281 3.281 0 010-4.593L5.217.68a2.32 2.32 0 013.28 0 2.32 2.32 0 010 3.281L1.936 10.522.951 9.538z" fill="url(#b)"/><defs><linearGradient id="a" x1="0" y1="8" x2="10.88" y2="8" gradientUnits="userSpaceOnUse"><stop stop-color="#0053E2"/><stop offset=".5" stop-color="#3D90EC"/><stop offset="1" stop-color="#79CDF6"/></linearGradient><linearGradient id="b" x1="0" y1="8" x2="10.88" y2="8" gradientUnits="userSpaceOnUse"><stop stop-color="#0053E2"/><stop offset=".5" stop-color="#3D90EC"/><stop offset="1" stop-color="#79CDF6"/></linearGradient></defs></svg>`;
const sidekickLogoUri = `data:image/svg+xml,${encodeURIComponent(SIDEKICK_LOGO_SVG)}`;

const LIGHTBULB_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 1.25C5.43 1.25 3.75 2.93 3.75 5C3.75 6.38 4.47 7.59 5.55 8.24V9.37C5.55 9.72 5.83 10 6.18 10H8.82C9.17 10 9.45 9.72 9.45 9.37V8.24C10.53 7.59 11.25 6.38 11.25 5C11.25 2.93 9.57 1.25 7.5 1.25ZM6.25 12.5C6.25 13.19 6.81 13.75 7.5 13.75C8.19 13.75 8.75 13.19 8.75 12.5V11.25H6.25V12.5Z" fill="#74767c"/></svg>`;
const lightbulbUri = `data:image/svg+xml,${encodeURIComponent(LIGHTBULB_SVG)}`;

const Insight: React.FC<{ message: string; variant: 'intelligence-informed' | 'non-intelligent'; buttonTitle?: string; onButtonPress?: () => void }> = ({ message, variant, buttonTitle, onButtonPress }) => {
  const isAI = variant === 'intelligence-informed';
  return (
    <View style={{
      padding: 12,                                     // ld-primitive-scale-space-150
      borderRadius: 8,                                 // ld-primitive-scale-borderradius-100
      backgroundColor: isAI ? '#e9f1fe' : '#f1f1f2',  // Blue 10 / Gray 10
      gap: 16,                                         // ld-primitive-scale-space-200 (between icon+text row and button)
    }}>
      {/* Icon + Text row */}
      <View style={{ flexDirection: 'row', gap: 4, alignItems: 'flex-start' }}>
        {/* Icon container — 16×16 with paddingTop 2 for alignment */}
        <View style={{ width: 16, height: 16, marginTop: 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
          <Image
            source={{ uri: isAI ? sidekickLogoUri : lightbulbUri }}
            style={{ width: 16, height: 16 }}
            resizeMode="contain"
          />
        </View>
        <Text style={{ flex: 1, fontSize: 14, lineHeight: 20, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }} numberOfLines={2}>{message}</Text>
      </View>
      {buttonTitle ? (
        <TouchableOpacity
          onPress={onButtonPress}
          style={{
            paddingVertical: 10,
            borderRadius: 1000,
            borderWidth: 1,
            borderColor: c.gray20,
            backgroundColor: c.white,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: '700', color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonTitle}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

// ── [AX] Clocking Widget — imported from shared component ────────────────────
import { ClockingWidget } from '../components/ClockingWidget';
import type { ClockState } from '../components/ClockingWidget';

// ── [AX] Assistant Button (Squiggly) — Figma node 18097:341823 ──────────────
// Preview approximation — production code uses AssistantButton from @walmart/ax-components
// Composite SVG: body blob + right-half shadow + face (eyes + smile)
// Two states: Enabled (#4DBCF5 body) and Pressed (#10A4EE body, wider smile)

const SQUIGGLY_ENABLED_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56.63 56" fill="none">
<path d="M55.9 28.25l-2.27 4.85.47 5.33c.29 3.22-1.47 6.28-4.41 7.64l-4.86 2.26-3.06 4.39a7.44 7.44 0 01-3.66 3.42 7.5 7.5 0 01-5.17.2l-.08-.02-5.09-1.37-5.17 1.4c-3.12.84-6.44-.37-8.29-3.02l-3.07-4.39-4.86-2.26c-2.79-1.29-4.52-4.12-4.44-7.16v-.13c0-.11.01-.23.02-.34l.48-5.33-2.27-4.85A7.51 7.51 0 010 24.99c0-2 .78-3.96 2.26-5.44l3.79-3.78L7.43 10.6c.83-3.13 3.53-5.4 6.76-5.67l1.87-.16 3.47-.3.02-.01 4.36-3.07a7.47 7.47 0 015.23-1.35l.04.01a7.47 7.47 0 013.58 1.35l4.38 3.08 5.33.46c3.23.28 5.93 2.55 6.76 5.67l1.38 5.18 3.8 3.78a7.51 7.51 0 011.53 8.69z" fill="#4DBCF5"/>
<svg x="28.31" y="4.46" width="28.32" height="51.52" viewBox="0 0 28.32 51.52"><path d="M27.59 23.77l-2.27 4.85.47 5.33c.29 3.22-1.47 6.28-4.41 7.64l-4.86 2.26-3.06 4.39a7.44 7.44 0 01-3.66 3.42 7.5 7.5 0 01-5.17.2l-.08-.02L.003 49.87C12.71 51.79 13.83 40.59 13.83 40.59c2.75-.21 6.44-1.46 7.85-5.19 1.6-4.23-.82-7.07-.82-7.07 1.21-1.67 3.93-4.26 3-9.33-.93-5.12-5.87-6.84-5.87-6.84.82-10.09-9.2-12.16-9.2-12.16l5.33.46c3.23.28 5.93 2.55 6.76 5.67l1.38 5.17 3.8 3.78a7.51 7.51 0 011.53 8.69z" fill="#078ED2"/></svg>
<svg x="11.38" y="14.66" width="33.86" height="26.69" viewBox="0 0 33.863 26.6923"><path d="M33.32 18.21c-.63-1.65-1.64-3.21-2.51-3l-.53.14c-.31.61-.15 1.78.42 3.12l.39.86c-2.88 1.99-7.21 4.92-13.86 5.1-6.74.18-12.19-3.42-14.35-5.1l.35-.78c.57-1.34.76-2.56.47-3.19-.09-.21-.24-.35-.43-.42-1.02-.34-1.99 1.35-2.62 2.83-.63 1.46-.82 2.64-.53 3.24.11.22.27.36.49.42l.19.02c.5 0 1.06-.48 1.62-1.37 2.16 2.14 7.3 6.27 14.79 6.27h.01c6.99 0 12.14-4.24 14.25-6.34.48.8 1.02 1.41 1.56 1.41l.21-.02c.2-.06.36-.2.47-.41.28-.57.13-1.71-.41-3.13zM23.71 10.24h.01c.53-.01.99-.55 1.33-1.58.3-.95.47-2.21.45-3.56-.02-2.47-.69-5.1-1.88-5.1h-.01c-.23 0-.45.11-.66.32-.7.72-1.15 2.6-1.12 4.8.03 3.32.99 5.11 1.88 5.11zm-13.5.03c.9 0 1.86-1.8 1.87-5.14 0-2.17-.47-4.11-1.18-4.82-.21-.21-.43-.31-.66-.31-.9 0-1.86 1.8-1.87 5.14 0 2.17.47 4.11 1.18 4.82.21.21.43.31.66.31z" fill="#001F64"/></svg>
</svg>`;

const SQUIGGLY_PRESSED_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56.63 56" fill="none">
<path d="M55.9 28.25l-2.27 4.85.47 5.33c.29 3.22-1.47 6.28-4.41 7.64l-4.86 2.26-3.06 4.39a7.44 7.44 0 01-3.66 3.42 7.5 7.5 0 01-5.17.2l-.08-.02-5.09-1.37-5.17 1.4c-3.12.84-6.44-.37-8.29-3.02l-3.07-4.39-4.86-2.26c-2.79-1.29-4.52-4.12-4.44-7.16v-.13c0-.11.01-.23.02-.34l.48-5.33-2.27-4.85A7.51 7.51 0 010 24.99c0-2 .78-3.96 2.26-5.44l3.79-3.78L7.43 10.6c.83-3.13 3.53-5.4 6.76-5.67l1.87-.16 3.47-.3.02-.01 4.36-3.07a7.47 7.47 0 015.23-1.35l.04.01a7.47 7.47 0 013.58 1.35l4.38 3.08 5.33.46c3.23.28 5.93 2.55 6.76 5.67l1.38 5.18 3.8 3.78a7.51 7.51 0 011.53 8.69z" fill="#10A4EE"/>
<svg x="28.31" y="4.46" width="28.32" height="51.52" viewBox="0 0 28.32 51.52"><path d="M27.59 23.77l-2.27 4.85.47 5.33c.29 3.22-1.47 6.28-4.41 7.64l-4.86 2.26-3.06 4.39a7.44 7.44 0 01-3.66 3.42 7.5 7.5 0 01-5.17.2l-.08-.02L.003 49.87C12.71 51.79 13.83 40.59 13.83 40.59c2.75-.21 6.44-1.46 7.85-5.19 1.6-4.23-.82-7.07-.82-7.07 1.21-1.67 3.93-4.26 3-9.33-.93-5.12-5.87-6.84-5.87-6.84.82-10.09-9.2-12.16-9.2-12.16l5.33.46c3.23.28 5.93 2.55 6.76 5.67l1.38 5.17 3.8 3.78a7.51 7.51 0 011.53 8.69z" fill="#078ED2"/></svg>
<svg x="11.38" y="29.84" width="33.87" height="11.51" viewBox="0 0 33.863 11.5068"><path d="M33.32 3.02c-.63-1.65-1.64-3.21-2.51-3l-.53.14c-.31.61-.15 1.78.42 3.12l.39.86c-2.88 1.99-7.21 4.93-13.86 5.1-6.74.18-12.19-3.42-14.35-5.1l.35-.78c.57-1.34.76-2.56.47-3.19-.1-.21-.24-.35-.43-.42-1.02-.34-1.99 1.44-2.62 2.92-.63 1.46-.82 2.64-.53 3.25.1.22.27.36.49.42l.19.02c.5 0 1.06-.48 1.62-1.37 2.16 2.14 7.3 6.27 14.79 6.27h.01c6.99 0 12.14-4.24 14.25-6.34.48.8 1.02 1.41 1.56 1.41l.21-.02c.2-.06.36-.2.47-.41.28-.57.13-1.71-.41-3.13z" fill="#001F64"/></svg>
<svg x="33.19" y="14.66" width="3.67" height="10.23" viewBox="0 0 3.668 10.23"><path d="M1.88 10.23h.01c.54-.01 1-.55 1.33-1.58.31-.95.47-2.21.45-3.56-.02-2.47-.69-5.1-1.88-5.1h-.01c-.23 0-.45.11-.66.32-.7.72-1.15 2.6-1.12 4.8.03 3.32.99 5.11 1.88 5.11z" fill="#001F64"/></svg>
<svg x="19.75" y="14.66" width="3.71" height="10.27" viewBox="0 0 3.71 10.2722"><path d="M1.84 10.27c.9 0 1.86-1.8 1.87-5.14 0-2.17-.47-4.11-1.18-4.82-.21-.21-.43-.31-.66-.31-.9 0-1.86 1.8-1.87 5.14 0 2.17.47 4.11 1.18 4.82.21.21.43.31.66.31z" fill="#001F64"/></svg>
</svg>`;

const squigglyEnabledUri = `data:image/svg+xml,${encodeURIComponent(SQUIGGLY_ENABLED_SVG)}`;
const squigglyPressedUri = `data:image/svg+xml,${encodeURIComponent(SQUIGGLY_PRESSED_SVG)}`;

// [AX] Assistant Button — Figma node 18097:341823
// Preview approximation — production code uses AssistantButton from @walmart/ax-components
const AssistantButton: React.FC<{ onPress?: () => void; size?: number }> = ({ onPress, size = 56 }) => {
  const [pressed, setPressed] = useState(false);
  return (
    <TouchableOpacity
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
      activeOpacity={1}
      accessibilityRole="button"
      accessibilityLabel="Ask Sidekick AI assistant"
      style={{ width: size, height: size }}
    >
      <Image
        source={{ uri: pressed ? squigglyPressedUri : squigglyEnabledUri }}
        style={{ width: size, height: size }}
      />
    </TouchableOpacity>
  );
};

// ── ActionListItem ────────────────────────────────────────────────────────────
// Sidekick (AI spark) logo — gradient blue SVG from Figma
const SIDEKICK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 10.88 16" fill="none"><defs><linearGradient id="a" x1="0" y1="8" x2="10.88" y2="8" gradientUnits="userSpaceOnUse"><stop stop-color="#0053E2"/><stop offset=".5" stop-color="#3D90EC"/><stop offset="1" stop-color="#79CDF6"/></linearGradient></defs><path d="M2.383 15.32a2.32 2.32 0 010-3.281l6.562-6.562.984.984a3.487 3.487 0 010 4.593l-4.265 4.266a2.32 2.32 0 01-3.281 0z" fill="url(#a)"/><path d="M.951 9.538A3.487 3.487 0 01.951 4.945L5.217.68a2.32 2.32 0 013.281 3.28L1.936 10.523.951 9.538z" fill="url(#a)"/></svg>`;
const sidekickUri = `data:image/svg+xml,${encodeURIComponent(SIDEKICK_SVG)}`;

// ChevronRight icon — Figma LD 3.5 ChevronRight (10.5×18 viewBox)
const CHEVRON_RIGHT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 10.5 18" fill="none"><path d="M10.251 8.435A1.125 1.125 0 0110.251 9.565L1.038 18 0 16.869 8.596 9 0 1.131 1.038 0l9.213 8.435z" fill="#74767c"/></svg>`;
const chevronRightUri = `data:image/svg+xml,${encodeURIComponent(CHEVRON_RIGHT_SVG)}`;

// ── Button (LD 3.5) ─────────────────────────────────────────────────────────
// Preview approximation — production code uses Button from @walmart/gtp-shared-components-3
const LdButton: React.FC<{ children: string; variant?: 'primary' | 'secondary' | 'tertiary'; size?: 'small' | 'medium' | 'large'; isFullWidth?: boolean; onPress?: () => void }> = ({
  children, variant = 'primary', size = 'medium', isFullWidth = false, onPress,
}) => {
  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';
  const height = size === 'small' ? 32 : size === 'medium' ? 40 : 48;
  const fontSize = size === 'small' ? 14 : 16;
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        height,
        borderRadius: 20,
        backgroundColor: isPrimary ? c.blue100 : 'transparent',
        borderWidth: isSecondary ? 1.5 : 0,
        borderColor: isSecondary ? c.gray160 : 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: sp._300,
        width: isFullWidth ? '100%' : undefined,
      }}
    >
      <Text style={{ fontSize, fontWeight: '700', color: isPrimary ? c.white : c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{children}</Text>
    </TouchableOpacity>
  );
};

// ── Attribute (AX) ──────────────────────────────────────────────────────────
// Preview approximation — production code uses Attribute from @walmart/ax-components
const Attribute: React.FC<{ icon?: React.ReactNode; text: string }> = ({ icon, text }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp._50, height: 20 }}>
    {icon}
    <Text style={{ fontSize: 14, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{text}</Text>
  </View>
);

// ── Alert (LD 3.5) ──────────────────────────────────────────────────────────
// Preview approximation — production code uses Alert from @walmart/gtp-shared-components-3
const INFO_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15ZM8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8C14 11.3137 11.3137 14 8 14Z" fill="#0053E2"/><path d="M7.25 7H8.75V12H7.25V7Z" fill="#0053E2"/><path d="M8 6C8.55228 6 9 5.55228 9 5C9 4.44772 8.55228 4 8 4C7.44772 4 7 4.44772 7 5C7 5.55228 7.44772 6 8 6Z" fill="#0053E2"/></svg>`;
const infoIconUri = `data:image/svg+xml,${encodeURIComponent(INFO_ICON_SVG)}`;

const LdAlert: React.FC<{ variant?: 'info' | 'error' | 'warning' | 'success'; children: React.ReactNode; actionButtonLabel?: string }> = ({
  variant = 'info', children, actionButtonLabel,
}) => {
  // Token values sourced from @livingdesign/tokens Alert component tokens
  const bgMap = { info: '#e6f1fc', error: '#fde8e8', warning: '#fff3cd', success: '#e8f5e9' };
  const borderMap = { info: '#0053e2', error: '#de1c24', warning: '#ffc21f', success: '#1c6e1c' };
  const textMap = { info: '#004ab5', error: '#b91c1c', warning: '#92400e', success: '#166534' };
  return (
    <View style={{
      backgroundColor: bgMap[variant],
      borderWidth: 1,
      borderLeftWidth: 4,
      borderColor: borderMap[variant],
      borderRadius: rad.card,
      paddingHorizontal: sp._150 - 1,
      paddingLeft: sp._150 - 4,
      paddingVertical: sp._150 - 2,
      flexDirection: 'row',
      alignItems: 'flex-start',
    }}>
      <View style={{ marginRight: sp._100, marginTop: 2 }}>
        <Image source={{ uri: infoIconUri }} style={{ width: 16, height: 16 }} />
      </View>
      {/* Content uses flexWrap: 'wrap' — action link flows inline after text, wrapping naturally (matches real LD Alert) */}
      <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'flex-start' }}>
        <Text style={{ fontSize: 14, lineHeight: 20, color: textMap[variant], fontFamily: 'EverydaySans, system-ui, sans-serif', marginRight: sp._50, maxWidth: '95%' }}>{children}</Text>
        {actionButtonLabel ? (
          <TouchableOpacity>
            <Text style={{ fontSize: 14, lineHeight: 20, color: textMap[variant], fontFamily: 'EverydaySans, system-ui, sans-serif', textDecorationLine: 'underline' }}>{actionButtonLabel}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const ActionListItem: React.FC<{
  title: string;
  actionType?: string;
  description?: string;
  eyebrowText?: string;
  showDivider?: boolean;
  isLoading?: boolean;
  statusTag?: React.ReactNode;
  insight?: React.ReactNode;
  alert?: React.ReactNode;
  disabled?: boolean;
  sidekickAssigned?: boolean;
  attributes?: React.ReactNode[];
  buttonGroup?: React.ReactNode;
}> = ({
  title, actionType, description, eyebrowText, showDivider, isLoading, statusTag, insight, alert, disabled, sidekickAssigned, attributes, buttonGroup,
}) => {
  if (isLoading) {
    return (
      <View style={{ paddingHorizontal: sp._200, paddingVertical: sp._200 }}>
        <View style={{ height: 16, width: '60%', backgroundColor: c.gray20, borderRadius: rad.tag, marginBottom: sp._100 }} />
        <View style={{ height: 12, width: '40%', backgroundColor: c.gray10, borderRadius: rad.tag }} />
      </View>
    );
  }
  return (
    <View style={{ paddingHorizontal: sp._200 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingVertical: sp._200 }}>
        {/* Main content */}
        <View style={{ flex: 1 }}>
          {eyebrowText ? <Text style={{ fontSize: 12, lineHeight: 16, color: '#515357', marginBottom: sp._50, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{eyebrowText}</Text> : null}
          {/* Title row — with optional sidekick logo + status tag */}
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: sp._100 }}>
            {sidekickAssigned ? (
              <View style={{ paddingTop: sp._50 }}>
                <Image source={{ uri: sidekickUri }} style={{ width: 16, height: 16 }} />
              </View>
            ) : null}
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: disabled ? c.gray40 : sidekickAssigned ? c.blue100 : c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{title}</Text>
            </View>
            {statusTag}
          </View>
          {description ? <Text style={{ fontSize: 14, color: c.gray120, marginTop: sp._25, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{description}</Text> : null}
          {/* Attribute slots */}
          {attributes && attributes.length > 0 ? (
            <View style={{ marginTop: sp._100, gap: sp._50, paddingBottom: sp._50 }}>
              {attributes.map((attr, i) => <View key={i}>{attr}</View>)}
            </View>
          ) : null}
          {/* Alert slot */}
          {alert ? <View style={{ marginTop: sp._150 }}>{alert}</View> : null}
          {/* Button slot */}
          {buttonGroup ? <View style={{ marginTop: sp._150 }}>{buttonGroup}</View> : null}
        </View>
        {/* Action type */}
        {actionType === 'chevron' ? (
          <View style={{ paddingLeft: sp._200, paddingTop: sp._50 }}>
            <Image source={{ uri: chevronRightUri }} style={{ width: 24, height: 24 }} />
          </View>
        ) : null}
      </View>
      {insight ? <View style={{ paddingBottom: sp._150 }}>{insight}</View> : null}
      {showDivider ? <View style={{ height: 1, backgroundColor: c.gray20 }} /> : null}
    </View>
  );
};

// ── TeamSwitcher (AX) ────────────────────────────────────────────────────────
// Preview approximation — production code uses TeamSwitcherFilter from allspark my-walmart-hub
// Figma node 202:361764. Full-width navy pill trigger (fillBrandBold #001E60, team image + name + chevron).
// Opens a BottomSheet in production — interaction deferred for future Figma refinement.

const CHEVRON_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 15.5L4.5 8L5.92 6.58L12 12.66L18.08 6.58L19.5 8L12 15.5Z" fill="white"/></svg>`;
const chevronDownUri = `data:image/svg+xml,${encodeURIComponent(CHEVRON_DOWN_SVG)}`;

// TeamSwitcher — navy pill trigger (same bg as Clock in / Clock out / Start meal buttons)
const TeamSwitcher: React.FC<{
  teamName: string;
  teamImageUri: string;
}> = ({ teamName, teamImageUri }) => (
  <View
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.navy, // fillBrandBold — same as clocking action buttons
      borderRadius: 1000,
      paddingVertical: sp._100,
      paddingLeft: sp._100,
      paddingRight: sp._200,
      gap: sp._150,
    }}
  >
    {/* Team illustration in light blue circle */}
    <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#C9DCFD', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <Image source={{ uri: teamImageUri }} style={{ width: 48, height: 48, borderRadius: 24 }} />
    </View>
    {/* Team name */}
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }} numberOfLines={1}>{teamName}</Text>
    </View>
    {/* Chevron */}
    <Image source={{ uri: chevronDownUri }} style={{ width: 24, height: 24 }} />
  </View>
);

// ── Team Switcher Bottom Sheet (AX) — "Update team" design ──────────────────
// Search bar, "All other teams" with team cards organized by category,
// Cancel/Apply footer. Matches latest Figma screenshot.

const SEARCH_ICON_GRAY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16" fill="none"><path d="M11.5 10h-.79l-.28-.27a5.5 5.5 0 001.48-4.23C11.54 2.98 9.52 1 7 1S2.46 2.98 2.09 5.5A5.506 5.506 0 007 12c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l4 3.99L16.49 14l-4-3.99zm-4.5 0C5.01 10 3 7.99 3 6s2.01-4 4-4 4 2.01 4 4-2.01 4-4 4z" fill="#74767c"/></svg>`;
const searchIconGrayUri = `data:image/svg+xml,${encodeURIComponent(SEARCH_ICON_GRAY_SVG)}`;

// Close X icon (24×24)
const CLOSE_X_CS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" fill="#2e2f32"/></svg>`;
const closeXCsUri = `data:image/svg+xml,${encodeURIComponent(CLOSE_X_CS_SVG)}`;

// Team categories — alphabetical, "/" name format
const TEAM_CATEGORIES: { category: string; teams: { name: string; illustrationKey: string }[] }[] = [
  { category: 'Asset Protection', teams: [
    { name: 'Asset Protection', illustrationKey: 'Asset Protection' },
  ]},
  { category: 'Digital', teams: [
    { name: 'Digital', illustrationKey: 'Digital' },
  ]},
  { category: 'Food & Consumables', teams: [
    { name: 'Deli/Bakery', illustrationKey: 'Deli & Bakery' },
    { name: 'Food/Consumables', illustrationKey: 'Food & Consumables' },
    { name: 'Health & Beauty', illustrationKey: 'Health & Beauty' },
    { name: 'Meat/Produce', illustrationKey: 'Placeholder' },
  ]},
  { category: 'Front End', teams: [
    { name: 'Front End', illustrationKey: 'Front End' },
  ]},
  { category: 'General Merchandise', teams: [
    { name: 'Apparel', illustrationKey: 'Apparel' },
    { name: 'Entertainment', illustrationKey: 'Entertainment' },
    { name: 'Hardlines', illustrationKey: 'Hardlines' },
    { name: 'Home', illustrationKey: 'Home' },
    { name: 'Seasonal', illustrationKey: 'Seasonal' },
  ]},
  { category: 'Stocking', teams: [
    { name: 'Stocking Day 1', illustrationKey: 'Stocking Day' },
    { name: 'Stocking Day 2', illustrationKey: 'Stocking Day' },
    { name: 'Stocking Overnight', illustrationKey: 'Stocking ON' },
  ]},
  { category: 'Total store', teams: [
    { name: 'Total Store', illustrationKey: 'Store' },
    { name: 'Food Store', illustrationKey: 'Store' },
    { name: 'Management', illustrationKey: 'Placeholder' },
  ]},
];

/** Team card — rounded bordered card with illustration + name (selected state) */
const TeamCard: React.FC<{ name: string; illustrationKey: string; selected?: boolean; onPress?: () => void }> = ({ name, illustrationKey, selected, onPress }) => {
  const imgUri = TEAM_ILLUSTRATION_SVGS[illustrationKey] || TEAM_ILLUSTRATION_SVGS['Placeholder'];
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={{
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingVertical: 12, paddingHorizontal: 16,
        borderRadius: 12, borderWidth: 1,
        borderColor: selected ? c.blue100 : c.gray20,
        backgroundColor: selected ? c.blue5 : c.white,
        marginBottom: 8,
      }}
    >
      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#C9DCFD', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <Image source={{ uri: imgUri }} style={{ width: 40, height: 40, borderRadius: 20 }} />
      </View>
      <Text style={{ flex: 1, fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{name}</Text>
    </TouchableOpacity>
  );
};

// TeamSwitcherBottomSheetContent — "Update team" sheet content
const TeamSwitcherBottomSheetContent: React.FC<{
  currentTeam?: string;
  onSelectTeam?: (teamName: string) => void;
  onClose?: () => void;
}> = ({ currentTeam = 'Total store', onSelectTeam, onClose }) => {
  const [pendingTeam, setPendingTeam] = React.useState(currentTeam);

  return (
    <View style={{ flex: 1 }}>
      {/* Header — "Update team" + X */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingTop: 20, paddingBottom: 16, paddingHorizontal: 16, position: 'relative' } as any}>
        <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Update team</Text>
        <TouchableOpacity onPress={onClose} style={{ position: 'absolute', right: 16, top: 20, padding: 4 } as any}>
          <Image source={{ uri: closeXCsUri }} style={{ width: 24, height: 24 }} />
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 20 }}>
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          borderRadius: 12, borderWidth: 1, borderColor: c.gray20,
          paddingHorizontal: 16, height: 48, gap: 10,
        }}>
          <Image source={{ uri: searchIconGrayUri }} style={{ width: 20, height: 20 }} />
          <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray80, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Search</Text>
        </View>
      </View>

      {/* "All other teams" header */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 4 }}>
        <Text style={{ fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>All other teams</Text>
        <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif', marginTop: 4, marginBottom: 16 }}>You can view any team, just choose one.</Text>
      </View>

      {/* Team categories with card rows */}
      {TEAM_CATEGORIES.map(cat => (
        <View key={cat.category} style={{ paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', marginTop: 8, marginBottom: 8 }}>{cat.category}</Text>
          {cat.teams.map(team => (
            <TeamCard
              key={`${cat.category}-${team.name}`}
              name={team.name}
              illustrationKey={team.illustrationKey}
              selected={pendingTeam === team.name}
              onPress={() => setPendingTeam(team.name)}
            />
          ))}
        </View>
      ))}
      <View style={{ height: 16 }} />

      {/* Footer — Cancel + Apply */}
      <View style={{
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 16, paddingVertical: 16,
        borderTopWidth: 1, borderTopColor: c.gray20,
        backgroundColor: c.white,
      }}>
        <TouchableOpacity onPress={onClose} style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', textDecorationLine: 'underline' }}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onSelectTeam?.(pendingTeam)}
          style={{
            flex: 1, marginLeft: 16,
            backgroundColor: c.blue100, borderRadius: 1000,
            paddingVertical: 14, alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: '700', color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// TeamSwitcherDemo — pill trigger + static preview + live bottom sheet
const TeamSwitcherDemo: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const [selectedTeam, setSelectedTeam] = React.useState('Total store');

  const getIllustrationKey = (teamName: string): string => {
    for (const cat of TEAM_CATEGORIES) {
      const found = cat.teams.find(t => t.name === teamName);
      if (found) return found.illustrationKey;
    }
    return 'Store';
  };

  return (
    <View style={{ gap: sp._200 }}>
      {/* Pill trigger + live open button */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <View>
          <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Pill trigger</Text>
          <TeamSwitcher
            teamName={selectedTeam}
            teamImageUri={TEAM_ILLUSTRATION_SVGS[getIllustrationKey(selectedTeam)] || TEAM_ILLUSTRATION_SVGS['Placeholder']}
          />
        </View>
        <TouchableOpacity onPress={() => setOpen(true)} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 10, paddingHorizontal: 24, alignItems: 'center', alignSelf: 'flex-end' }}>
          <Text style={{ color: c.white, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open live sheet</Text>
        </TouchableOpacity>
      </View>

      {/* Static inline preview — "Update team" sheet */}
      <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
        <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>Bottom sheet content (static preview)</Text>
        <View style={{ backgroundColor: c.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: 500, overflow: 'hidden' }}>
          <TeamSwitcherBottomSheetContent
            currentTeam={selectedTeam}
            onClose={() => {}}
            onSelectTeam={() => {}}
          />
        </View>
      </View>

      {/* Live bottom sheet */}
      <BottomSheet isOpen={open} onClose={() => setOpen(false)} showCloseHandle noPadding>
        <TeamSwitcherBottomSheetContent
          currentTeam={selectedTeam}
          onClose={() => setOpen(false)}
          onSelectTeam={(name) => {
            setSelectedTeam(name);
            setOpen(false);
          }}
        />
      </BottomSheet>
    </View>
  );
};

// ── BottomNav ─────────────────────────────────────────────────────────────────
const BottomNav: React.FC<{ items: { key: string; label: string; icon: React.ComponentType<IconProps> }[]; activeItem: string }> = ({ items, activeItem }) => (
  <View style={{ flexDirection: 'row', backgroundColor: c.white, borderTopWidth: 1, borderTopColor: c.gray20, paddingBottom: sp._200, paddingTop: sp._100 }}>
    {items.map(item => {
      const active = item.key === activeItem;
      const Icon = item.icon;
      return (
        <View key={item.key} style={{ flex: 1, alignItems: 'center', gap: sp._50 }}>
          {active ? <View style={{ position: 'absolute', top: 0, width: 32, height: 3, backgroundColor: c.blue100, borderRadius: rad.pill }} /> : null}
          <Icon color={active ? c.blue100 : c.gray100} size={24} />
          <Text style={{ fontSize: 12, color: active ? c.blue100 : c.gray100, fontWeight: active ? '700' : '400' }}>{item.label}</Text>
        </View>
      );
    })}
  </View>
);

// ── [AX] BottomNav — Figma node 26618:250386 ────────────────────────────────
// Full-spec bottom tab navigation with elevation shadow, FAB overlay, and home indicator.
// Props: activeItem (enum of tab keys), fab (boolean for Squiggly FAB overlay)
// Tokens: bottomnav-fill (#fff), text-onfill-activated (#0053E2), text-onfill (#74767C)
// Shadow: elevation/300 (0 -4px 16px rgba(0,0,0,0.08))

type AxBottomNavItem = { key: string; label: string; icon: React.ComponentType<IconProps> };

const AxBottomNav: React.FC<{
  items?: AxBottomNavItem[];
  activeItem?: string;
  fab?: boolean;
  onTabPress?: (key: string) => void;
}> = ({ items, activeItem = '', fab = true, onTabPress }) => {
  const activeColor = '#0053E2';   // --ld-semantic-color-bottomnav-text-onfill-activated
  const inactiveColor = '#74767C'; // --ld-semantic-color-bottomnav-text-onfill
  const hasNav = items && items.length > 0;

  return (
    <View style={axBottomNavStyles.wrapper}>
      {/* FAB — always 16px above nav, or 16px from bottom when no nav */}
      {fab ? (
        <View style={[
          axBottomNavStyles.fabContainer,
          { top: -(56 + 16) }, // FAB height (56) + 16px gap above nav
        ]}>
          <AssistantButton onPress={() => {}} size={56} />
        </View>
      ) : null}

      {/* Nav container with elevation shadow */}
      {hasNav ? (
        <View style={axBottomNavStyles.container}>
          {/* Tab items */}
          <View style={axBottomNavStyles.tabRow}>
            {items.map(item => {
              const active = item.key === activeItem;
              const Icon = item.icon;
              return (
                <TouchableOpacity
                  key={item.key}
                  onPress={() => onTabPress?.(item.key)}
                  activeOpacity={0.7}
                  style={axBottomNavStyles.tabItem}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={item.label}
                >
                  <Icon color={active ? activeColor : inactiveColor} size={24} />
                  <Text style={[
                    axBottomNavStyles.tabLabel,
                    { color: active ? activeColor : inactiveColor, fontWeight: active ? '700' : '400' },
                  ]}>{item.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Home indicator */}
          <View style={axBottomNavStyles.homeIndicatorContainer}>
            <View style={axBottomNavStyles.homeIndicatorBar} />
          </View>
        </View>
      ) : null}
    </View>
  );
};

// Standalone FAB — 16px from bottom-right, no nav
const AxFloatingFab: React.FC<{ onPress?: () => void }> = ({ onPress }) => (
  <View style={{ position: 'absolute' as const, bottom: 16, right: 16 }}>
    <AssistantButton onPress={onPress ?? (() => {})} size={56} />
  </View>
);

const axBottomNavStyles = StyleSheet.create({
  wrapper: {
    position: 'relative' as const,
  },
  fabContainer: {
    position: 'absolute' as const,
    right: 16,
    zIndex: 10,
  },
  container: {
    backgroundColor: '#FFFFFF', // --ld-semantic-color-bottomnav-fill
    // elevation/300 shadow
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    // @ts-ignore — web elevation
    boxShadow: '0 -4px 16px rgba(0,0,0,0.08)',
  },
  tabRow: {
    flexDirection: 'row' as const,
    paddingTop: 12,
    paddingBottom: 8,
  },
  tabItem: {
    flex: 1,
    minWidth: 48,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 4,
  },
  tabLabel: {
    fontSize: 12,
    lineHeight: 16,
  },
  homeIndicatorContainer: {
    height: 34,
    alignItems: 'center' as const,
    justifyContent: 'flex-start' as const,
    paddingTop: 8,
  },
  homeIndicatorBar: {
    width: 134,
    height: 5,
    borderRadius: 100,
    backgroundColor: '#2E2F32', // gray-160
  },
});

// ── Divider ──────────────────────────────────────────────────────────────────
const Divider: React.FC<{ variant?: string }> = ({ variant = 'thin' }) => {
  const h = variant === 'hairline' ? StyleSheet.hairlineWidth : variant === 'thin' ? 1 : variant === 'medium' ? 2 : variant === 'thick' ? 4 : 8;
  return <View style={{ height: h, backgroundColor: c.gray20, width: '100%' }} />;
};

// ── ListItemSkeleton ─────────────────────────────────────────────────────────
const ListItemSkeleton: React.FC<{ lineCount?: number }> = ({ lineCount = 2 }) => (
  <View style={{ padding: sp._200, gap: sp._100 }}>
    {Array.from({ length: lineCount }).map((_, i) => (
      <View key={i} style={{ height: i === 0 ? 16 : 12, width: i === 0 ? '65%' : '45%', backgroundColor: i === 0 ? c.gray20 : c.gray10, borderRadius: rad.tag }} />
    ))}
  </View>
);

// ── GoalListItem ─────────────────────────────────────────────────────────────
const GoalListItem: React.FC<{ title: string; statusTag?: React.ReactNode; showDivider?: boolean }> = ({ title, statusTag, showDivider }) => (
  <View>
    <View style={{ flexDirection: 'row', alignItems: 'center', padding: sp._200, gap: sp._150 }}>
      <View style={{ width: 48, height: 48, borderRadius: rad.tag, backgroundColor: c.gray20 }} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: c.gray160 }}>{title}</Text>
        {statusTag ? <View style={{ marginTop: sp._50 }}>{statusTag}</View> : null}
      </View>
      <Text style={{ fontSize: 22, color: c.gray80 }}>›</Text>
    </View>
    {showDivider ? <View style={{ height: 1, backgroundColor: c.gray20, marginHorizontal: sp._200 }} /> : null}
  </View>
);

// ── ClockedOut ───────────────────────────────────────────────────────────────
const ClockedOut: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: sp._400, backgroundColor: c.gray5 }}>
    <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: c.gray10, justifyContent: 'center', alignItems: 'center', marginBottom: sp._300 }}>
      <ClockIcon color={c.gray80} size={32} />
    </View>
    <Text style={{ fontSize: 20, fontWeight: '700', color: c.gray160, textAlign: 'center' }}>{title}</Text>
    {subtitle ? <Text style={{ fontSize: 16, color: c.gray120, textAlign: 'center', marginTop: sp._100 }}>{subtitle}</Text> : null}
  </View>
);


// =============================================================================
// SECTION & CARD DEFINITIONS
// =============================================================================

interface CardEntry { id: string; title: string; description: string; preview: React.ReactNode; wide?: boolean; }
interface Section { id: string; title: string; entries: CardEntry[]; }

const useSections = (): Section[] => {
  return [
    {
      id: 'figma', title: 'For You',
      entries: [
        {
          id: 'ax-app-header', title: '[AX] App Header', description: 'Figma node 180:235725. Blue topnav with MenuIcon, Heading large, trailing ChatIcon + AssociateAvatar (40px, clock-in dot). Sourced from allspark Header.tsx + AssociateAvatar.tsx.',
          preview: (
            <View style={{ borderRadius: 8, overflow: 'hidden' }}>
              <AxAppHeaderDemo />
            </View>
          ),
        },
        {
          id: 'clocking-widget', title: '[AX] Clocking Widget', description: 'Figma node 18411:4560. Full-width clocking status card with blue bg (#0053E2). 4 states: Clocked in (Start meal + Clock out + More), Clocked out (Clock in + View timecard), On meal (End meal + View timecard), Not scheduled (Clock in + View timecard). Shows role, schedule, meal break, store/WM week attributes with icons.',
          wide: true,
          preview: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Clocked In</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                  <ClockingWidget clockState="clocked-in" role="Sales Associate" />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Clocked Out</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                  <ClockingWidget clockState="clocked-out" role="Sales Associate" />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>On Meal</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                  <ClockingWidget clockState="on-meal" role="Sales Associate" />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Not Scheduled</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                  <ClockingWidget clockState="not-scheduled" />
                </View>
              </View>
            </div>
          ),
        },
      ],
    },
    {
      id: 'todays-plan', title: "Today's Plan",
      entries: [
        {
          id: 'team-switcher', title: '[AX] Team Switcher', description: 'Figma node 242:544. Navy pill trigger (team image + name + chevron) opens a full BottomSheet with: shift filter pills, search bar, "Your saved teams" (with Primary tag), and "All other teams" organized by category. Uses real team illustrations from teamIllustrationData.ts. Based on allspark TeamSwitcherFilter.',
          wide: true,
          preview: (
            <TeamSwitcherDemo />
          ),
        },
        {
          id: 'todays-freight', title: "[AX] Today's Freight", description: "Figma node 202:361760. Widget with WidgetHeader (heading/large + body/medium subtitle), Truck Goal Illustration (80px rounded), AttributeLarge rows (blue truck icon + bold value + description text), optional warning Alert, and full-width secondary Button.",
          preview: (
            <View style={{ gap: sp._200 }}>
              <View style={{ borderRadius: 8, overflow: 'hidden', backgroundColor: c.white }}>
                <TodaysFreight
                  attributes={[
                    { boldValue: '3 of 5', description: 'warehouse trucks arrived' },
                    { boldValue: '7 of 17', description: 'DSD trucks arrived' },
                  ]}
                />
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>With alert</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden', backgroundColor: c.white }}>
                  <TodaysFreight
                    attributes={[
                      { boldValue: '1 of 4', description: 'warehouse trucks arrived' },
                      { boldValue: '0 of 8', description: 'DSD trucks arrived' },
                    ]}
                    alertMessage="GM truck delayed — expected ETA 2:30 PM"
                  />
                </View>
              </View>
            </View>
          ),
        },
      ],
    },
    {
      id: 'nav', title: 'Navigation Components',
      entries: [
        {
          id: 'header', title: 'Header', description: 'Main screen header — screen, subScreen, overlayScreen variants. Exports BASE_HEADER_HEIGHT = 64.',
          preview: (
            <Header
              headerTitle={<View><Text style={{ fontSize: 12, color: c.gray120 }}>Good morning</Text><Text style={{ fontSize: 18, fontWeight: '700', color: c.gray160 }}>Jane Smith</Text></View>}
              AssociateAvatar={<AssociateAvatar associateName="Jane Smith" isClockedIn size="small" />}
              headerRight={<TimeChip variant={TIME_CHIP_VARIANT.CLOCKEDIN} onPress={() => {}} duration={135} />}
            />
          ),
        },
        {
          id: 'bottom-nav', title: 'BottomNav', description: 'Fully controlled bottom tab bar. Icon is ComponentType ref — BottomNav injects color + size.',
          preview: (
            <BottomNav
              items={[
                { key: 'home', label: 'For You', icon: HomeIcon },
                { key: 'tasks', label: 'Tasks', icon: CheckCircleIcon },
                { key: 'schedule', label: 'Schedule', icon: CalendarIcon },
                { key: 'team', label: 'My Team', icon: GridIcon },
                { key: 'me', label: 'Me', icon: UserIcon },
              ]}
              activeItem="home"
            />
          ),
        },
        {
          id: 'ax-bottom-nav', title: '[AX] Bottom Nav', description: 'Figma node 26618:250386. Full-spec bottom tab navigation with elevation/300 shadow, 5 equal tabs, home indicator bar (134×5px), and Squiggly FAB overlay (always present). Active tab: blue icon + bold label (#0053E2). Inactive: gray (#74767C). FAB can also float standalone without nav.',
          wide: true,
          preview: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Nav + FAB — "For You" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'home', label: 'For You', icon: HomeIcon },
                      { key: 'tasks', label: 'Tasks', icon: CheckCircleIcon },
                      { key: 'schedule', label: 'Schedule', icon: CalendarIcon },
                      { key: 'team', label: 'My Team', icon: GridIcon },
                      { key: 'me', label: 'Me', icon: UserIcon },
                    ]}
                    activeItem="home"
                  />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Nav + FAB — "Tasks" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'home', label: 'For You', icon: HomeIcon },
                      { key: 'tasks', label: 'Tasks', icon: CheckCircleIcon },
                      { key: 'schedule', label: 'Schedule', icon: CalendarIcon },
                      { key: 'team', label: 'My Team', icon: GridIcon },
                      { key: 'me', label: 'Me', icon: UserIcon },
                    ]}
                    activeItem="tasks"
                  />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Floating FAB only (no nav) — 16px from bottom-right</Text>
                <View style={{ height: 90, backgroundColor: c.gray5, borderRadius: rad.card, justifyContent: 'flex-end', position: 'relative' }}>
                  <AxFloatingFab />
                </View>
              </View>
            </div>
          ),
        },
        {
          id: 'ax-bottom-nav-3tab', title: '[AX] Bottom Nav — 3 Tab', description: 'MyWalmart 3-tab bottom navigation using real AX icons: Bullet List (For You), Calendar (Today\'s Plan), Your Team (My Team). Figma component: [AX] BottomNav. Each icon uses the 1024×1024 IcoMoon path from the AX icon library.',
          wide: true,
          preview: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>3-Tab Nav + FAB — "For You" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'foryou', label: 'For You', icon: BulletListIcon },
                      { key: 'plan', label: "Today's Plan", icon: AxCalendarIcon },
                      { key: 'team', label: 'My Team', icon: YourTeamIcon },
                    ]}
                    activeItem="foryou"
                  />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>3-Tab Nav + FAB — "Today's Plan" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'foryou', label: 'For You', icon: BulletListIcon },
                      { key: 'plan', label: "Today's Plan", icon: AxCalendarIcon },
                      { key: 'team', label: 'My Team', icon: YourTeamIcon },
                    ]}
                    activeItem="plan"
                  />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>3-Tab Nav + FAB — "My Team" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'foryou', label: 'For You', icon: BulletListIcon },
                      { key: 'plan', label: "Today's Plan", icon: AxCalendarIcon },
                      { key: 'team', label: 'My Team', icon: YourTeamIcon },
                    ]}
                    activeItem="team"
                  />
                </View>
              </View>
            </div>
          ),
        },
        {
          id: 'ax-segmented-control', title: '[AX] Segmented Control Group', description: 'Figma node 202:367666. Bordered button-group style segmented control. Selected: 2px border + bold text. Unselected: 1px border + regular text. Supports 2–4 segments. Min touch target 44px.',
          preview: (() => {
            const AxSegDemo = () => {
              const [idx2, setIdx2] = React.useState(0);
              const [idx3, setIdx3] = React.useState(1);
              return (
                <View style={{ gap: sp._200 }}>
                  <View>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>2 segments</Text>
                    <AxSegmentedControl segments={['View by work', 'View by associate']} selectedIndex={idx2} onChange={setIdx2} />
                  </View>
                  <View>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>3 segments</Text>
                    <AxSegmentedControl segments={['Daily', 'Weekly', 'Monthly']} selectedIndex={idx3} onChange={setIdx3} />
                  </View>
                </View>
              );
            };
            return <AxSegDemo />;
          })(),
        },
        {
          id: 'ld-segmented', title: '[LD 3.5] Segmented', description: 'gtp-shared-components-3 Segmented + Segment. Pill-toggle style: gray-20 bg, white selected segment, rounded 4px. Sizes: small (padV 4) and large (padV 8).',
          preview: (() => {
            const LdSegDemo = () => {
              const [idx, setIdx] = React.useState(0);
              const [idx2, setIdx2] = React.useState(1);
              return (
                <View style={{ gap: sp._200 }}>
                  <View>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>small (default)</Text>
                    <LdSegmented segments={['First', 'Second', 'Third']} selectedIndex={idx} onChange={setIdx} size="small" />
                  </View>
                  <View>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>large</Text>
                    <LdSegmented segments={['Week', 'Month']} selectedIndex={idx2} onChange={setIdx2} size="large" />
                  </View>
                </View>
              );
            };
            return <LdSegDemo />;
          })(),
        },
        {
          id: 'time-chip', title: 'TimeChip', description: 'Clock-status chip. Always use TIME_CHIP_VARIANT enum: CLOCKEDIN, CLOCKEDOUT, MEAL.',
          preview: (
            <View style={{ flexDirection: 'row', gap: sp._100, flexWrap: 'wrap' }}>
              <TimeChip variant={TIME_CHIP_VARIANT.CLOCKEDIN} onPress={() => {}} duration={135} />
              <TimeChip variant={TIME_CHIP_VARIANT.CLOCKEDOUT} onPress={() => {}} />
              <TimeChip variant={TIME_CHIP_VARIANT.MEAL} onPress={() => {}} duration={30} />
            </View>
          ),
        },
        {
          id: 'associate-avatar', title: '[AX] AssociateAvatar', description: 'Figma node 17898:206736. Circular avatar with photo, initials, or placeholder. Sizes: Large (64px), Small (40px). Clock status dot: 12px ring with 8px green (clocked-in) or gray outline (clocked-out). Roles: associate, lead, area-manager, store-manager, human-resources, market-manager, placeholder.',
          preview: (
            <View style={{ gap: sp._200 }}>
              {/* Row 1: Photo + Initials + Placeholder — Large */}
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Large (64px) — Photo, Initials, Clocked Out, Placeholder</Text>
                <View style={{ flexDirection: 'row', gap: sp._200, alignItems: 'center' }}>
                  <AssociateAvatar associateName="Alex Carter" isClockedIn size="large" imageUrl="https://i.pravatar.cc/128?img=32" />
                  <AssociateAvatar associateName="Beth Karlov" isClockedIn size="large" />
                  <AssociateAvatar associateName="Daniel Kim" isClockedIn={false} size="large" />
                  <AssociateAvatar associateName="" isClockedIn={false} size="large" role="placeholder" />
                </View>
              </View>
              {/* Row 2: Same variants — Small */}
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Small (40px) — Photo, Initials, Clocked Out, Placeholder</Text>
                <View style={{ flexDirection: 'row', gap: sp._200, alignItems: 'center' }}>
                  <AssociateAvatar associateName="Alex Carter" isClockedIn size="small" imageUrl="https://i.pravatar.cc/80?img=32" />
                  <AssociateAvatar associateName="Beth Karlov" isClockedIn size="small" />
                  <AssociateAvatar associateName="Daniel Kim" isClockedIn={false} size="small" />
                  <AssociateAvatar associateName="" isClockedIn={false} size="small" role="placeholder" />
                </View>
              </View>
            </View>
          ),
        },
        {
          id: 'mega-nav', title: '[AX] Mega Nav', description: 'Figma node 123:11999. Slide-in navigation drawer from left edge. Navy quick-action bar (Time clock, Ask Sam, Scan item, Notes), two-column body: left icon rail (Me, Inventory, Checkout & returns, Facility management, GIF link, Sign out) + right scrollable menu. Animated slide + scrim overlay. Tap menu button in header to open.',
          wide: true,
          preview: (() => {
            const MegaNavDemo = () => {
              const [open, setOpen] = React.useState(false);
              return (
                <View style={{ gap: sp._150 }}>
                  {/* Trigger: header with working menu button */}
                  <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                    <AxAppHeader
                      headerTitle="For You"
                      variant="screen"
                      bannerOnClose={() => {}}
                      headerLeft={{
                        icon: <MenuIcon color="#ffffff" size={24} />,
                        onPress: () => setOpen(true),
                        accessibilityLabel: 'Open navigation menu',
                      }}
                    />
                  </View>

                  <Text style={{ fontSize: 12, color: c.gray100, fontFamily: 'monospace', textAlign: 'center' }}>↑ Tap the menu icon to open the MegaNav</Text>

                  {/* Static anatomy preview */}
                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>Anatomy (static preview)</Text>
                    <View style={{ height: 320, backgroundColor: c.white, position: 'relative', overflow: 'hidden' }}>
                      {/* Navy quick bar */}
                      <View style={{ backgroundColor: '#002D58', paddingHorizontal: 12, paddingTop: 12, paddingBottom: 16, gap: 12 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#6DD400', borderWidth: 1, borderColor: '#2A8703' }} />
                          <Text style={{ fontSize: 12, color: c.white, textDecorationLine: 'underline', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Time clock</Text>
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                          {([
                            { label: 'Ask Sam', paths: ['M11.3018 12.0089C10.2107 12.9387 8.79592 13.5 7.25 13.5C3.79822 13.5 1 10.7018 1 7.25C1 3.79822 3.79822 1 7.25 1C10.7018 1 13.5 3.79822 13.5 7.25C13.5 8.79588 12.9388 10.2107 12.0089 11.3018L14.3536 13.6464L13.6465 14.3535L11.3018 12.0089ZM12.5 7.25C12.5 4.35051 10.1495 2 7.25 2C4.35051 2 2 4.35051 2 7.25C2 10.1495 4.35051 12.5 7.25 12.5C10.1495 12.5 12.5 10.1495 12.5 7.25Z'] },
                            { label: 'Scan item', paths: ['M1 2.7C1 2.3134 1.3134 2 1.7 2H5.5V3H2V13H5.5V14H1.7C1.3134 14 1 13.6866 1 13.3V2.7Z', 'M14 3H10.5V2H14.3C14.6866 2 15 2.3134 15 2.7V13.3C15 13.6866 14.6866 14 14.3 14H10.5V13H14V3Z', 'M5.5 6V10H6.5V6H5.5Z', 'M11.5 10V6H12.5V10H11.5Z', 'M9.5 6V10H10.5V6H9.5Z', 'M7.5 10V6H8.5V10H7.5Z', 'M3.5 6V10H4.5V6H3.5Z'] },
                            { label: 'Notes', paths: ['M1 2C1 1.44772 1.44772 1 2 1H9V2H2V10H5.5C5.77614 10 6 10.2239 6 10.5V14H14V7H15V14C15 14.5523 14.5523 15 14 15H5.70711C5.44189 15 5.18754 14.8946 5 14.7071L1.29289 11C1.10536 10.8125 1 10.5581 1 10.2929V2ZM5 13.2929V11H2.70711L5 13.2929Z', 'M12.8536 1.14645C12.6583 0.951184 12.3417 0.951184 12.1464 1.14645L7.14645 6.14645C7.05268 6.24021 7 6.36739 7 6.5V8.5C7 8.77614 7.22386 9 7.5 9H9.5C9.63261 9 9.75978 8.94732 9.85355 8.85355L14.8536 3.85355C15.0488 3.65829 15.0488 3.34171 14.8536 3.14645L12.8536 1.14645ZM8 8V6.70711L11 3.70708L12.2929 4.99997L9.29289 8H8ZM13 4.29286L11.7071 2.99997L12.5 2.20711L13.7929 3.5L13 4.29286Z', 'M3 6H6V5H3V6Z', 'M5 8H3V7H5V8Z', 'M3 4H7V3H3V4Z'] },
                          ] as const).map(item => (
                            <View key={item.label} style={{ alignItems: 'center', gap: 2, width: 51 }}>
                              <LdSvgIcon paths={[...item.paths]} color={c.white} size={16} />
                              <Text style={{ fontSize: 10, color: c.white, textAlign: 'center', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{item.label}</Text>
                            </View>
                          ))}
                        </View>
                      </View>
                      {/* Two-column body preview */}
                      <View style={{ flex: 1, flexDirection: 'row' }}>
                        {/* Left icons */}
                        <View style={{ width: 72, paddingTop: 12, alignItems: 'center', gap: 8 }}>
                          {([
                            { paths: ['M8 9.5C9.45869 9.5 10.8572 10.0799 11.8887 11.1113C12.9201 12.1428 13.5 13.5413 13.5 15H12.5C12.5 13.8065 12.0256 12.6623 11.1816 11.8184C10.3377 10.9744 9.19347 10.5 8 10.5C6.80653 10.5 5.66227 10.9744 4.81836 11.8184C3.97445 12.6623 3.5 13.8065 3.5 15H2.5C2.5 13.5413 3.07988 12.1428 4.11133 11.1113C5.14278 10.0799 6.54131 9.5 8 9.5ZM8 2C8.92826 2 9.81823 2.36901 10.4746 3.02539C11.131 3.68177 11.5 4.57174 11.5 5.5C11.5 6.19219 11.2947 6.86879 10.9102 7.44434C10.5257 8.01977 9.97919 8.46847 9.33984 8.7334C8.70035 8.99828 7.99627 9.06762 7.31738 8.93262C6.63845 8.79757 6.01487 8.46409 5.52539 7.97461C5.03591 7.48513 4.70243 6.86155 4.56738 6.18262C4.43238 5.50373 4.50172 4.79965 4.7666 4.16016C5.03153 3.52081 5.48023 2.97434 6.05566 2.58984C6.63121 2.20531 7.30781 2 8 2ZM8.4873 3.04785C8.00249 2.95151 7.49965 3.00127 7.04297 3.19043C6.58629 3.37967 6.19554 3.7003 5.9209 4.11133C5.64635 4.52237 5.5 5.0057 5.5 5.5C5.5 6.16304 5.76358 6.79874 6.23242 7.26758C6.70126 7.73642 7.33696 8 8 8C8.4943 8 8.97763 7.85364 9.38867 7.5791C9.7997 7.30446 10.1203 6.91371 10.3096 6.45703C10.4987 6.00035 10.5485 5.49751 10.4521 5.0127C10.3557 4.52774 10.1172 4.08205 9.76758 3.73242C9.41795 3.38279 8.97226 3.14431 8.4873 3.04785Z'] },
                            { paths: ['M7.59503 1.08559L1.59503 3.74074C1.23327 3.90083 1 4.25897 1 4.65427V11.3467C1 11.7421 1.23333 12.1003 1.59516 12.2603L7.59516 14.9145C7.85298 15.0285 8.14702 15.0285 8.40484 14.9145L14.4048 12.2603C14.7667 12.1003 15 11.7421 15 11.3467V4.65427C15 4.25896 14.7667 3.90083 14.405 3.74074L8.40497 1.08559C8.14707 0.971469 7.85293 0.971468 7.59503 1.08559ZM8 14.0009L2 11.3467V5.28438L7.37147 7.76135C7.41368 7.78082 7.45657 7.79822 7.5 7.81357V11.9971H8.5V7.81361C8.54347 7.79825 8.58639 7.78083 8.62864 7.76135L14 5.28444L14 11.3467L8 14.0009ZM13.4796 4.42399L8.20959 6.85419C8.07664 6.91549 7.92347 6.91549 7.79053 6.85419L6.03405 6.04421L11.2236 3.45172L11.2068 3.41822L13.4796 4.42399ZM8 1.99912L10.0655 2.91318L4.87129 5.50803L2.52043 4.42397L8 1.99912Z'] },
                            { paths: ['M8 5H3.5V4H8V5Z', 'M3.5 7.5H8V6.5H3.5V7.5Z', 'M10 10H3.5V9H10V10Z', 'M1 3.5C1 2.11929 2.11929 1 3.5 1H13V1.01773C13.0818 1.00604 13.1652 1 13.25 1C14.2165 1 15 1.7835 15 2.75V7H12.5L12.5 13.5C12.5 13.6326 12.4474 13.7598 12.3536 13.8536L11.3536 14.8536C11.1735 15.0337 10.8867 15.0496 10.6878 14.8904L9.72316 14.1188L8.52735 14.916C8.3594 15.028 8.1406 15.028 7.97265 14.916L6.75 14.1009L5.52735 14.916C5.3594 15.028 5.1406 15.028 4.97265 14.916L3.77685 14.1188L2.81235 14.8904C2.6134 15.0496 2.3266 15.0337 2.14645 14.8536L1.14645 13.8536C1.05268 13.7598 1 13.6326 1 13.5V3.5ZM11.5854 2H3.5C2.67157 2 2 2.67157 2 3.5V13.2929L2.53711 13.83L3.43765 13.1096C3.60768 12.9735 3.84618 12.9632 4.02735 13.084L5.25 13.8991L6.47265 13.084C6.6406 12.972 6.8594 12.972 7.02735 13.084L8.25 13.8991L9.47265 13.084C9.65381 12.9632 9.89231 12.9735 10.0623 13.1096L10.963 13.83L11.5 13.2929L11.5 2.5001C11.5 2.32475 11.5301 2.15642 11.5854 2ZM12.5 2.75V6H14V2.75C14 2.33579 13.6643 2 13.25 2C12.8359 2 12.5 2.33579 12.5 2.75Z'] },
                            { paths: ['M6 10.5016H10V14H14C14.5523 14 15 13.5525 15 13.0004V5.00404C15 4.45201 14.5523 4.00449 14 4.00449H11.7029C11.5728 4.00449 11.4478 3.95381 11.3545 3.8632L8.69679 1.28259C8.30874 0.905802 7.69126 0.905802 7.30321 1.28259L4.64552 3.8632C4.5522 3.95381 4.42722 4.00449 4.29713 4.00449H2C1.44772 4.00449 1 4.45201 1 5.00404V13.0004C1 13.5525 1.44772 14 2 14H6V10.5016ZM5 13.0004H2V5.00404H4.29713C4.68742 5.00404 5.06235 4.85199 5.3423 4.58015L8 1.99955L10.6577 4.58015C10.9376 4.85199 11.3126 5.00404 11.7029 5.00404H14V13.0004H11V9.50202H5V13.0004Z'] },
                          ] as const).map((icon, i) => (
                            <View key={i} style={{ width: 44, height: 44, borderRadius: 6, backgroundColor: i === 1 ? '#0071DC' : '#F8F8F8', alignItems: 'center', justifyContent: 'center' }}>
                              <LdSvgIcon paths={[...icon.paths]} color={i === 1 ? '#FFFFFF' : '#2E2F32'} size={20} />
                            </View>
                          ))}
                        </View>
                        {/* Divider */}
                        <View style={{ width: 1, backgroundColor: '#E3E4E5' }} />
                        {/* Right menu items */}
                        <View style={{ flex: 1, padding: 12 }}>
                          <Text style={{ fontSize: 12, fontWeight: '700', color: '#2E2F32', marginBottom: 6, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Inventory</Text>
                          {['Aisle locations', 'Features', 'Item information', 'Modulars', 'Pinpoint', 'Price changes'].map(item => (
                            <Text key={item} style={{ fontSize: 12, color: '#2E2F32', paddingVertical: 4, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{item}</Text>
                          ))}
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Live MegaNav overlay — rendered at this level so it overlays the card */}
                  <MegaNav visible={open} onClose={() => setOpen(false)} />
                </View>
              );
            };
            return <MegaNavDemo />;
          })(),
        },
      ],
    },
    {
      id: 'data', title: 'Data Display',
      entries: [
        {
          id: 'metric', title: 'Metric', description: 'KPI display with trend variant (positiveUp/Down, negativeUp/Down, neutral), units, and timescope.',
          preview: (
            <View style={{ flexDirection: 'row', gap: sp._150 }}>
              <Metric value="94" valueUnit="%" title="On-time" timescope="MTD" variant="positiveUp" label="+3% vs last mo." />
              <Metric value="8" title="Tasks" timescope="Today" variant="neutral" />
              <Metric value="2.4" valueUnit="h" title="OT" timescope="WTD" variant="negativeDown" label="↓ from 3.1h" />
            </View>
          ),
        },
        {
          id: 'metric-loading', title: 'Metric (Loading)', description: 'Skeleton loading state with animated placeholders.',
          preview: (
            <View style={{ flexDirection: 'row', gap: sp._150 }}>
              <Metric value="" isLoading />
              <Metric value="" isLoading />
              <Metric value="" isLoading />
            </View>
          ),
        },
        {
          id: 'outcome-metric-card', title: '[AX] Outcome Metric Card', description: 'Figma node 229:17676. Composite card with SectionHeader, 3-column MetricGroup (value + unit + label + trend arrow), vertical LD Dividers, and full-width primary Button.',
          preview: (
            <OutcomeMetricCard
              title="Outcome metrics"
              metrics={[
                { value: '52.3', valueUnit: 'k', label: 'Your team sales', timescope: '23m ago', trendValue: '4.5', trendUnit: '%', trendDirection: 'up', trendSentiment: 'positive' },
                { value: '97.3', valueUnit: '%', label: 'FTPR', timescope: '7h ago', trendValue: '2.2', trendUnit: '%', trendDirection: 'up', trendSentiment: 'positive' },
                { value: '17', label: 'Nil picks', timescope: '22m ago', trendValue: '28', trendDirection: 'down', trendSentiment: 'positive' },
              ]}
              buttonLabel="View all outcomes"
            />
          ),
        },
        {
          id: 'team-metric-card', title: '[AX] Team Metric Card', description: 'Figma node 229:17677. Navigable card with AttributeSmall (facility icon + store label) and body summary text. Tapping navigates to detailed metrics.',
          preview: (
            <View style={{ gap: sp._150 }}>
              <TeamMetricCard
                attributeLabel="Store #100"
                message="Total Store sales are up 17.3% and this store is #2 in the market."
              />
              <TeamMetricCard
                attributeLabel="Store #247"
                message="On-shelf availability improved 4.2 points WoW. Top performer in region."
              />
            </View>
          ),
        },
      ],
    },
    {
      id: 'page-elements', title: 'Page Elements',
      entries: [
        {
          id: 'divider', title: 'Divider', description: 'Horizontal separator. Five thickness variants: hairline, thin, medium, thick, fat.',
          preview: (
            <View style={{ gap: sp._150 }}>
              {['hairline', 'thin', 'medium', 'thick', 'fat'].map(v => (
                <View key={v} style={{ flexDirection: 'row', alignItems: 'center', gap: sp._100 }}>
                  <Text style={{ fontSize: 12, color: c.gray120, width: 55 }}>{v}</Text>
                  <View style={{ flex: 1 }}><Divider variant={v} /></View>
                </View>
              ))}
            </View>
          ),
        },
        {
          id: 'tag', title: '[LD 3.5] Tag', description: 'Figma node 218:271738. 11 colors × 3 variants (primary, secondary, tertiary). From @livingdesign/react Tag component.',
          wide: true,
          preview: (() => {
            const colors: TagColor[] = ['warning', 'brand', 'positive', 'negative', 'info', 'edited', 'gray', 'cyan', 'orange', 'pink', 'yellow'];
            const variants: TagVariant[] = ['primary', 'secondary', 'tertiary'];
            return (
              <View style={{ gap: sp._150 }}>
                {variants.map(v => (
                  <View key={v}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100, textTransform: 'capitalize' }}>{v}</Text>
                    <View style={{ flexDirection: 'row', gap: sp._50, flexWrap: 'wrap' }}>
                      {colors.map(clr => (
                        <Tag key={`${clr}-${v}`} color={clr} variant={v}>Due today</Tag>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            );
          })(),
        },
      ],
    },
    {
      id: 'list', title: 'List Items',
      entries: [
        {
          id: 'action-list-chevron', title: 'ActionListItem', description: 'List row with chevron action, eyebrow text, description, and status tag slot.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <ActionListItem title="Approve timesheet" eyebrowText="ACTION REQUIRED" description="3 associates pending" actionType="chevron" statusTag={<Tag variant="warning">Urgent</Tag>} showDivider />
              <ActionListItem title="Submit schedule" description="Due tomorrow by 9 AM" actionType="chevron" />
            </View>
          ),
        },
        {
          id: 'action-list-insight', title: 'ActionListItem + Insight', description: 'List row with nested AI Insight composition slot.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <ActionListItem title="Safety checklist" eyebrowText="COMPLIANCE" actionType="chevron" statusTag={<Tag variant="info">In progress</Tag>}
                insight={<Insight message="You finished this 2 days early last month — great consistency." variant="intelligence-informed" />}
              />
            </View>
          ),
        },
        {
          id: 'action-list-foryou', title: '[MW] ActionListItem / For You', description: 'Figma nodes 195:284915, 195:285036, 195:285091, 195:285149. Four "For You" action list variants with real LD 3.5 attribute icons (Location, Clock, Tag, User), status tags, and info Alert.',
          wide: true,
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              {/* Card 1: Refrigeration alarm — Location + User icons, brand tag */}
              <ActionListItem
                title="High Temperature Alarm in Produce A2-2"
                eyebrowText="Refrigeration alarms"
                actionType="chevron"
                statusTag={<Tag variant="brand">Active alarm</Tag>}
                attributes={[
                  <Attribute icon={<LdLocationIcon color={c.gray160} size={16} />} text="Aisle A2-2" />,
                  <Attribute icon={<LdUserIcon16 color={c.gray160} size={16} />} text="Alex Carter" />,
                ]}
                buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
                showDivider
              />
              {/* Card 2: Stock Fresh TL+ — Clock + User icons */}
              <ActionListItem
                title="Stock D80 Service Deli"
                eyebrowText="Stock Fresh"
                actionType="chevron"
                attributes={[
                  <Attribute icon={<LdClockIcon16 color={c.gray160} size={16} />} text="25h (1,190 cases)" />,
                  <Attribute icon={<LdUserIcon16 color={c.gray160} size={16} />} text="Me, Jordan Taylor" />,
                ]}
                buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
                showDivider
              />
              {/* Card 3: Notes — Tag + User icons, gray "Due today" tag */}
              <ActionListItem
                title="Clean underneath produce bins"
                eyebrowText="Notes"
                actionType="chevron"
                statusTag={<Tag variant="neutral">Due today</Tag>}
                attributes={[
                  <Attribute icon={<LdTagIcon color={c.gray160} size={16} />} text="Daily tour" />,
                  <Attribute icon={<LdUserIcon16 color={c.gray160} size={16} />} text="Me, Jordan Taylor" />,
                ]}
                buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
                showDivider
              />
              {/* Card 4: Notes + Alert — Tag + User icons, info alert with action */}
              <ActionListItem
                title="Fix DSL labels in A24"
                eyebrowText="Notes"
                actionType="chevron"
                statusTag={<Tag variant="neutral">Due today</Tag>}
                attributes={[
                  <Attribute icon={<LdTagIcon color={c.gray160} size={16} />} text="Daily tour" />,
                  <Attribute icon={<LdUserIcon16 color={c.gray160} size={16} />} text="Me, Jordan Taylor" />,
                ]}
                alert={<LdAlert variant="info" actionButtonLabel="Action button">Prioritized by Emilee Nelson at 6:32am. Look to complete this soon as part of today's actions.</LdAlert>}
                buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
              />
            </View>
          ),
        },
        {
          id: 'action-list-states', title: 'ActionListItem (States)', description: 'Disabled, loading, and no-action (read-only) states.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <ActionListItem title="Disabled" actionType="chevron" disabled showDivider />
              <ActionListItem title="Loading" isLoading showDivider />
              <ActionListItem title="Read-only" actionType="none" statusTag={<Tag variant="success">Auto</Tag>} />
            </View>
          ),
        },
        {
          id: 'goal-list-item', title: 'GoalListItem', description: 'Goal row with image thumbnail, title, chevron, and optional status tag.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <GoalListItem title="Complete CBL Training" statusTag={<Tag variant="info">In progress</Tag>} showDivider />
              <GoalListItem title="Safety Review" statusTag={<Tag variant="success">Done</Tag>} />
            </View>
          ),
        },
      ],
    },
    {
      id: 'messaging', title: 'Messaging & Insight',
      entries: [
        {
          id: 'insight-ai', title: '[AX] Insight (AI)', description: 'Figma node 19376:96628. Intelligence-informed variant — Blue 10 bg, sidekick logo (15×15), Body small (2-line max), optional full-width secondary Button. Matches allspark Insight.tsx.',
          preview: (
            <View style={{ gap: sp._200 }}>
              <Insight message="Data-based intelligence to support action." variant="intelligence-informed" />
              <Insight message="You're on track to hit your attendance goal. 3 more perfect shifts to go." variant="intelligence-informed" buttonTitle="View goals" onButtonPress={() => {}} />
            </View>
          ),
        },
        {
          id: 'insight-plain', title: '[AX] Insight (Plain)', description: 'Non-intelligent variant — Gray 10 bg, lightbulb icon (15×15), Body small (2-line max), optional full-width secondary Button.',
          preview: (
            <View style={{ gap: sp._200 }}>
              <Insight message="Your schedule for next week has been published." variant="non-intelligent" />
              <Insight message="You have 3 tasks due tomorrow. Plan ahead to stay on track." variant="non-intelligent" buttonTitle="View schedule" onButtonPress={() => {}} />
            </View>
          ),
        },
        {
          id: 'assistant-button', title: '[AX] Assistant Button', description: 'Figma node 18097:341823. Sidekick AI squiggly mascot FAB. Two states: Enabled (light blue #4DBCF5) and Pressed (bright blue #10A4EE). 56×56px. Tap to invoke AI assistant.',
          preview: (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp._400 }}>
              <View style={{ alignItems: 'center', gap: sp._100 }}>
                <AssistantButton onPress={() => {}} />
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace' }}>Enabled</Text>
              </View>
              <View style={{ alignItems: 'center', gap: sp._100 }}>
                <Image source={{ uri: squigglyPressedUri }} style={{ width: 56, height: 56 }} />
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace' }}>Pressed</Text>
              </View>
            </View>
          ),
        },
      ],
    },
    {
      id: 'overlays', title: 'Overlays & Sheets',
      entries: [
        {
          id: 'bottom-sheet', title: '[LD 3.5] BottomSheet', description: 'Figma node 9541:2212. Slides up from bottom with scrim overlay, 20px top border-radius, swipe-to-dismiss, close X button, title, scrollable content, and actions slot. From @walmart/gtp-shared-components-3.',
          wide: true,
          preview: (() => {
            const BSDemo = () => {
              const [open1, setOpen1] = React.useState(false);
              const [open2, setOpen2] = React.useState(false);
              return (
                <View style={{ gap: sp._150 }}>
                  {/* Trigger buttons */}
                  <TouchableOpacity onPress={() => setOpen1(true)} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 10, alignItems: 'center' }}>
                    <Text style={{ color: c.white, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open BottomSheet (with title)</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setOpen2(true)} style={{ backgroundColor: c.white, borderRadius: 1000, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: c.gray160 }}>
                    <Text style={{ color: c.gray160, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open BottomSheet (with handle)</Text>
                  </TouchableOpacity>

                  {/* Static preview of sheet anatomy */}
                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20, marginTop: 8 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>Anatomy (static preview)</Text>
                    <View style={{
                      backgroundColor: c.white,
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 20,
                      paddingTop: 8,
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: -2 },
                      shadowOpacity: 0.15,
                      shadowRadius: 4,
                    }}>
                      {/* Close handle */}
                      <View style={{ alignSelf: 'center', height: 4, width: 32, backgroundColor: '#c1c2c3', borderRadius: 4, marginBottom: 8 }} />
                      {/* Header */}
                      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8 }}>
                        <View style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
                          <Image source={{ uri: closeIconUri }} style={{ width: 16, height: 16 }} />
                        </View>
                        <Text style={{ flex: 1, fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, paddingLeft: 8, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Confirmation</Text>
                      </View>
                      {/* Content */}
                      <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
                        <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Are you sure you want to clock out? Your shift ends in 2 hours.</Text>
                      </View>
                      {/* Actions */}
                      <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 16 }}>
                        <TouchableOpacity style={{ flex: 1, borderRadius: 1000, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: c.gray160, backgroundColor: c.white }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={{ flex: 1, borderRadius: 1000, paddingVertical: 12, alignItems: 'center', backgroundColor: '#0053e2' }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Clock out</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>

                  {/* Live bottom sheet 1: with title */}
                  <BottomSheet isOpen={open1} onClose={() => setOpen1(false)} title="Confirmation" showCloseHandle>
                    <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', marginBottom: 8 }}>
                      Are you sure you want to clock out? Your shift ends in 2 hours.
                    </Text>
                  </BottomSheet>

                  {/* Live bottom sheet 2: with close handle, no title */}
                  <BottomSheet isOpen={open2} onClose={() => setOpen2(false)} showCloseHandle hideCloseIcon
                    actions={
                      <View style={{ flexDirection: 'row', gap: 8 }}>
                        <TouchableOpacity onPress={() => setOpen2(false)} style={{ flex: 1, borderRadius: 1000, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: c.gray160, backgroundColor: c.white }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setOpen2(false)} style={{ flex: 1, borderRadius: 1000, paddingVertical: 12, alignItems: 'center', backgroundColor: '#0053e2' }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Confirm</Text>
                        </TouchableOpacity>
                      </View>
                    }
                  >
                    <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', marginBottom: 8 }}>End meal break?</Text>
                    <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>
                      Your meal break has been 28 minutes. Ending now will resume your clocked-in shift.
                    </Text>
                  </BottomSheet>
                </View>
              );
            };
            return <BSDemo />;
          })(),
        },
        {
          id: 'core-bottom-sheet-store', title: '[MW] Core Bottom Sheet / Your Store', description: 'Figma node 24587:57152. LD BottomSheet with title "Your store", map placeholder, store details (facility icon + bold name + address), Directions link (external), divider, store number TextField, and Update button.',
          wide: true,
          preview: (() => {
            const StoreSheetDemo = () => {
              const [open, setOpen] = React.useState(false);
              return (
                <View style={{ gap: sp._150 }}>
                  <TouchableOpacity onPress={() => setOpen(true)} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 10, alignItems: 'center' }}>
                    <Text style={{ color: c.white, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open "Your Store" sheet</Text>
                  </TouchableOpacity>

                  {/* Static preview */}
                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>Your Store (static preview)</Text>
                    <View style={{
                      backgroundColor: c.white,
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 20,
                      paddingTop: 8,
                    }}>
                      {/* Header */}
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 8, position: 'relative' }}>
                        <Text style={{ fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, textAlign: 'center', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Your store</Text>
                        <TouchableOpacity style={{ position: 'absolute', right: 16, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
                          <Image source={{ uri: closeIconUri }} style={{ width: 16, height: 16 }} />
                        </TouchableOpacity>
                      </View>

                      {/* Map placeholder */}
                      <View style={{ height: 160, backgroundColor: '#e9f1fe', marginHorizontal: 16, borderRadius: 8, marginTop: 8, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 1, opacity: 0.3 }}>
                          {Array.from({ length: 80 }).map((_, i) => (
                            <View key={i} style={{ width: 20, height: 20, backgroundColor: i % 7 === 0 ? '#a9ddf7' : i % 11 === 0 ? '#c9dcfd' : '#ddf1fc' }} />
                          ))}
                        </View>
                        <View style={{ position: 'absolute', alignItems: 'center', justifyContent: 'center' }}>
                          <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#ffc220', alignItems: 'center', justifyContent: 'center' }}>
                            <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                          </View>
                        </View>
                      </View>

                      {/* Store details */}
                      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 }}>
                        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
                          {/* Facility icon in yellow circle */}
                          <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#ffc220', alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>
                            <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                          </View>
                          <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Dallas Supercenter 972</Text>
                            <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>6360 Lake Worth Blvd</Text>
                            <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Lake Worth, TX 76135</Text>
                          </View>
                          {/* Directions link */}
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: 4 }}>
                            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray160, textDecorationLine: 'underline', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Directions</Text>
                            <Text style={{ fontSize: 12, color: c.gray160 }}>↗</Text>
                          </View>
                        </View>
                      </View>

                      {/* Divider */}
                      <View style={{ height: 1, backgroundColor: '#e3e4e5', marginHorizontal: 0 }} />

                      {/* Update store section */}
                      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, gap: 12 }}>
                        <Text style={{ fontSize: 14, fontWeight: '700', lineHeight: 20, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Need to update your store location?</Text>
                        {/* TextField */}
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                          <View style={{
                            flex: 1,
                            flexDirection: 'row',
                            alignItems: 'center',
                            borderWidth: 1,
                            borderColor: '#abacad',
                            borderRadius: 8,
                            paddingHorizontal: 12,
                            height: 48,
                            gap: 8,
                          }}>
                            <Image source={{ uri: facilityIconUri }} style={{ width: 20, height: 20, opacity: 0.5 }} />
                            <Text style={{ fontSize: 16, lineHeight: 24, color: '#abacad', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Enter store number</Text>
                          </View>
                          {/* Update button (disabled state) */}
                          <TouchableOpacity style={{
                            backgroundColor: c.white,
                            borderWidth: 1,
                            borderColor: '#abacad',
                            borderRadius: 1000,
                            paddingVertical: 10,
                            paddingHorizontal: 24,
                            opacity: 0.5,
                          }}>
                            <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: '#abacad', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Update</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Live bottom sheet */}
                  <BottomSheet isOpen={open} onClose={() => setOpen(false)} title="Your store">
                    {/* Map placeholder */}
                    <View style={{ height: 140, backgroundColor: '#e9f1fe', borderRadius: 8, marginBottom: 16, alignItems: 'center', justifyContent: 'center' }}>
                      <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#ffc220', alignItems: 'center', justifyContent: 'center' }}>
                        <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                      </View>
                    </View>
                    {/* Store info */}
                    <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                      <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#ffc220', alignItems: 'center', justifyContent: 'center' }}>
                        <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Dallas Supercenter 972</Text>
                        <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>6360 Lake Worth Blvd{'\n'}Lake Worth, TX 76135</Text>
                      </View>
                    </View>
                    <View style={{ height: 1, backgroundColor: '#e3e4e5', marginBottom: 16 }} />
                    <Text style={{ fontSize: 14, fontWeight: '700', lineHeight: 20, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', marginBottom: 12 }}>Need to update your store location?</Text>
                  </BottomSheet>
                </View>
              );
            };
            return <StoreSheetDemo />;
          })(),
        },
        {
          id: 'success-bottom-sheet', title: '[MW] Success Bottom Sheet', description: 'Figma node 24251:31267. Two variants — "1st shift" (simple: confetti + title + subtitle + primary button) and "3rd shift" (confetti + "Up next" goal card + View details button + link). Confetti: colorful geometric shapes at 50% opacity.',
          wide: true,
          preview: (() => {
            const SuccessSheetDemo = () => {
              const [open1st, setOpen1st] = React.useState(false);
              const [open3rd, setOpen3rd] = React.useState(false);
              return (
                <View style={{ gap: sp._150 }}>
                  {/* Trigger buttons */}
                  <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
                    <TouchableOpacity onPress={() => setOpen1st(true)} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 10, paddingHorizontal: 24, alignItems: 'center' }}>
                      <Text style={{ color: c.white, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open "1st shift" variant</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setOpen3rd(true)} style={{ backgroundColor: c.white, borderRadius: 1000, paddingVertical: 10, paddingHorizontal: 24, alignItems: 'center', borderWidth: 1, borderColor: c.gray160 }}>
                      <Text style={{ color: c.gray160, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open "3rd shift" variant</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Static previews — side by side */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginTop: 8 }}>
                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>1st shift — simple (static)</Text>
                    <SuccessBottomSheetContent variant="1st shift" />
                  </View>

                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>3rd shift — with "Up next" card (static)</Text>
                    <SuccessBottomSheetContent
                      variant="3rd shift"
                      upNextGoal={{
                        category: 'Stock grocery',
                        title: 'Stock D4 Paper Goods',
                        timeEstimate: '2h 33m (224 cases)',
                        assignee: 'Me',
                      }}
                    />
                  </View>
                  </div>

                  {/* Live bottom sheets */}
                  <BottomSheet isOpen={open1st} onClose={() => setOpen1st(false)} hideCloseIcon>
                    <SuccessBottomSheetContent
                      variant="1st shift"
                      onClose={() => setOpen1st(false)}
                      onButtonPress={() => setOpen1st(false)}
                    />
                  </BottomSheet>

                  <BottomSheet isOpen={open3rd} onClose={() => setOpen3rd(false)} hideCloseIcon>
                    <SuccessBottomSheetContent
                      variant="3rd shift"
                      onClose={() => setOpen3rd(false)}
                      onViewDetails={() => setOpen3rd(false)}
                      onBackToActions={() => setOpen3rd(false)}
                      upNextGoal={{
                        category: 'Stock grocery',
                        title: 'Stock D4 Paper Goods',
                        timeEstimate: '2h 33m (224 cases)',
                        assignee: 'Me',
                      }}
                    />
                  </BottomSheet>
                </View>
              );
            };
            return <SuccessSheetDemo />;
          })(),
        },
      ],
    },
    {
      id: 'states', title: 'Empty & Loading States',
      entries: [
        {
          id: 'clocked-out', title: 'ClockedOut', description: 'Full-screen empty state for clocked-out associates.',
          preview: <View style={{ height: 180 }}><ClockedOut title="You're Clocked Out" subtitle="Clock in to access your tasks" /></View>,
        },
        {
          id: 'skeleton', title: 'ListItemSkeleton', description: 'Animated skeleton placeholder. Configurable line count.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <ListItemSkeleton lineCount={2} />
              <View style={{ height: 1, backgroundColor: c.gray20 }} />
              <ListItemSkeleton lineCount={3} />
              <View style={{ height: 1, backgroundColor: c.gray20 }} />
              <ListItemSkeleton lineCount={1} />
            </View>
          ),
        },
      ],
    },
    {
      id: 'icons', title: 'Icons',
      entries: [
        {
          id: 'icon-gallery', title: 'Living Design Icons', description: 'SVG icons matching @walmart/gtp-shared-icons. Accepts color + size props.',
          preview: (
            <View style={{ gap: sp._200 }}>
              <View style={{ flexDirection: 'row', gap: sp._200, alignItems: 'center', flexWrap: 'wrap' }}>
                <HomeIcon color={c.gray160} size={24} />
                <CalendarIcon color={c.gray160} size={24} />
                <CheckCircleIcon color={c.success} size={24} />
                <CheckCircleFillIcon color={c.success} size={24} />
                <GridIcon color={c.gray160} size={24} />
                <UserIcon color={c.gray160} size={24} />
                <BellIcon color={c.warning} size={24} />
                <ClockIcon color={c.blue100} size={24} />
                <StarIcon color={c.spark100} size={24} />
                <StarFillIcon color={c.spark100} size={24} />
                <MenuIcon color={c.gray160} size={24} />
                <ArrowRightIcon color={c.gray160} size={24} />
              </View>
              <View style={{ flexDirection: 'row', gap: sp._200, alignItems: 'flex-end' }}>
                <HomeIcon color={c.blue100} size={16} />
                <HomeIcon color={c.blue100} size={24} />
                <HomeIcon color={c.blue100} size={32} />
                <Text style={{ fontSize: 12, color: c.gray120, marginLeft: sp._100 }}>16 / 24 / 32</Text>
              </View>
            </View>
          ),
        },
      ],
    },
  ];
};


// =============================================================================
// MAIN SCREEN — DESKTOP LAYOUT
// =============================================================================

interface CurrentScreenProps {
  activePage?: 'colors' | 'components' | 'icons' | 'illustrations' | 'screens' | 'typography';
  onNavigate?: (page: 'colors' | 'components' | 'icons' | 'illustrations' | 'screens' | 'typography') => void;
}

export const CurrentScreen: React.FC<CurrentScreenProps> = ({
  activePage = 'components',
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [colorSearchQuery, setColorSearchQuery] = useState('');
  const [iconSearchQuery, setIconSearchQuery] = useState('');
  const [illustSearchQuery, setIllustSearchQuery] = useState('');
  const [illustSection, setIllustSection] = useState<IllustrationSectionId | null>(null);
  const [iconSet, setIconSet] = useState<'ld' | 'ax'>('ld');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const sections = useSections();

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalComponents = sections.reduce((sum, s) => sum + s.entries.length, 0);

  // Filter entries by search
  const filteredSections = searchQuery
    ? sections.map(s => ({
        ...s,
        entries: s.entries.filter(e =>
          e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.description.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter(s => s.entries.length > 0)
    : sections;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'EverydaySans, -apple-system, sans-serif' }}>

      {/* ── SIDEBAR ───────────────────────────────────────────────── */}
      <div style={{
        width: 280, flexShrink: 0, borderRight: `1px solid ${c.gray20}`,
        position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
        display: 'flex', flexDirection: 'column', backgroundColor: c.white,
      }}>
        {/* Logo */}
        <div style={{ padding: '28px 24px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, backgroundColor: c.blue100,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: c.white, fontWeight: 700, fontSize: 14,
            }}>AX</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: c.navy, lineHeight: '1.2' }}>AX Components</div>
              <div style={{ fontSize: 11, color: c.gray120, lineHeight: '1.3' }}>PORTABLE KIT</div>
            </div>
          </div>
        </div>

        {/* ── Page Nav — BottomNav-inspired vertical icon + label ── */}
        {onNavigate && (
          <div style={{ padding: '0 12px 16px', display: 'flex', flexDirection: 'column', gap: 2 }}>
            {([
              { key: 'colors' as const, label: `Colors (${TOTAL_TOKENS})`, icon: 'M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9zM5 12c-.83 0-1.5-.67-1.5-1.5S4.17 9 5 9s1.5.67 1.5 1.5S5.83 12 5 12zm3-4c-.83 0-1.5-.67-1.5-1.5S7.17 5 8 5s1.5.67 1.5 1.5S8.83 8 8 8zm4 0c-.83 0-1.5-.67-1.5-1.5S11.17 5 12 5s1.5.67 1.5 1.5S12.83 8 12 8zm4 4c-.83 0-1.5-.67-1.5-1.5S15.17 9 16 9s1.5.67 1.5 1.5S16.83 12 16 12z' },
              { key: 'typography' as const, label: 'Typography', icon: 'M9.93 13.5h4.14L12 7.98 9.93 13.5zM20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-4.05 16.5l-1.14-3H9.17l-1.12 3H5.96l5.11-13h1.86l5.11 13h-2.09z' },
              { key: 'icons' as const, label: `Icons (${ICON_COUNT + AX_ICON_COUNT})`, icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
              { key: 'illustrations' as const, label: `Illustrations (${TOTAL_ILLUSTRATION_COUNT})`, icon: 'M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z' },
              { key: 'components' as const, label: 'Components', icon: 'M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z' },
              { key: 'screens' as const, label: `Cookbook (${SCREEN_COUNT})`, icon: 'M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z' },
            ] as const).map(tab => {
              const isActive = activePage === tab.key;
              return (
                <div
                  key={tab.key}
                  onClick={() => onNavigate(tab.key)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 12px', borderRadius: 8,
                    cursor: 'pointer', transition: 'all 0.15s',
                    backgroundColor: isActive ? c.blue5 : 'transparent',
                    borderLeft: isActive ? `3px solid ${c.blue100}` : '3px solid transparent',
                  }}
                  onMouseEnter={(e: any) => { if (!isActive) { e.currentTarget.style.backgroundColor = c.gray5; } }}
                  onMouseLeave={(e: any) => { if (!isActive) { e.currentTarget.style.backgroundColor = 'transparent'; } }}
                >
                  <SvgIcon d={tab.icon} color={isActive ? c.blue100 : c.gray100} size={20} />
                  <span style={{
                    fontSize: 14, fontWeight: isActive ? 700 : 500,
                    color: isActive ? c.blue100 : c.gray120,
                    fontFamily: 'inherit',
                  }}>
                    {tab.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Search + Nav Sections (components page only) */}
        {activePage === 'components' && (
          <>
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                backgroundColor: c.gray5, borderRadius: rad.card, padding: '8px 12px',
                border: `1px solid ${c.gray20}`,
              }}>
                <SearchSvg color={c.gray100} size={16} />
                <input
                  type="text"
                  placeholder="Search components..."
                  value={searchQuery}
                  onChange={(e: any) => setSearchQuery(e.target.value)}
                  style={{
                    border: 'none', background: 'none', outline: 'none', flex: 1,
                    fontSize: 13, color: c.gray160, fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>

            {/* Nav Sections */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 24px' }}>
              {sections.map(section => {
                const isExpanded = expandedSections[section.id] !== false; // default open
                return (
                  <div key={section.id}>
                    <div
                      onClick={() => toggleSection(section.id)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '10px 20px', cursor: 'pointer', userSelect: 'none',
                      }}
                    >
                      <span style={{ fontSize: 12, fontWeight: 700, color: c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {section.title}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{
                          fontSize: 11, fontWeight: 700, color: c.blue100,
                          backgroundColor: c.blue10, borderRadius: rad.pill,
                          padding: '1px 7px', lineHeight: '18px',
                        }}>{section.entries.length}</span>
                        <span style={{ fontSize: 12, color: c.gray100, transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s' }}>⌄</span>
                      </div>
                    </div>
                    {isExpanded && section.entries.map(entry => (
                      <div
                        key={entry.id}
                        onClick={() => scrollToSection(entry.id)}
                        style={{
                          padding: '7px 20px 7px 32px', cursor: 'pointer',
                          fontSize: 14, color: c.gray120, lineHeight: '1.4',
                        }}
                        onMouseEnter={(e: any) => { e.currentTarget.style.color = c.blue100; e.currentTarget.style.backgroundColor = c.blue5; }}
                        onMouseLeave={(e: any) => { e.currentTarget.style.color = c.gray120; e.currentTarget.style.backgroundColor = 'transparent'; }}
                      >
                        {entry.title}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Colors page — search + palette nav */}
        {activePage === 'colors' && (
          <>
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                backgroundColor: c.gray5, borderRadius: rad.card, padding: '8px 12px',
                border: `1px solid ${c.gray20}`,
              }}>
                <SearchSvg color={c.gray100} size={16} />
                <input
                  type="text"
                  placeholder="Search colors..."
                  value={colorSearchQuery}
                  onChange={(e: any) => setColorSearchQuery(e.target.value)}
                  style={{
                    border: 'none', background: 'none', outline: 'none', flex: 1,
                    fontSize: 13, color: c.gray160, fontFamily: 'inherit',
                  }}
                />
                {colorSearchQuery && (
                  <div
                    onClick={() => setColorSearchQuery('')}
                    style={{ cursor: 'pointer', fontSize: 14, color: c.gray100, lineHeight: 1 }}
                  >✕</div>
                )}
              </div>
            </div>

            {/* Palette nav list */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 24px' }}>
              <div style={{ padding: '10px 20px' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  PALETTES
                </span>
              </div>
              {PALETTES.map(palette => (
                <div
                  key={palette.name}
                  onClick={() => { setColorSearchQuery(palette.name.toLowerCase()); }}
                  style={{
                    padding: '8px 20px 8px 32px', cursor: 'pointer',
                    fontSize: 14, color: c.gray120, lineHeight: '1.4',
                    display: 'flex', alignItems: 'center', gap: 10,
                  }}
                  onMouseEnter={(e: any) => { e.currentTarget.style.color = c.blue100; e.currentTarget.style.backgroundColor = c.blue5; }}
                  onMouseLeave={(e: any) => { e.currentTarget.style.color = c.gray120; e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <div style={{
                    width: 14, height: 14, borderRadius: 3,
                    backgroundColor: palette.steps[Math.floor(palette.steps.length / 2)].hex,
                    border: '1px solid rgba(0,0,0,0.08)',
                    flexShrink: 0,
                  }} />
                  {palette.name}
                  <span style={{ fontSize: 11, color: c.gray100, marginLeft: 'auto' }}>{palette.steps.length}</span>
                </div>
              ))}

              {/* Special */}
              <div style={{ padding: '16px 20px 10px' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  SPECIAL
                </span>
              </div>
              {['Black', 'White', 'Magic'].map(name => (
                <div
                  key={name}
                  onClick={() => { setColorSearchQuery(name.toLowerCase()); }}
                  style={{
                    padding: '8px 20px 8px 32px', cursor: 'pointer',
                    fontSize: 14, color: c.gray120, lineHeight: '1.4',
                  }}
                  onMouseEnter={(e: any) => { e.currentTarget.style.color = c.blue100; e.currentTarget.style.backgroundColor = c.blue5; }}
                  onMouseLeave={(e: any) => { e.currentTarget.style.color = c.gray120; e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  {name}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Icons page — search + collapsible LD/AX sections */}
        {activePage === 'icons' && (
          <>
            {/* Search */}
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                backgroundColor: c.gray5, borderRadius: rad.card, padding: '8px 12px',
                border: `1px solid ${c.gray20}`,
              }}>
                <SearchSvg color={c.gray100} size={16} />
                <input
                  type="text"
                  placeholder="Search icons..."
                  value={iconSearchQuery}
                  onChange={(e: any) => setIconSearchQuery(e.target.value)}
                  style={{
                    border: 'none', background: 'none', outline: 'none', flex: 1,
                    fontSize: 13, color: c.gray160, fontFamily: 'inherit',
                  }}
                />
                {iconSearchQuery && (
                  <div
                    onClick={() => setIconSearchQuery('')}
                    style={{ cursor: 'pointer', fontSize: 14, color: c.gray100, lineHeight: 1 }}
                  >✕</div>
                )}
              </div>
            </div>

            {/* LD / AX collapsible sections — matches components sidebar pattern */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 24px' }}>
              {([
                { key: 'ld' as const, title: 'Living Design', count: ICON_COUNT },
                { key: 'ax' as const, title: 'AX Icons', count: AX_ICON_COUNT },
              ]).map(section => {
                const isActive = iconSet === section.key;
                return (
                  <div key={section.key}>
                    <div
                      onClick={() => { setIconSet(section.key); setIconSearchQuery(''); }}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '10px 20px', cursor: 'pointer', userSelect: 'none',
                        backgroundColor: isActive ? c.blue5 : 'transparent',
                      }}
                      onMouseEnter={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = c.gray5; }}
                      onMouseLeave={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      <span style={{ fontSize: 12, fontWeight: 700, color: isActive ? c.blue100 : c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {section.title}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{
                          fontSize: 11, fontWeight: 700, color: c.blue100,
                          backgroundColor: c.blue10, borderRadius: rad.pill,
                          padding: '1px 7px', lineHeight: '18px',
                        }}>{section.count}</span>
                        <span style={{ fontSize: 12, color: c.gray100, transform: isActive ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s' }}>⌄</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Search + Nav — Illustrations page */}
        {activePage === 'illustrations' && (
          <>
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                backgroundColor: c.gray5, borderRadius: rad.card, padding: '8px 12px',
                border: `1px solid ${c.gray20}`,
              }}>
                <SearchSvg color={c.gray100} size={16} />
                <input
                  type="text"
                  placeholder="Search illustrations..."
                  value={illustSearchQuery}
                  onChange={(e: any) => setIllustSearchQuery(e.target.value)}
                  style={{
                    border: 'none', background: 'none', outline: 'none', flex: 1,
                    fontSize: 13, color: c.gray160, fontFamily: 'inherit',
                  }}
                />
                {illustSearchQuery && (
                  <div
                    onClick={() => setIllustSearchQuery('')}
                    style={{ cursor: 'pointer', fontSize: 14, color: c.gray100, lineHeight: 1 }}
                  >✕</div>
                )}
              </div>
            </div>

            {/* Illustration category sections */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 24px' }}>
              {/* Show All option */}
              <div
                onClick={() => setIllustSection(null)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 20px', cursor: 'pointer', userSelect: 'none',
                  backgroundColor: illustSection === null ? c.blue5 : 'transparent',
                }}
                onMouseEnter={(e: any) => { if (illustSection !== null) e.currentTarget.style.backgroundColor = c.gray5; }}
                onMouseLeave={(e: any) => { if (illustSection !== null) e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: illustSection === null ? c.blue100 : c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  All Illustrations
                </span>
                <span style={{
                  fontSize: 11, fontWeight: 700, color: c.blue100,
                  backgroundColor: c.blue10, borderRadius: rad.pill,
                  padding: '1px 7px', lineHeight: '18px',
                }}>{TOTAL_ILLUSTRATION_COUNT}</span>
              </div>

              {ILLUSTRATION_SECTIONS.map(section => {
                const isActive = illustSection === section.id;
                return (
                  <div key={section.id}>
                    <div
                      onClick={() => {
                        setIllustSection(isActive ? null : section.id);
                        sectionRefs.current[section.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '10px 20px', cursor: 'pointer', userSelect: 'none',
                        backgroundColor: isActive ? c.blue5 : 'transparent',
                      }}
                      onMouseEnter={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = c.gray5; }}
                      onMouseLeave={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      <span style={{ fontSize: 12, fontWeight: 700, color: isActive ? c.blue100 : c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {section.title}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{
                          fontSize: 11, fontWeight: 700, color: c.blue100,
                          backgroundColor: c.blue10, borderRadius: rad.pill,
                          padding: '1px 7px', lineHeight: '18px',
                        }}>{section.count}</span>
                        <span style={{ fontSize: 12, color: c.gray100, transform: isActive ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s' }}>⌄</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Footer */}
        <div style={{ padding: '16px 20px', borderTop: `1px solid ${c.gray20}` }}>
          <div style={{ fontSize: 11, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Walmart · AI + Product + Design</div>
          <div style={{ fontSize: 10, color: c.gray40, marginTop: 2, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Version 1.0 · Port 3205</div>
        </div>
      </div>

      {/* ── MAIN CONTENT ──────────────────────────────────────────── */}
      <div style={{ flex: 1, overflowY: 'auto', backgroundColor: c.white }}>

        {activePage === 'colors' ? (
          /* Colors Page */
          <ColorsShowcase searchQuery={colorSearchQuery} onSearchChange={setColorSearchQuery} />
        ) : activePage === 'components' ? (
          <>
            {/* Page Header */}
            <div style={{ padding: '48px 48px 24px' }}>
              <div style={{ fontSize: 38, fontWeight: 700, color: c.gray160, lineHeight: '1.2', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>
                AX Components
              </div>
              <p style={{ fontSize: 16, color: c.gray120, marginTop: 8, maxWidth: 700, lineHeight: '1.6', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>
                A portable kit of MyWalmart AX components from <code style={{ fontSize: 14, backgroundColor: c.gray10, padding: '2px 6px', borderRadius: 4 }}>@walmart/ax-components</code> and Living Design icons.
                Each component follows the Living Design specification with proper accessibility, semantic tokens, and responsive behavior.
              </p>
            </div>

            {/* Sections */}
            {filteredSections.map(section => (
              <div key={section.id} style={{ maxWidth: 1400 }}>

                {/* Section Divider — title + badge + line */}
                <div
                  ref={(el: any) => { sectionRefs.current[section.id] = el; }}
                  style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '48px 48px 24px' }}
                >
                  <span style={{ fontSize: 20, fontWeight: 700, color: c.gray160, whiteSpace: 'nowrap' }}>{section.title}</span>
                  <span style={{
                    fontSize: 12, fontWeight: 700, color: c.blue100,
                    backgroundColor: c.blue10, borderRadius: rad.pill,
                    padding: '2px 10px', lineHeight: '20px',
                  }}>{section.entries.length}</span>
                  <div style={{ flex: 1, height: 1, backgroundColor: c.gray20 }} />
                </div>

                {/* Card Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: 24,
                  padding: '0 48px',
                }}>
                  {section.entries.map(entry => (
                    <div
                      key={entry.id}
                      ref={(el: any) => { sectionRefs.current[entry.id] = el; }}
                      style={{
                        display: 'flex', flexDirection: 'column',
                        backgroundColor: c.white, borderRadius: 8,
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                        overflow: 'hidden', transition: 'box-shadow 0.2s, transform 0.2s',
                        cursor: 'default',
                        ...(entry.wide ? { gridColumn: '1 / -1' } : {}),
                      }}
                      onMouseEnter={(e: any) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                      onMouseLeave={(e: any) => { e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                      {/* Preview Area */}
                      <div style={{
                        padding: 24, backgroundColor: '#F7F7F8',
                        borderBottom: `1px solid ${c.gray20}`,
                        minHeight: 80, display: 'flex', alignItems: 'stretch',
                      }}>
                        <div style={{ width: '100%' }}>{entry.preview}</div>
                      </div>
                      {/* Label Area */}
                      <div style={{ padding: '16px 24px' }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: c.gray160, marginBottom: 4, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{entry.title}</div>
                        <div style={{ fontSize: 13, color: c.gray120, lineHeight: '1.5', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{entry.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Footer spacer */}
            <div style={{ height: 80 }} />
          </>
        ) : activePage === 'icons' ? (
          /* Icons Page */
          <LdIconShowcase searchQuery={iconSearchQuery} onSearchChange={setIconSearchQuery} iconSet={iconSet} onIconSetChange={setIconSet} />
        ) : activePage === 'screens' ? (
          /* Screens Page */
          <ScreensShowcase />
        ) : activePage === 'typography' ? (
          /* Typography Page */
          <TypographyShowcase />
        ) : (
          /* Illustrations Page */
          <IllustrationShowcase searchQuery={illustSearchQuery} onSearchChange={setIllustSearchQuery} activeSection={illustSection} sectionRefs={sectionRefs} />
        )}

      </div>
    </div>
  );
};
