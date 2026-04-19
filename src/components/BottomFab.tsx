/**
 * BottomFab — Floating action button and bottom action bar
 * ─────────────────────────────────────────────────────────────────────────────
 * Ported from mw-home into 3205 canonical component library.
 *
 * Three modes:
 *   'fab-only'     — Floating circle in bottom-right corner (default)
 *   'bar-only'     — Full-width bottom bar with action button
 *   'fab-with-bar' — FAB above a full-width action bar
 */
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { color, font, spacing, radius, shadow } from '../sandbox/bridgeTokens';

export interface BottomFabProps {
  variant?: 'fab-only' | 'bar-only' | 'fab-with-bar';
  fabColor?: 'navy' | 'white';
  fabIcon?: React.ReactNode;
  onFabPress?: () => void;
  actionButton?: {
    label: string;
    icon?: React.ReactNode;
    onPress?: () => void;
    color?: 'blue' | 'navy';
  };
  leftElement?: React.ReactNode;
}

export const BottomFab: React.FC<BottomFabProps> = ({
  variant = 'fab-only',
  fabColor = 'navy',
  fabIcon,
  onFabPress,
  actionButton,
  leftElement,
}) => {
  const resolvedFabIcon = fabIcon ?? (
    <Text style={{ color: fabColor === 'navy' ? '#FFFFFF' : color.brandDark, fontSize: 24 }}>{'✦'}</Text>
  );
  const fabBg = fabColor === 'navy' ? color.brandDark : color.bgSurface;
  const btnBg = actionButton?.color === 'navy' ? color.brandDark : color.brandInteractive;

  if (variant === 'fab-only') {
    return (
      <Pressable
        onPress={onFabPress}
        style={[s.fab, shadow.fab, { backgroundColor: fabBg }]}
        accessibilityRole="button"
        accessibilityLabel="Quick action"
      >
        {resolvedFabIcon}
      </Pressable>
    );
  }

  if (variant === 'bar-only') {
    return (
      <View style={s.barContainer}>
        <View style={s.barInner}>
          {leftElement && <View style={s.leftEl}>{leftElement}</View>}
          {actionButton && (
            <Pressable
              onPress={actionButton.onPress}
              style={[s.actionBtn, { backgroundColor: btnBg }, !leftElement && { flex: 1 }]}
            >
              {actionButton.icon && <View style={s.btnIcon}>{actionButton.icon}</View>}
              <Text style={s.actionText}>{actionButton.label}</Text>
            </Pressable>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={s.comboContainer}>
      <View style={s.fabRow}>
        <Pressable
          onPress={onFabPress}
          style={[s.fab, shadow.fab, { backgroundColor: fabBg }]}
          accessibilityRole="button"
        >
          {resolvedFabIcon}
        </Pressable>
      </View>
      <View style={s.barInner}>
        {leftElement && <View style={s.leftEl}>{leftElement}</View>}
        {actionButton && (
          <Pressable
            onPress={actionButton.onPress}
            style={[s.actionBtn, { backgroundColor: btnBg, flex: 1 }]}
          >
            {actionButton.icon && <View style={s.btnIcon}>{actionButton.icon}</View>}
            <Text style={s.actionText}>{actionButton.label}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 16,
    zIndex: 10,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  barContainer: {},
  barInner: {
    backgroundColor: color.bgSurface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: color.divider,
    gap: spacing.md,
  },
  comboContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  fabRow: {
    alignItems: 'flex-end',
    paddingRight: spacing.lg,
    paddingBottom: spacing.md,
  },
  leftEl: { flex: 1 },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.pill,
    paddingVertical: 14,
    paddingHorizontal: spacing.xl,
  },
  actionText: {
    color: color.textOnDark,
    fontSize: font.size.lg,
    fontFamily: font.family.sans,
    fontWeight: font.weight.bold,
  },
  btnIcon: { marginRight: 0 },
});
