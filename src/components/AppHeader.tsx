/**
 * [AX] App Header
 * ─────────────────────────────────────────────────────────────────────
 * Pixel-accurate iOS app header with:
 *   - Device status bar (Dynamic Island, time, signal/wifi/battery)
 *   - Optional warning banner
 *   - Title + left/right actions + avatar
 *
 * Ported from shared-lib/components/AppHeader.tsx into the 3205
 * canonical component library.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

// ═══════════════════════════════════════════════════════════════════════
// TOKENS
// ═══════════════════════════════════════════════════════════════════════

const ldColors = {
  'blue-100': '#0053e2',
  white:      '#ffffff',
};

export const BASE_HEADER_HEIGHT = 64;
const STATUS_BAR_HEIGHT = 54;

// ═══════════════════════════════════════════════════════════════════════
// STATUS BAR SVG ASSETS
// ═══════════════════════════════════════════════════════════════════════

const DYNAMIC_ISLAND_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="37" viewBox="0 0 126 37" fill="none"><rect x="0" y="0" width="126" height="37" rx="18.5" fill="#1a1a1a"/></svg>`;
const STATUS_ICONS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="67" height="12" viewBox="0 0 66.6604 11.3333" fill="none"><g><g><path fill-rule="evenodd" clip-rule="evenodd" d="M16 0.33H15C14.4477 0.33 14 0.777715 14 1.33V9.99667C14 10.549 14.4477 10.9967 15 10.9967H16C16.5523 10.9967 17 10.549 17 9.99667V1.33C17 0.777715 16.5523 0.33 16 0.33ZM10.3333 2.66333H11.3333C11.8856 2.66333 12.3333 3.11105 12.3333 3.66333V9.99667C12.3333 10.549 11.8856 10.9967 11.3333 10.9967H10.3333C9.78105 10.9967 9.33333 10.549 9.33333 9.99667V3.66333C9.33333 3.11105 9.78105 2.66333 10.3333 2.66333ZM6.66667 4.99667H5.66667C5.11438 4.99667 4.66667 5.44438 4.66667 5.99667V9.99667C4.66667 10.549 5.11438 10.9967 5.66667 10.9967H6.66667C7.21895 10.9967 7.66667 10.549 7.66667 9.99667V5.99667C7.66667 5.44438 7.21895 4.99667 6.66667 4.99667ZM2 6.99667H1C0.447715 6.99667 0 7.44438 0 7.99667V9.99667C0 10.549 0.447715 10.9967 1 10.9967H2C2.55228 10.9967 3 10.549 3 9.99667V7.99667C3 7.44438 2.55228 6.99667 2 6.99667Z" fill="white"/></g><path fill-rule="evenodd" clip-rule="evenodd" d="M29.6666 2.27733C31.8825 2.27742 34.0137 3.12886 35.6196 4.65566C35.7405 4.77354 35.9338 4.77205 36.0529 4.65233L37.2089 3.48566C37.2692 3.42494 37.3029 3.34269 37.3024 3.25711C37.3019 3.17153 37.2673 3.08967 37.2063 3.02966C32.9912 -1.00989 26.3414 -1.00989 22.1263 3.02966C22.0652 3.08963 22.0306 3.17146 22.03 3.25704C22.0294 3.34262 22.063 3.42489 22.1233 3.48566L23.2796 4.65233C23.3986 4.77223 23.5921 4.77372 23.7129 4.65566C25.3191 3.12876 27.4505 2.27732 29.6666 2.27733ZM29.6666 6.07299C30.8841 6.07292 32.0581 6.52545 32.9606 7.34266C33.0827 7.45864 33.275 7.45613 33.3939 7.33699L34.5486 6.17033C34.6094 6.10913 34.6432 6.02612 34.6423 5.93985C34.6414 5.85359 34.606 5.77127 34.5439 5.71133C31.7957 3.15494 27.5398 3.15494 24.7916 5.71133C24.7295 5.77127 24.6941 5.85363 24.6933 5.93992C24.6925 6.02621 24.7263 6.10922 24.7873 6.17033L25.9416 7.33699C26.0606 7.45613 26.2529 7.45864 26.3749 7.34266C27.2768 6.52599 28.4499 6.0735 29.6666 6.07299ZM31.9796 8.62681C31.9814 8.71332 31.9474 8.79672 31.8856 8.85733L29.8883 10.873C29.8297 10.9322 29.7499 10.9656 29.6666 10.9656C29.5833 10.9656 29.5035 10.9322 29.4449 10.873L27.4473 8.85733C27.3856 8.79668 27.3516 8.71325 27.3534 8.62674C27.3553 8.54023 27.3927 8.45831 27.4569 8.40033C28.7325 7.32144 30.6007 7.32144 31.8763 8.40033C31.9404 8.45836 31.9778 8.54031 31.9796 8.62681Z" fill="white"/><g><path opacity="0.35" d="M44.9994 0.5H61.6654C62.862 0.5 63.8324 1.47037 63.8324 2.66699V8.66699C63.8322 9.86346 62.8619 10.833 61.6654 10.833H44.9994C43.8029 10.833 42.8326 9.86346 42.8324 8.66699V2.66699C42.8324 1.47038 43.8027 0.5 44.9994 0.5Z" stroke="white"/><path opacity="0.4" d="M65.3324 3.66667V7.66667C66.1371 7.32789 66.6604 6.5398 66.6604 5.66667C66.6604 4.79353 66.1371 4.00544 65.3324 3.66667" fill="white"/><path d="M44.3324 3.1C44.3324 2.49249 44.8249 2 45.4324 2H61.2324C61.8399 2 62.3324 2.49249 62.3324 3.1V8.23333C62.3324 8.84085 61.8399 9.33333 61.2324 9.33333H45.4324C44.8249 9.33333 44.3324 8.84085 44.3324 8.23333V3.1Z" fill="white"/></g></g></svg>`;

const dynamicIslandUri = `data:image/svg+xml,${encodeURIComponent(DYNAMIC_ISLAND_SVG)}`;
const statusIconsUri = `data:image/svg+xml,${encodeURIComponent(STATUS_ICONS_SVG)}`;

// ═══════════════════════════════════════════════════════════════════════
// SVG ICON HELPERS
// ═══════════════════════════════════════════════════════════════════════

type IconProps = { color?: string; size?: number };

const SvgIconInline: React.FC<{ d: string; color?: string; size?: number; viewBox?: string }> = ({
  d, color = ldColors.white, size = 24, viewBox = '0 0 24 24',
}) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}" fill="none"><path d="${d}" fill="${color}"/></svg>`;
  return <Image source={{ uri: `data:image/svg+xml,${encodeURIComponent(svg)}` }} style={{ width: size, height: size }} />;
};

const MenuIcon: React.FC<IconProps> = ({ color, size }) => (
  <SvgIconInline color={color} size={size} d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
);

const BackIcon: React.FC<IconProps> = ({ color, size = 28 }) => (
  <SvgIconInline color={color} size={size} d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
);

const CloseIcon: React.FC<IconProps> = ({ color, size = 24 }) => (
  <SvgIconInline color={color} size={size} d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
);

export const ChatIcon: React.FC<IconProps> = ({ color, size }) => (
  <SvgIconInline color={color} size={size} viewBox="0 0 16 16" d="M2.55419 12.4708L3.64307 10.2231L3.21525 9.54018C2.8194 8.87088 2.58885 8.1019 2.54837 7.29194L2.54195 7.02254C2.54885 4.33289 5.01649 1.99609 8.27191 1.99609C11.5319 1.99609 14.0019 4.33944 14.0019 7.03384C14.0019 9.72825 11.5319 12.0716 8.27191 12.0716C7.79595 12.0716 7.38231 12.0488 7 11.9916V13.0011C7.39769 13.0519 7.81544 13.0716 8.27191 13.0716C11.9765 13.0716 15.0019 10.3824 15.0019 7.03384C15.0019 3.68531 11.9765 0.996094 8.27191 0.996094C4.56731 0.996094 1.54194 3.68531 1.54194 7.03384L1.54895 7.32822C1.59562 8.30562 1.87443 9.24187 2.36135 10.0608L2.50188 10.2851L1.05195 13.278L1.02102 13.3571C0.902162 13.7521 1.30859 14.1324 1.70807 13.9516L5 12.4611V11.3633L2.55419 12.4708Z" />
);

// ═══════════════════════════════════════════════════════════════════════
// ICON BUTTON
// ═══════════════════════════════════════════════════════════════════════

const IconButton: React.FC<{
  icon: React.ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
}> = ({ icon, onPress, accessibilityLabel }) => (
  <TouchableOpacity
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    hitSlop={7}
    style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' }}
  >
    {icon}
  </TouchableOpacity>
);

// ═══════════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════════

export type HeaderVariant = 'screen' | 'subScreen' | 'overlayScreen';

export type ActionConfig = {
  icon?: React.ReactNode;
  onPress: () => void;
  accessibilityLabel?: string;
};

export type HeaderAction = React.ReactNode | ActionConfig;
export type HeaderTitle = string | React.ReactElement;

export interface AppHeaderProps {
  headerTitle: HeaderTitle;
  bannerOnClose: () => void;
  variant?: HeaderVariant;
  headerLeft?: HeaderAction;
  headerRight?: HeaderAction | HeaderAction[];
  AssociateAvatar?: React.ReactNode;
  bannerText?: string;
}

// ═══════════════════════════════════════════════════════════════════════
// APP HEADER COMPONENT
// ═══════════════════════════════════════════════════════════════════════

export const AxAppHeader: React.FC<AppHeaderProps> = ({
  headerTitle,
  variant = 'screen',
  headerLeft,
  headerRight,
  AssociateAvatar: avatarNode,
  bannerText,
  bannerOnClose,
}) => {
  const rightActions: HeaderAction[] = !headerRight ? [] : Array.isArray(headerRight) ? headerRight : [headerRight];

  const renderLeftAction = () => {
    if (headerLeft && React.isValidElement(headerLeft)) return headerLeft;
    const config = headerLeft as ActionConfig | undefined;
    // Auto-select default icon based on variant
    const defaultIcon = variant === 'subScreen'
      ? <BackIcon color={ldColors.white} size={28} />
      : variant === 'overlayScreen'
        ? <CloseIcon color={ldColors.white} size={24} />
        : <MenuIcon color={ldColors.white} size={24} />;
    const defaultLabel = variant === 'subScreen' ? 'Back' : variant === 'overlayScreen' ? 'Close' : 'Navigation Menu';
    return (
      <IconButton
        icon={config?.icon || defaultIcon}
        onPress={config?.onPress || (() => {})}
        accessibilityLabel={config?.accessibilityLabel || defaultLabel}
      />
    );
  };

  const renderRightAction = (action: HeaderAction, index: number) => {
    if (React.isValidElement(action)) return <View key={index}>{action}</View>;
    const config = action as ActionConfig;
    if (!config.icon) return null;
    return (
      <IconButton
        key={index}
        icon={config.icon}
        onPress={config.onPress}
        accessibilityLabel={config.accessibilityLabel || 'action button'}
      />
    );
  };

  const titleSize = variant === 'screen' ? 24 : 20;
  const titleLineHeight = variant === 'screen' ? 32 : 28;

  return (
    <View style={hStyles.safeArea}>
      {/* iOS Status Bar */}
      <View style={hStyles.statusBar}>
        <Text style={hStyles.statusTime}>9:41</Text>
        <Image source={{ uri: dynamicIslandUri }} style={hStyles.dynamicIsland} resizeMode="stretch" />
        <Image source={{ uri: statusIconsUri }} style={hStyles.statusIcons} resizeMode="contain" />
      </View>

      {/* Warning banner */}
      {bannerText ? (
        <View style={hStyles.banner}>
          <Text style={hStyles.bannerText}>{bannerText}</Text>
          <TouchableOpacity onPress={bannerOnClose} hitSlop={7}>
            <Text style={hStyles.bannerClose}>✕</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* Header bar */}
      <View style={hStyles.container}>
        <View style={hStyles.leftSection}>
          {renderLeftAction()}
          <View style={hStyles.content}>
            {typeof headerTitle === 'string' ? (
              <Text style={[hStyles.title, { fontSize: titleSize, lineHeight: titleLineHeight }]} numberOfLines={1}>
                {headerTitle}
              </Text>
            ) : headerTitle}
          </View>
        </View>
        <View style={hStyles.rightSection}>
          {rightActions.map((action, i) => renderRightAction(action, i))}
          {avatarNode}
        </View>
      </View>
    </View>
  );
};

