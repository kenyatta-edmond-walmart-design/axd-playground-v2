/**
 * Bridge Tokens — Maps shared-lib token API to 3205 component library
 * ─────────────────────────────────────────────────────────────────────
 * The preview-app scenarios import { color, font, spacing, primitive }
 * from '@shared/tokens'. This bridge re-exports a compatible API using
 * 3205's canonical token values so scenarios render identically.
 */

// ═══════════════════════════════════════════════════════════════════════
// PRIMITIVE COLORS — Full LD color scale
// ═══════════════════════════════════════════════════════════════════════

export const primitive = {
  black:   '#000000',
  white:   '#ffffff',

  // Blue
  blue5:   '#f0f5ff',
  blue10:  '#e9f1fe',
  blue20:  '#c9dcfd',
  blue30:  '#acc8fb',
  blue40:  '#90b5f9',
  blue50:  '#7aa5f6',
  blue60:  '#5e93f3',
  blue70:  '#4380ef',
  blue80:  '#2e70eb',
  blue90:  '#175ee2',
  blue100: '#0053e2',
  blue110: '#114ab6',
  blue120: '#003fb2',
  blue130: '#002e99',
  blue140: '#002185',
  blue150: '#001270',
  blue160: '#001e60',
  blue170: '#080042',
  blue180: '#0e002e',

  // Cyan
  cyan5:   '#f0faff',
  cyan10:  '#e7f6fe',
  cyan20:  '#c9ebfd',
  cyan30:  '#90d6f9',
  cyan40:  '#79cdf6',
  cyan50:  '#4dbdf5',
  cyan60:  '#2eacea',
  cyan70:  '#189ee2',
  cyan80:  '#0092db',
  cyan90:  '#0083c7',
  cyan100: '#0076b3',

  // Gray
  gray5:   '#f8f8f8',
  gray10:  '#f1f1f2',
  gray20:  '#e3e4e5',
  gray30:  '#d5d6d8',
  gray40:  '#c7c8cb',
  gray50:  '#babbbe',
  gray60:  '#acadb0',
  gray70:  '#9e9fa3',
  gray80:  '#909196',
  gray90:  '#828489',
  gray100: '#74767c',
  gray110: '#686a70',
  gray120: '#5d5e63',
  gray130: '#515357',
  gray140: '#46474a',
  gray150: '#3a3b3e',
  gray160: '#2e2f32',
  gray170: '#232325',
  gray180: '#171819',

  // Green
  green5:  '#f4f9f2',
  green10: '#eaf3e6',
  green20: '#d4e7cd',
  green30: '#bfdbb3',
  green40: '#aacf9a',
  green50: '#95c381',
  green60: '#7fb768',
  green70: '#6aab4f',
  green80: '#559f35',
  green90: '#3f931c',
  green100:'#2a8703',
  green110:'#1d7a00',
  green120:'#146d00',
  green130:'#0b5f00',
  green140:'#055200',
  green150:'#004400',
  green160:'#003600',

  // Orange
  orange5:  '#fff8f0',
  orange10: '#fef0e0',
  orange20: '#fde0c2',
  orange30: '#fdb280',
  orange40: '#fc9f5f',
  orange50: '#fb8c3e',
  orange60: '#f57a1e',
  orange70: '#e86c10',
  orange80: '#d15e05',
  orange90: '#ba5000',
  orange100:'#a34400',

  // Red
  red5:    '#fff5f5',
  red10:   '#feecec',
  red20:   '#fdd8d8',
  red100:  '#c50f1f',
  red110:  '#b10e1b',

  // Spark (Walmart Yellow)
  spark5:  '#fffcf0',
  spark10: '#fff8e0',
  spark20: '#fff0c2',
  spark30: '#ffe190',
  spark40: '#ffd75e',
  spark50: '#ffcc2c',
  spark60: '#ffc220',
  spark70: '#e8a500',
  spark80: '#d19300',
  spark90: '#ba8200',
  spark100:'#a37100',

  // Purple
  purple10: '#F5F0FF',
  purple20: '#EDE9FE',
  purple30: '#DDD6FE',
  purple40: '#C4B5FD',
  purple50: '#A78BFA',

  // Teal
  teal50:  '#38c8b0',

  // Yellow
  yellow50: '#ffd75e',
};

