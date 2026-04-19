/**
 * SectionHeader — Section title with optional count, description, and action
 * ─────────────────────────────────────────────────────────────────────
 * Ported from shared-lib/components/SectionHeader.tsx into the 3205
 * canonical component library.
 *
 * Variants:
 *   - Title only
 *   - Title + description
 *   - Title + count badge + action link
 *   - Title + right link
 */

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

// ── Types ───────────────────────────────────────────────────────────────

export interface SectionHeaderProps {
  title: string;
  titleSize?: number;
  count?: number;
  countVariant?: 'inline' | 'badge';
  description?: string;
  rightAction?: {
    label: string;
    onPress?: () => void;
  };
  rightElement?: React.ReactNode;
  paddingHorizontal?: number;
  paddingTop?: number;
  paddingBottom?: number;
}

// ── Component ───────────────────────────────────────────────────────────

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  titleSize = 20,
  count,
  countVariant = 'inline',
  description,
  rightAction,
  rightElement,
  paddingHorizontal = 16,
  paddingTop = 20,
  paddingBottom = 12,
}) => {
  const hasRight = rightAction || rightElement;
  const hasCount = count !== undefined;

  return (
    <View style={[s.container, { paddingHorizontal, paddingTop, paddingBottom }]}>
      <View style={hasRight ? s.row : undefined}>
        <View style={s.titleRow}>
          <Text style={[s.title, { fontSize: titleSize }]}>
            {title}
            {hasCount && countVariant === 'inline' && (
              <Text style={s.countInline}>{` (${count})`}</Text>
            )}
          </Text>
          {hasCount && countVariant === 'badge' && (
            <View style={s.badge}>
              <Text style={s.badgeText}>{count}</Text>
            </View>
          )}
        </View>

        {rightAction && (
          <Pressable onPress={rightAction.onPress}>
            <Text style={s.action}>{rightAction.label}</Text>
          </Pressable>
        )}
        {rightElement}
      </View>

      {description && (
        <Text style={s.description}>{description}</Text>
      )}
    </View>
  );
};

// ── Styles ──────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  container: {},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontFamily: 'EverydaySans, -apple-system, sans-serif',
    fontWeight: '700',
    color: '#2e2f32',
  },
  countInline: {
    fontWeight: '400',
    color: '#74767c',
  },
  badge: {
    backgroundColor: '#e9f1fe',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 13,
    fontFamily: 'EverydaySans, -apple-system, sans-serif',
    fontWeight: '700',
    color: '#0053e2',
  },
  description: {
    fontSize: 15,
    fontFamily: 'EverydaySans, -apple-system, sans-serif',
    fontWeight: '400',
    color: '#74767c',
    lineHeight: 20,
    marginTop: 4,
  },
  action: {
    fontSize: 15,
    fontFamily: 'EverydaySans, -apple-system, sans-serif',
    fontWeight: '400',
    color: '#2e2f32',
    textDecorationLine: 'underline',
  },
});