AxAppHeader.displayName = 'AxAppHeader';

export const AppHeader = AxAppHeader;

// ═══════════════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════════════

const hStyles = StyleSheet.create({
  safeArea: {
    backgroundColor: ldColors['blue-100'],
  },
  statusBar: {
    height: 54,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  statusTime: {
    position: 'absolute',
    left: 24, top: 17,
    color: ldColors.white,
    fontSize: 15, fontWeight: '600',
    letterSpacing: -0.5, lineHeight: 20,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    width: 54, textAlign: 'center',
  },
  dynamicIsland: {
    position: 'absolute', top: 10,
    left: '50%', marginLeft: -63,
    width: 126, height: 37, borderRadius: 18.5,
  } as any,
  statusIcons: {
    position: 'absolute', right: 18.67, top: 21,
    width: 67, height: 12,
  } as any,
  banner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#FFF3CD', paddingHorizontal: 16, paddingVertical: 10,
  },
  bannerText: { flex: 1, fontSize: 14, color: '#46474a' },
  bannerClose: { fontSize: 16, color: '#46474a', paddingLeft: 12 },
  container: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: ldColors['blue-100'],
    paddingLeft: 8, paddingRight: 16, paddingVertical: 16,
    height: BASE_HEADER_HEIGHT,
  },
  leftSection: {
    flexDirection: 'row', alignItems: 'center', flex: 1, gap: 8,
  },
  content: {
    flex: 1, justifyContent: 'center', alignItems: 'flex-start',
  },
  title: {
    color: ldColors.white, fontWeight: '700',
    fontFamily: 'EverydaySans, system-ui, -apple-system, sans-serif',
  },
  rightSection: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 8,
  },
});

export default AxAppHeader;