// ═══════════════════════════════════════════════════════════════════════
// SEMANTIC COLORS — Maps design intent to primitives
// ═══════════════════════════════════════════════════════════════════════

export const color = {
  // Brand
  brandPrimary:      primitive.blue100,
  brandInteractive:  '#0071DC',          // Walmart interactive blue
  brandDark:         '#041E42',          // navy100 — FAB, bottom bars

  // Backgrounds
  bgPage:            primitive.gray5,
  bgSurface:         primitive.white,
  bgSubtle:          primitive.gray5,
  bgMuted:           primitive.gray10,

  // Text
  textPrimary:       primitive.gray160,
  textHeading:       primitive.black,    // #000000 — bold headings, counts
  textSecondary:     primitive.gray100,
  textDisabled:      primitive.gray40,
  textOnDark:        primitive.white,
  textLink:          '#0071DC',          // interactive text links
  textLinkDark:      '#004F9A',          // dark link variant

  // Borders
  border:            primitive.gray20,
  divider:           primitive.gray20,
  borderSubtle:      primitive.gray20,

  // Status
  error:             '#DE1C24',          // figmaErrorRed
  success:           '#2E7D32',          // figmaSuccessGreen
  successDot:        '#6DD400',          // online / clocked-in dot
  warning:           primitive.spark100,

  // Tags
  tagBlueBg:         '#E6F1FC',
  tagBlueText:       '#004F9A',
  tagAmberBg:        '#FFF3D6',
  tagAmberText:      '#6B4D1F',
  tagGrayBg:         primitive.gray10,
  tagGrayText:       primitive.gray130,
  tagRedBg:          '#FDEDED',
  tagRedText:        '#B71C1C',
  tagGreenBg:        '#E6F4EA',
  tagGreenText:      '#1B7A3D',

  // Alerts
  alertInfoBg:       primitive.blue5,
  alertSuccessBg:    primitive.green5,
  alertWarningBg:    '#FFF3CD',
  alertErrorBg:      '#FCE4EC',

  // AI / Insight
  insightBg:         '#F0E6FF',
  insightText:       '#6B21A8',

  // Nav
  navQuickBar:       '#002D58',          // navy110 — MegaNav dark bar
  navOverlay:        'rgba(0,0,0,0.4)',

  // Icon circles & card accents
  iconCircleBg:      '#CCE3F8',
  cardBlueAccent:    '#D3EFF8',
  cardYellowAccent:  '#F8E6A5',
  cardPurpleAccent:  primitive.purple30,
};

// ═══════════════════════════════════════════════════════════════════════
// FONT TOKENS
// ═══════════════════════════════════════════════════════════════════════

export const font = {
  family: {
    sans: 'EverydaySans, Bogle, -apple-system, BlinkMacSystemFont, sans-serif',
    mono: 'EverydaySansMono, Courier New, monospace',
  },
  weight: {
    regular: '400' as const,
    bold: '700' as const,
  },
  size: {
    xs:  11,
    sm:  12,
    md:  14,
    lg:  16,
    xl:  18,
    xxl: 20,
    h2:  24,
  },
  lineHeight: {
    tight:  1.2,
    normal: 1.4,
    loose:  1.5,
  },
};

// ═══════════════════════════════════════════════════════════════════════
// SPACING
// ═══════════════════════════════════════════════════════════════════════

export const spacing = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  24,
  xxxl: 32,
};

// ═══════════════════════════════════════════════════════════════════════
// RADIUS
// ═══════════════════════════════════════════════════════════════════════

export const radius = {
  sm:   4,
  md:   8,
  lg:   12,
  xl:   16,
  pill: 24,
  full: 9999,
};

// ═══════════════════════════════════════════════════════════════════════
// SHADOWS
// ═══════════════════════════════════════════════════════════════════════

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardLifted: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  fab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
};
