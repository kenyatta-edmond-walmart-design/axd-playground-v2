/**
 * Bottom Navigation Components — extracted from CurrentScreen.tsx
 * BottomNav (LD), AxBottomNav (AX), AxFloatingFab
 * Figma node 26618:250386
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { c, sp, rad } from './tokens';
import type { IconProps } from './icons';
import { AssistantButton } from './Controls';

// ── BottomNav (LD style) ─────────────────────────────────────────────────────
export const BottomNav: React.FC<{ items: { key: string; label: string; icon: React.ComponentType<IconProps> }[]; activeItem: string }> = ({ items, activeItem }) => (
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

// ── AX BottomNav ─────────────────────────────────────────────────────────────
type AxBottomNavItem = { key: string; label: string; icon: React.ComponentType<IconProps> };

export const AxBottomNav: React.FC<{
  items?: AxBottomNavItem[];
  activeItem?: string;
  fab?: boolean;
  onTabPress?: (key: string) => void;
}> = ({ items, activeItem = '', fab = true, onTabPress }) => {
  const activeColor = '#0053E2';
  const inactiveColor = '#74767C';
  const hasNav = items && items.length > 0;

  return (
    <View style={styles.wrapper}>
      {fab ? (
        <View style={[styles.fabContainer, { top: -(56 + 16) }]}>
          <AssistantButton onPress={() => {}} size={56} />
        </View>
      ) : null}
      {hasNav ? (
        <View style={styles.container}>
          <View style={styles.tabRow}>
            {items.map(item => {
              const active = item.key === activeItem;
              const Icon = item.icon;
              return (
                <TouchableOpacity key={item.key} onPress={() => onTabPress?.(item.key)} activeOpacity={0.7} style={styles.tabItem} accessibilityRole="tab" accessibilityState={{ selected: active }} accessibilityLabel={item.label}>
                  <Icon color={active ? activeColor : inactiveColor} size={24} />
                  <Text style={[styles.tabLabel, { color: active ? activeColor : inactiveColor, fontWeight: active ? '700' : '400' }]}>{item.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.homeIndicatorContainer}>
            <View style={styles.homeIndicatorBar} />
          </View>
        </View>
      ) : null}
    </View>
  );
};

// ── AxFloatingFab ────────────────────────────────────────────────────────────
export const AxFloatingFab: React.FC<{ onPress?: () => void }> = ({ onPress }) => (
  <View style={{ position: 'absolute' as const, bottom: 16, right: 16 }}>
    <AssistantButton onPress={onPress ?? (() => {})} size={56} />
  </View>
);

const styles = StyleSheet.create({
  wrapper: { position: 'relative' as const },
  fabContainer: { position: 'absolute' as const, right: 16, zIndex: 10 },
  container: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.08, shadowRadius: 16,
    // @ts-ignore
    boxShadow: '0 -4px 16px rgba(0,0,0,0.08)',
  },
  tabRow: { flexDirection: 'row' as const, paddingTop: 12, paddingBottom: 8 },
  tabItem: { flex: 1, minWidth: 48, alignItems: 'center' as const, justifyContent: 'center' as const, gap: 4 },
  tabLabel: { fontSize: 12, lineHeight: 16 },
  homeIndicatorContainer: { height: 34, alignItems: 'center' as const, justifyContent: 'flex-start' as const, paddingTop: 8 },
  homeIndicatorBar: { width: 134, height: 5, borderRadius: 100, backgroundColor: '#2E2F32' },
});
