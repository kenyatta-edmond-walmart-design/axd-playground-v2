/**
 * Features Scenario
 * Migrated from mw-home/src/screens/FeaturesLanding.tsx
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppHeader, SectionHeader, PlusIcon, PrintIcon } from '../../components';
import { color, font, shadow, spacing, radius } from '../bridgeTokens';

const DataTile: React.FC<{ value: string | number; label: string; isAlert?: boolean }> = ({ value, label, isAlert }) => (
  <View style={dt.card}>
    <Text style={[dt.value, isAlert && { color: color.error }]}>{value}</Text>
    <Text style={dt.label}>{label}</Text>
  </View>
);
const dt = StyleSheet.create({
  card: { flex: 1, backgroundColor: color.bgSurface, borderRadius: radius.lg, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', ...shadow.card, minHeight: 64 },
  value: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.h2, color: color.textPrimary, textAlign: 'center' },
  label: { fontFamily: font.family.sans, fontSize: font.size.sm, color: color.textPrimary, textAlign: 'center', marginTop: 2 },
});

const ChevronRow: React.FC<{ label: string; bold?: boolean; external?: boolean }> = ({ label, bold, external }) => (
  <TouchableOpacity style={cr.row} activeOpacity={0.7}>
    <Text style={[cr.label, bold && cr.labelBold]}>{label}</Text>
    <Text style={cr.chevron}>{external ? '↗' : '›'}</Text>
  </TouchableOpacity>
);
const cr = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, paddingHorizontal: spacing.lg, backgroundColor: color.bgSurface, borderBottomWidth: 1, borderBottomColor: color.divider },
  label: { fontFamily: font.family.sans, fontSize: font.size.lg, color: color.textPrimary },
  labelBold: { fontWeight: font.weight.bold },
  chevron: { fontSize: 20, color: color.textSecondary },
});

const TrainingVideoCard: React.FC = () => (
  <View style={tv.card}>
    <View style={tv.thumb}>
      <View style={tv.playBtn}>
        <Text style={{ color: color.bgSurface, fontSize: 16 }}>▶</Text>
      </View>
    </View>
    <View style={tv.info}>
      <Text style={tv.title}>Feature setup walkthrough</Text>
      <Text style={tv.subtitle}>Learn how to set up and manage features</Text>
    </View>
  </View>
);
const tv = StyleSheet.create({
  card: { marginHorizontal: spacing.lg, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: color.bgSurface, ...shadow.card },
  thumb: { height: 160, backgroundColor: color.cardBlueAccent, justifyContent: 'center', alignItems: 'center' },
  playBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', alignItems: 'center' },
  info: { padding: spacing.md, gap: 4 },
  title: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.md, color: color.textPrimary },
  subtitle: { fontFamily: font.family.sans, fontSize: font.size.sm, color: color.textSecondary },
});

const BottomBar: React.FC = () => (
  <View style={bb.container}>
    <View style={bb.fabRow}>
      <View style={bb.fab}><Text style={{ fontSize: 22 }}>✨</Text></View>
    </View>
    <View style={bb.barBg}>
      <TouchableOpacity style={bb.scanBtn} activeOpacity={0.8}>
        <Text style={bb.scanIcon}>⊞</Text>
        <Text style={bb.scanText}>Scan location label</Text>
      </TouchableOpacity>
    </View>
  </View>
);
const bb = StyleSheet.create({
  container: { position: 'absolute', bottom: 0, left: 0, right: 0, alignItems: 'flex-end' },
  fabRow: { paddingRight: spacing.lg, paddingBottom: spacing.md },
  fab: { width: 56, height: 56, borderRadius: 28, backgroundColor: color.bgSurface, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.15, shadowRadius: 5, elevation: 5 },
  barBg: { width: '100%', backgroundColor: color.bgSurface, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, shadowColor: '#000', shadowOffset: { width: 0, height: -1 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 5 },
  scanBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: spacing.sm, backgroundColor: color.brandDark, borderRadius: radius.pill, height: 48 },
  scanIcon: { color: color.textOnDark, fontSize: font.size.xl },
  scanText: { color: color.textOnDark, fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg },
});

export const FeaturesScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={{ flex: 1, backgroundColor: color.bgPage }}>
    <AppHeader headerTitle="Features" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }}
      headerRight={[
        { icon: <PlusIcon color="#FFFFFF" size={20} />, onPress: () => {}, accessibilityLabel: 'Add' },
        { icon: <PrintIcon color="#FFFFFF" size={20} />, onPress: () => {}, accessibilityLabel: 'Print' },
      ]}
    />
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 140 }}>
      <SectionHeader title="Needs attention" titleSize={16} rightAction={{ label: 'View all' }} paddingBottom={8} />
      <View style={{ flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg }}>
        <DataTile value={0} label="Nil-pick errors" />
        <DataTile value={3} label="Empty locations" isAlert />
        <DataTile value={6} label="Idle locations" isAlert />
      </View>

      <SectionHeader title="Feature tools" titleSize={16} paddingBottom={8} />
      <View style={{ backgroundColor: color.bgSurface, overflow: 'hidden' }}>
        <ChevronRow label="Set a located feature" bold />
      </View>

      <SectionHeader title="Feature orders" titleSize={16} paddingBottom={8} />
      <View style={{ backgroundColor: color.bgSurface, overflow: 'hidden' }}>
        <ChevronRow label="Order items" />
        <ChevronRow label="Order history" />
        <ChevronRow label="Feature plan" />
      </View>

      <SectionHeader title="Volume Producing Item (VPI)" titleSize={16} paddingBottom={8} />
      <View style={{ backgroundColor: color.bgSurface, overflow: 'hidden' }}>
        <ChevronRow label="VPI program" external />
      </View>

      <SectionHeader title="Feature training videos" titleSize={16} rightAction={{ label: 'View all' }} paddingBottom={8} />
      <TrainingVideoCard />
      <View style={{ height: 16 }} />
    </ScrollView>
    <BottomBar />
  </View>
);
