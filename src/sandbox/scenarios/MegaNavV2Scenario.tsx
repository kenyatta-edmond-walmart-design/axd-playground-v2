/**
 * MegaNav V2 Scenario — Full-screen overlay showcase
 * Migrated from mw-home/src/screens/MegaNav.tsx
 *
 * Shows the MegaNav always-open on a dimmed background,
 * so designers can review all navigation items at a glance.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MegaNav } from './MegaNavScenario';
import { color, font, spacing } from '../bridgeTokens';

export const MegaNavV2Scenario: React.FC<{ onNavigate?: (screen: string) => void; onBack?: () => void }> = ({ onNavigate }) => (
  <View style={s.root}>
    {/* Background — simulates the app behind the nav */}
    <View style={s.bg}>
      <View style={s.bgHeader} />
      <View style={s.bgContent}>
        <Text style={s.hint}>← MegaNav is open</Text>
        <Text style={s.sub}>Tap any inventory item to navigate to that screen</Text>
      </View>
    </View>

    {/* MegaNav always visible */}
    <MegaNav
      visible={true}
      onClose={() => {}}
      onNavigate={onNavigate}
    />
  </View>
);

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bgPage, position: 'relative' },
  bg: { flex: 1 },
  bgHeader: { height: 72, backgroundColor: color.brandPrimary },
  bgContent: { flex: 1, padding: spacing.lg, alignItems: 'flex-end', justifyContent: 'center' },
  hint: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textSecondary, textAlign: 'right' },
  sub: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, textAlign: 'right', marginTop: spacing.xs, maxWidth: 100 },
});
