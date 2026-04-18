/**
 * LD Color Tokens — Visual Reference
 * Sourced from Living Design primitive color tokens CSV.
 * Each palette shows the full ramp (5–180) with hex, token name, and contrast indicator.
 */

import React, { useState, useRef } from 'react';

// ── Design tokens ──────────────────────────────────────────────────────────
const c = {
  white: '#ffffff', black: '#000000',
  gray5: '#f8f8f8', gray10: '#f1f1f2', gray20: '#e3e4e5',
  gray100: '#74767c', gray120: '#5d5e63', gray160: '#2e2f32',
  blue5: '#f0f5ff', blue10: '#e9f1fe', blue100: '#0053e2',
};

const sp = { _50: 4, _100: 8, _150: 12, _200: 16, _300: 24, _400: 32, _600: 48 };
const rad = { card: 8, pill: 999 };

// ── Color palettes (from CSV) ──────────────────────────────────────────────

interface ColorStep { step: number; hex: string; token: string; }
interface ColorPalette { name: string; steps: ColorStep[]; }

const PALETTES: ColorPalette[] = [
  {
    name: 'Blue', steps: [
      { step: 5, hex: '#f0f5ff', token: 'colorBlue5' },
      { step: 10, hex: '#e9f1fe', token: 'colorBlue10' },
      { step: 20, hex: '#c9dcfd', token: 'colorBlue20' },
      { step: 30, hex: '#acc8fb', token: 'colorBlue30' },
      { step: 40, hex: '#90b5f9', token: 'colorBlue40' },
      { step: 50, hex: '#7aa5f6', token: 'colorBlue50' },
      { step: 60, hex: '#5e93f3', token: 'colorBlue60' },
      { step: 70, hex: '#4380ef', token: 'colorBlue70' },
      { step: 80, hex: '#2e70eb', token: 'colorBlue80' },
      { step: 90, hex: '#175ee2', token: 'colorBlue90' },
      { step: 100, hex: '#0053e2', token: 'colorBlue100' },
      { step: 110, hex: '#114ab6', token: 'colorBlue110' },
      { step: 120, hex: '#003fb2', token: 'colorBlue120' },
      { step: 130, hex: '#002e99', token: 'colorBlue130' },
      { step: 140, hex: '#002185', token: 'colorBlue140' },
      { step: 150, hex: '#001270', token: 'colorBlue150' },
      { step: 160, hex: '#001e60', token: 'colorBlue160' },
      { step: 170, hex: '#080042', token: 'colorBlue170' },
      { step: 180, hex: '#0e002e', token: 'colorBlue180' },
    ],
  },
  {
    name: 'Gray', steps: [
      { step: 5, hex: '#f8f8f8', token: 'colorGray5' },
      { step: 10, hex: '#f1f1f2', token: 'colorGray10' },
      { step: 20, hex: '#e3e4e5', token: 'colorGray20' },
      { step: 30, hex: '#d5d6d8', token: 'colorGray30' },
      { step: 40, hex: '#c7c8cb', token: 'colorGray40' },
      { step: 50, hex: '#babbbe', token: 'colorGray50' },
      { step: 60, hex: '#acadb0', token: 'colorGray60' },
      { step: 70, hex: '#9e9fa3', token: 'colorGray70' },
      { step: 80, hex: '#909196', token: 'colorGray80' },
      { step: 90, hex: '#828489', token: 'colorGray90' },
      { step: 100, hex: '#74767c', token: 'colorGray100' },
      { step: 110, hex: '#686a70', token: 'colorGray110' },
      { step: 120, hex: '#5d5e63', token: 'colorGray120' },
      { step: 130, hex: '#515357', token: 'colorGray130' },
      { step: 140, hex: '#46474a', token: 'colorGray140' },
      { step: 150, hex: '#3a3b3e', token: 'colorGray150' },
      { step: 160, hex: '#2e2f32', token: 'colorGray160' },
      { step: 170, hex: '#232325', token: 'colorGray170' },
      { step: 180, hex: '#171819', token: 'colorGray180' },
    ],
  },
  {
    name: 'Green', steps: [
      { step: 5, hex: '#f4f9f2', token: 'colorGreen5' },
      { step: 10, hex: '#eaf3e6', token: 'colorGreen10' },
      { step: 20, hex: '#d4e7cd', token: 'colorGreen20' },
      { step: 30, hex: '#bfdbb3', token: 'colorGreen30' },
      { step: 40, hex: '#aacf9a', token: 'colorGreen40' },
      { step: 50, hex: '#95c381', token: 'colorGreen50' },
      { step: 60, hex: '#7fb768', token: 'colorGreen60' },
      { step: 70, hex: '#6aab4f', token: 'colorGreen70' },
      { step: 80, hex: '#559f35', token: 'colorGreen80' },
      { step: 90, hex: '#3f931c', token: 'colorGreen90' },
      { step: 100, hex: '#2a8703', token: 'colorGreen100' },
      { step: 110, hex: '#267a03', token: 'colorGreen110' },
      { step: 120, hex: '#226c02', token: 'colorGreen120' },
      { step: 130, hex: '#1d5f02', token: 'colorGreen130' },
      { step: 140, hex: '#195102', token: 'colorGreen140' },
      { step: 150, hex: '#154402', token: 'colorGreen150' },
      { step: 160, hex: '#113601', token: 'colorGreen160' },
      { step: 170, hex: '#0d2901', token: 'colorGreen170' },
      { step: 180, hex: '#081b01', token: 'colorGreen180' },
    ],
  },
  {
    name: 'Red', steps: [
      { step: 5, hex: '#fef2f1', token: 'colorRed5' },
      { step: 10, hex: '#fde9e8', token: 'colorRed10' },
      { step: 20, hex: '#fbd0cc', token: 'colorRed20' },
      { step: 30, hex: '#f9bdb8', token: 'colorRed30' },
      { step: 40, hex: '#f8aca6', token: 'colorRed40' },
      { step: 50, hex: '#f69991', token: 'colorRed50' },
      { step: 60, hex: '#f4857c', token: 'colorRed60' },
      { step: 70, hex: '#f27066', token: 'colorRed70' },
      { step: 80, hex: '#f0594d', token: 'colorRed80' },
      { step: 90, hex: '#ee392b', token: 'colorRed90' },
      { step: 100, hex: '#ea1100', token: 'colorRed100' },
      { step: 110, hex: '#ce0f00', token: 'colorRed110' },
      { step: 120, hex: '#b70d00', token: 'colorRed120' },
      { step: 130, hex: '#a20c00', token: 'colorRed130' },
      { step: 140, hex: '#8d0a00', token: 'colorRed140' },
      { step: 150, hex: '#780900', token: 'colorRed150' },
      { step: 160, hex: '#630700', token: 'colorRed160' },
      { step: 170, hex: '#500600', token: 'colorRed170' },
      { step: 180, hex: '#3d0400', token: 'colorRed180' },
    ],
  },
  {
    name: 'Spark', steps: [
      { step: 5, hex: '#fffcf4', token: 'colorSpark5' },
      { step: 10, hex: '#fef6de', token: 'colorSpark10' },
      { step: 20, hex: '#fff3d2', token: 'colorSpark20' },
      { step: 30, hex: '#ffedbc', token: 'colorSpark30' },
      { step: 40, hex: '#ffe7a6', token: 'colorSpark40' },
      { step: 50, hex: '#fbe298', token: 'colorSpark50' },
      { step: 60, hex: '#ffda79', token: 'colorSpark60' },
      { step: 70, hex: '#ffd463', token: 'colorSpark70' },
      { step: 80, hex: '#ffce4d', token: 'colorSpark80' },
      { step: 90, hex: '#ffc836', token: 'colorSpark90' },
      { step: 100, hex: '#ffc220', token: 'colorSpark100' },
      { step: 110, hex: '#e6a31d', token: 'colorSpark110' },
      { step: 120, hex: '#cc851a', token: 'colorSpark120' },
      { step: 130, hex: '#b36a16', token: 'colorSpark130' },
      { step: 140, hex: '#995213', token: 'colorSpark140' },
      { step: 150, hex: '#803d10', token: 'colorSpark150' },
      { step: 160, hex: '#662b0d', token: 'colorSpark160' },
      { step: 170, hex: '#4d1c0a', token: 'colorSpark170' },
      { step: 180, hex: '#330f06', token: 'colorSpark180' },
    ],
  },
  {
    name: 'Purple', steps: [
      { step: 5, hex: '#f7f5f9', token: 'colorPurple5' },
      { step: 10, hex: '#efebf2', token: 'colorPurple10' },
      { step: 20, hex: '#e0d6e5', token: 'colorPurple20' },
      { step: 30, hex: '#d0c2d8', token: 'colorPurple30' },
      { step: 40, hex: '#c1adcb', token: 'colorPurple40' },
      { step: 50, hex: '#b199bf', token: 'colorPurple50' },
      { step: 60, hex: '#a184b2', token: 'colorPurple60' },
      { step: 70, hex: '#9270a5', token: 'colorPurple70' },
      { step: 80, hex: '#825b98', token: 'colorPurple80' },
      { step: 90, hex: '#73478b', token: 'colorPurple90' },
      { step: 100, hex: '#63327e', token: 'colorPurple100' },
      { step: 110, hex: '#592d71', token: 'colorPurple110' },
      { step: 120, hex: '#4f2865', token: 'colorPurple120' },
      { step: 130, hex: '#452358', token: 'colorPurple130' },
      { step: 140, hex: '#3b1e4c', token: 'colorPurple140' },
      { step: 150, hex: '#32193f', token: 'colorPurple150' },
      { step: 160, hex: '#281432', token: 'colorPurple160' },
      { step: 170, hex: '#1e0f26', token: 'colorPurple170' },
      { step: 180, hex: '#140a19', token: 'colorPurple180' },
    ],
  },
  {
    name: 'Orange', steps: [
      { step: 5, hex: '#fff7f2', token: 'colorOrange5' },
      { step: 10, hex: '#fff0e6', token: 'colorOrange10' },
      { step: 20, hex: '#fee0cc', token: 'colorOrange20' },
      { step: 30, hex: '#fed1b3', token: 'colorOrange30' },
      { step: 40, hex: '#fdc199', token: 'colorOrange40' },
      { step: 50, hex: '#fdb280', token: 'colorOrange50' },
      { step: 60, hex: '#fca266', token: 'colorOrange60' },
      { step: 70, hex: '#fc934d', token: 'colorOrange70' },
      { step: 80, hex: '#fb8333', token: 'colorOrange80' },
      { step: 90, hex: '#fb741a', token: 'colorOrange90' },
      { step: 100, hex: '#fa6400', token: 'colorOrange100' },
      { step: 110, hex: '#e15300', token: 'colorOrange110' },
      { step: 120, hex: '#c83c00', token: 'colorOrange120' },
      { step: 130, hex: '#af2f00', token: 'colorOrange130' },
      { step: 140, hex: '#962300', token: 'colorOrange140' },
      { step: 150, hex: '#7d1900', token: 'colorOrange150' },
      { step: 160, hex: '#641100', token: 'colorOrange160' },
      { step: 170, hex: '#4b0a00', token: 'colorOrange170' },
      { step: 180, hex: '#320500', token: 'colorOrange180' },
    ],
  },
  {
    name: 'Pink', steps: [
      { step: 5, hex: '#fef6fb', token: 'colorPink5' },
      { step: 10, hex: '#fce9f5', token: 'colorPink10' },
      { step: 20, hex: '#f8d2e3', token: 'colorPink20' },
      { step: 30, hex: '#f4bdd3', token: 'colorPink30' },
      { step: 40, hex: '#f0adcc', token: 'colorPink40' },
      { step: 50, hex: '#ea9ac3', token: 'colorPink50' },
      { step: 60, hex: '#e587ba', token: 'colorPink60' },
      { step: 70, hex: '#df74b1', token: 'colorPink70' },
      { step: 80, hex: '#d95fa7', token: 'colorPink80' },
      { step: 90, hex: '#d3479d', token: 'colorPink90' },
      { step: 100, hex: '#cb2c90', token: 'colorPink100' },
      { step: 110, hex: '#b62781', token: 'colorPink110' },
      { step: 120, hex: '#b1267d', token: 'colorPink120' },
      { step: 130, hex: '#8c1e64', token: 'colorPink130' },
      { step: 140, hex: '#781a55', token: 'colorPink140' },
      { step: 150, hex: '#651648', token: 'colorPink150' },
      { step: 160, hex: '#51123a', token: 'colorPink160' },
      { step: 170, hex: '#3e0e2c', token: 'colorPink170' },
      { step: 180, hex: '#2e0a21', token: 'colorPink180' },
    ],
  },
  {
    name: 'Cyan', steps: [
      { step: 5, hex: '#f0faff', token: 'colorCyan5' },
      { step: 10, hex: '#e7f6fe', token: 'colorCyan10' },
      { step: 20, hex: '#c9ebfd', token: 'colorCyan20' },
      { step: 30, hex: '#90d6f9', token: 'colorCyan30' },
      { step: 40, hex: '#79cdf6', token: 'colorCyan40' },
      { step: 50, hex: '#4dbdf5', token: 'colorCyan50' },
      { step: 60, hex: '#2eacea', token: 'colorCyan60' },
      { step: 70, hex: '#189ee2', token: 'colorCyan70' },
      { step: 80, hex: '#0092db', token: 'colorCyan80' },
      { step: 90, hex: '#0083c7', token: 'colorCyan90' },
      { step: 100, hex: '#0076b3', token: 'colorCyan100' },
      { step: 110, hex: '#006599', token: 'colorCyan110' },
      { step: 120, hex: '#005985', token: 'colorCyan120' },
      { step: 130, hex: '#004a70', token: 'colorCyan130' },
      { step: 140, hex: '#003857', token: 'colorCyan140' },
      { step: 150, hex: '#002e42', token: 'colorCyan150' },
      { step: 160, hex: '#001e2e', token: 'colorCyan160' },
      { step: 170, hex: '#00101a', token: 'colorCyan170' },
      { step: 180, hex: '#000c16', token: 'colorCyan180' },
    ],
  },
  {
    name: 'Teal', steps: [
      { step: 5, hex: '#f0f9fb', token: 'colorTeal5' },
      { step: 10, hex: '#e1f3f8', token: 'colorTeal10' },
      { step: 20, hex: '#c3e7ef', token: 'colorTeal20' },
      { step: 30, hex: '#a3dbe9', token: 'colorTeal30' },
      { step: 40, hex: '#82cfe1', token: 'colorTeal40' },
      { step: 50, hex: '#5dc3da', token: 'colorTeal50' },
      { step: 60, hex: '#25b6d3', token: 'colorTeal60' },
      { step: 70, hex: '#00a9c6', token: 'colorTeal70' },
      { step: 80, hex: '#009ab7', token: 'colorTeal80' },
      { step: 90, hex: '#008daa', token: 'colorTeal90' },
      { step: 100, hex: '#00809e', token: 'colorTeal100' },
      { step: 110, hex: '#00748f', token: 'colorTeal110' },
      { step: 120, hex: '#00667f', token: 'colorTeal120' },
      { step: 130, hex: '#005a6f', token: 'colorTeal130' },
      { step: 140, hex: '#004d5f', token: 'colorTeal140' },
      { step: 150, hex: '#00404f', token: 'colorTeal150' },
      { step: 160, hex: '#00333f', token: 'colorTeal160' },
      { step: 170, hex: '#00262f', token: 'colorTeal170' },
      { step: 180, hex: '#001a1f', token: 'colorTeal180' },
    ],
  },
];

