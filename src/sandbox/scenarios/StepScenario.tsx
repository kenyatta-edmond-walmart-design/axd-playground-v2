/**
 * StepScenario — Default build template
 * ─────────────────────────────────────────────────────────────────────
 * A clean starting point for step/flow screens:
 *   - [AX] App Header (back arrow, title, no avatar)
 *   - Scrollable content area (empty canvas to build on)
 *   - [AX] Button Group pinned to the bottom (primary + secondary)
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppHeader, ChatIcon } from '../../components';
import { color, font, spacing } from '../bridgeTokens';

// ─── Button Group ─────────────────────────────────────────────────────────────
const ButtonGroup: React.FC<{
  primaryLabel: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
}> = ({ primaryLabel, secondaryLabel, onPrimary, onSecondary }) => (
  <View style={styles.buttonGroup}>
    {secondaryLabel && (
      <TouchableOpacity style={styles.secondaryBtn} onPress={onSecondary} activeOpacity={0.7}>
        <Text style={styles.secondaryBtnText}>{secondaryLabel}</Text>
      </TouchableOpacity>
    )}
    <TouchableOpacity style={styles.primaryBtn} onPress={onPrimary} activeOpacity={0.7}>
      <Text style={styles.primaryBtnText}>{primaryLabel}</Text>
    </TouchableOpacity>
  </View>
);

// ─── Main Scenario ────────────────────────────────────────────────────────────
export const StepScenario: React.FC<{ onNavigate?: (screen: string) => void }> = ({ onNavigate }) => {
  return (
    <View style={{ flex: 1, backgroundColor: color.bgSurface }}>

      {/* [AX] App Header — subScreen variant with back arrow */}
      <AppHeader
        headerTitle="Step"
        variant="subScreen"
        bannerOnClose={() => {}}
        headerLeft={{ onPress: () => onNavigate?.('home'), accessibilityLabel: 'Back' }}
      />

      {/* ── Content area — empty canvas ── */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Placeholder — replace with your step content */}
        <View style={styles.placeholder}>
          <Text style={styles.placeholderTitle}>Step content</Text>
          <Text style={styles.placeholderBody}>
            Replace this area with your screen content — form fields, instructions, illustrations, or any AX/LD components.
          </Text>
        </View>
      </ScrollView>

      {/* [AX] Button Group — pinned to bottom */}
      <ButtonGroup
        primaryLabel="Continue"
        secondaryLabel="Back"
        onPrimary={() => {}}
        onSecondary={() => onNavigate?.('home')}
      />
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  contentContainer: {
    flexGrow: 1,
    padding: spacing.lg,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    gap: spacing.sm,
  },
  placeholderTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: color.textPrimary,
    fontFamily: font.family.sans,
    textAlign: 'center',
  },
  placeholderBody: {
    fontSize: 15,
    color: color.textSecondary,
    fontFamily: font.family.sans,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
  },

  // Button Group — pinned footer
  buttonGroup: {
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: '#e3e4e5',
    backgroundColor: '#ffffff',
  },
  primaryBtn: {
    flex: 1,
    height: 52,
    borderRadius: 1000,
    backgroundColor: '#0053E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: font.family.sans,
  },
  secondaryBtn: {
    flex: 1,
    height: 52,
    borderRadius: 1000,
    borderWidth: 1.5,
    borderColor: '#2e2f32',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2e2f32',
    fontFamily: font.family.sans,
  },
});
