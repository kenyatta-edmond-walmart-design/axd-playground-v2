/**
 * NavHeader — Back / hamburger navigation bar for inventory sub-screens
 * ─────────────────────────────────────────────────────────────────────────────
 * Ported from mw-home/src/components/AppHeader.tsx into 3205 canonical lib.
 * Uses bridgeTokens for consistency with scenario files.
 *
 * 3 variants:
 *   'default'  — Hamburger menu icon (top-level screens)
 *   'back'     — Chevron ‹ back (sub-screens)
 *   'none'     — No left icon
 */
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { color, font, spacing, primitive } from '../sandbox/bridgeTokens';

const HEADER_BG = primitive.blue100; // #0053e2

const ChevronBack = () => (
  <Text style={iconStyles.chevron}>{'‹'}</Text>
);

const HamburgerIcon = () => (
  <View style={iconStyles.hamburgerWrap}>
    {[0, 1, 2].map(i => (
      <View key={i} style={iconStyles.hamburgerLine} />
    ))}
  </View>
);

const iconStyles = StyleSheet.create({
  chevron:       { color: '#FFFFFF', fontSize: 28, fontWeight: '300', marginTop: -2 },
  hamburgerWrap: { gap: 4, justifyContent: 'center' },
  hamburgerLine: { width: 20, height: 2, backgroundColor: '#FFFFFF', borderRadius: 1 },
});

export interface NavHeaderIcon {
  icon: React.ReactNode;
  onPress?: () => void;
  label?: string;
}

export type NavHeaderVariant = 'default' | 'back' | 'none';

export interface NavHeaderProps {
  title: string;
  variant?: NavHeaderVariant;
  onBack?: () => void;
  rightIcons?: NavHeaderIcon[];
  rightElement?: React.ReactNode;
  iconSize?: number;
}

export const NavHeader: React.FC<NavHeaderProps> = ({
  title,
  variant = 'default',
  onBack,
  rightIcons,
  rightElement,
  iconSize = 28,
}) => {
  const renderLeftIcon = () => {
    switch (variant) {
      case 'back':    return <ChevronBack />;
      case 'default': return <HamburgerIcon />;
      case 'none':    return null;
    }
  };

  const showLeftButton = variant !== 'none' && onBack;
  const hasRight = (rightIcons && rightIcons.length > 0) || rightElement;

  return (
    <View style={s.bar}>
      <View style={s.left}>
        {showLeftButton && (
          <Pressable
            onPress={onBack}
            style={[s.iconBtn, { width: iconSize, height: iconSize }]}
            accessibilityRole="button"
            accessibilityLabel={variant === 'default' ? 'Open menu' : 'Go back'}
          >
            {renderLeftIcon()}
          </Pressable>
        )}
        <Text style={s.title} numberOfLines={1}>{title}</Text>
      </View>

      {hasRight && (
        <View style={s.right}>
          {rightIcons?.map((item, idx) => (
            <Pressable
              key={idx}
              onPress={item.onPress}
              style={[s.iconBtn, { width: iconSize, height: iconSize }]}
              accessibilityRole="button"
              accessibilityLabel={item.label}
            >
              {item.icon}
            </Pressable>
          ))}
          {rightElement}
        </View>
      )}
    </View>
  );
};

const s = StyleSheet.create({
  bar: {
    backgroundColor: HEADER_BG,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    flex: 1,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: color.textOnDark,
    fontSize: font.size.xl,
    fontFamily: font.family.sans,
    fontWeight: font.weight.bold,
    flexShrink: 1,
  },
});