// Special / standalone tokens
const SPECIAL_TOKENS = [
  { token: 'colorBlack', hex: '#000000' },
  { token: 'colorWhite', hex: '#ffffff' },
  { token: 'colorMagic1', hex: '#0053E2' },
  { token: 'colorMagic2', hex: '#3D90EC' },
  { token: 'colorMagic3', hex: '#79CDF6' },
  { token: 'colorMagic4', hex: '#E9F1FE' },
];

const TOTAL_TOKENS = PALETTES.reduce((sum, p) => sum + p.steps.length, 0) + SPECIAL_TOKENS.length;

// ── Helpers ────────────────────────────────────────────────────────────────

/** Returns relative luminance (0–1) for a hex color */
function luminance(hex: string): number {
  const rgb = hex.replace('#', '').match(/.{2}/g)!.map(h => {
    const v = parseInt(h, 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

/** Whether white text should be used on this bg */
function useWhiteText(hex: string): boolean {
  return luminance(hex) < 0.35;
}

/** Copy text to clipboard */
function copyToClipboard(text: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(text);
  }
}

// ── Components ─────────────────────────────────────────────────────────────

/** Single color swatch — clickable to copy hex */
const ColorSwatch: React.FC<{ step: number; hex: string; token: string }> = ({ step, hex, token }) => {
  const [copied, setCopied] = useState(false);
  const white = useWhiteText(hex);
  const fg = white ? '#ffffff' : '#2e2f32';
  const fgSub = white ? 'rgba(255,255,255,0.65)' : 'rgba(46,47,50,0.55)';

  const handleClick = () => {
    copyToClipboard(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      onClick={handleClick}
      style={{
        backgroundColor: hex,
        padding: '12px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        cursor: 'pointer',
        transition: 'opacity 0.15s',
        minHeight: 44,
      }}
      title={`Click to copy ${hex}`}
      onMouseEnter={(e: any) => { e.currentTarget.style.opacity = '0.85'; }}
      onMouseLeave={(e: any) => { e.currentTarget.style.opacity = '1'; }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: fg, fontFamily: 'inherit', minWidth: 28 }}>{step}</span>
        <span style={{ fontSize: 13, color: fgSub, fontFamily: 'monospace' }}>{token}</span>
      </div>
      <span style={{ fontSize: 13, fontWeight: 500, color: fg, fontFamily: 'monospace' }}>
        {copied ? '✓ copied' : hex}
      </span>
    </div>
  );
};

/** Special standalone swatch (black, white, magic) */
const SpecialSwatch: React.FC<{ token: string; hex: string }> = ({ token, hex }) => {
  const [copied, setCopied] = useState(false);
  const white = useWhiteText(hex);
  const fg = white ? '#ffffff' : '#2e2f32';

  const handleClick = () => {
    copyToClipboard(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      onClick={handleClick}
      style={{
        backgroundColor: hex,
        borderRadius: rad.card,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        cursor: 'pointer',
        border: hex === '#ffffff' ? `1px solid ${c.gray20}` : '1px solid transparent',
        transition: 'transform 0.15s, box-shadow 0.15s',
        minHeight: 80,
        justifyContent: 'flex-end',
      }}
      title={`Click to copy ${hex}`}
      onMouseEnter={(e: any) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'; }}
      onMouseLeave={(e: any) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'inherit' }}>{token}</span>
      <span style={{ fontSize: 12, color: fg, fontFamily: 'monospace', opacity: 0.7 }}>{copied ? '✓ copied' : hex}</span>
    </div>
  );
};

/** Full palette card — vertical strip of all swatches */
const PaletteCard: React.FC<{ palette: ColorPalette }> = ({ palette }) => {
  const midColor = palette.steps[Math.floor(palette.steps.length / 2)].hex;

  return (
    <div style={{
      borderRadius: rad.card,
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      transition: 'box-shadow 0.2s',
    }}>
      {/* Header — uses mid-range color as hero */}
      <div style={{
        backgroundColor: midColor,
        padding: '20px 16px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
      }}>
        <span style={{
          fontSize: 18,
          fontWeight: 700,
          color: useWhiteText(midColor) ? '#fff' : '#2e2f32',
          fontFamily: 'inherit',
        }}>
          {palette.name}
        </span>
        <span style={{
          fontSize: 12,
          fontWeight: 500,
          color: useWhiteText(midColor) ? 'rgba(255,255,255,0.7)' : 'rgba(46,47,50,0.55)',
          fontFamily: 'monospace',
        }}>
          {palette.steps.length} steps
        </span>
      </div>

      {/* Swatches */}
      {palette.steps.map(s => (
        <ColorSwatch key={s.step} step={s.step} hex={s.hex} token={s.token} />
      ))}
    </div>
  );
};

// ── Main export ────────────────────────────────────────────────────────────

interface ColorsShowcaseProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export { PALETTES, TOTAL_TOKENS };

export const ColorsShowcase: React.FC<ColorsShowcaseProps> = ({ searchQuery, onSearchChange }) => {
  const paletteRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const filteredPalettes = searchQuery
    ? PALETTES.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.steps.some(s =>
          s.token.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.hex.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : PALETTES;

  const filteredSpecial = searchQuery
    ? SPECIAL_TOKENS.filter(s =>
        s.token.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.hex.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SPECIAL_TOKENS;

  return (
    <>
      {/* Page Header */}
      <div style={{ padding: '48px 48px 24px' }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: c.gray160, lineHeight: '1.2', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>
          Color Tokens
        </div>
        <p style={{ fontSize: 16, color: c.gray120, marginTop: 8, maxWidth: 700, lineHeight: '1.6', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>
          Living Design primitive color tokens — {TOTAL_TOKENS} values across {PALETTES.length} palettes.
          Click any swatch to copy its hex value. Sourced from <code style={{ fontSize: 14, backgroundColor: c.gray10, padding: '2px 6px', borderRadius: 4 }}>@livingdesign/tokens</code>.
        </p>
      </div>

      {/* Special tokens section */}
      {filteredSpecial.length > 0 && (
        <div style={{ maxWidth: 1400 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '32px 48px 20px' }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: c.gray160, whiteSpace: 'nowrap' }}>Special</span>
            <span style={{
              fontSize: 12, fontWeight: 700, color: c.blue100,
              backgroundColor: c.blue10, borderRadius: rad.pill,
              padding: '2px 10px', lineHeight: '20px',
            }}>{filteredSpecial.length}</span>
            <div style={{ flex: 1, height: 1, backgroundColor: c.gray20 }} />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 12,
            padding: '0 48px',
          }}>
            {filteredSpecial.map(s => (
              <SpecialSwatch key={s.token} token={s.token} hex={s.hex} />
            ))}
          </div>
        </div>
      )}

      {/* Palette grid */}
      {filteredPalettes.length > 0 && (
        <div style={{ maxWidth: 1400 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '48px 48px 24px' }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: c.gray160, whiteSpace: 'nowrap' }}>Palettes</span>
            <span style={{
              fontSize: 12, fontWeight: 700, color: c.blue100,
              backgroundColor: c.blue10, borderRadius: rad.pill,
              padding: '2px 10px', lineHeight: '20px',
            }}>{filteredPalettes.length}</span>
            <div style={{ flex: 1, height: 1, backgroundColor: c.gray20 }} />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 24,
            padding: '0 48px',
          }}>
            {filteredPalettes.map(p => (
              <div key={p.name} ref={(el: any) => { paletteRefs.current[p.name] = el; }}>
                <PaletteCard palette={p} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {filteredPalettes.length === 0 && filteredSpecial.length === 0 && (
        <div style={{ padding: '80px 48px', textAlign: 'center' }}>
          <div style={{ fontSize: 16, color: c.gray100 }}>No colors matching "{searchQuery}"</div>
        </div>
      )}

      {/* Footer spacer */}
      <div style={{ height: 80 }} />
    </>
  );
};
