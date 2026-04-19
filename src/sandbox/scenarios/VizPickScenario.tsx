/**
 * VizPick Scenario
 * Migrated from mw-home/src/screens/VizPick.tsx
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppHeader, BottomFab, LocationPinIcon, PrintIcon } from '../../components';
import { Button } from '../../components/Button';
import { color, font, spacing, radius, shadow } from '../bridgeTokens';

interface ActionCard { icon: string; title: string; description: string; primaryLabel: string; secondaryLabel?: string; secondaryBadge?: number; }
interface MetricItem { label: string; value: string; unit: string; sub: string; }

const ACTION_CARDS: ActionCard[] = [
  { icon: '📦', title: 'Locate and pick inventory', description: 'Use VizPick to find items to stock to the salesfloor.', primaryLabel: 'Start VizPick camera', secondaryLabel: 'View all issues' },
  { icon: '🏷️', title: 'Manage cases', description: 'Print new VizPick labels and add cases to the backroom.', primaryLabel: 'Print new case labels', secondaryLabel: 'Create pallet' },
  { icon: '👔', title: 'Manage apparel', description: 'Scan hanging racks and WACOs to bin apparel in the backroom.', primaryLabel: 'View apparel pick lists (0)', secondaryLabel: 'Start binning apparel', secondaryBadge: 3 },
];

const METRICS: MetricItem[] = [
  { label: 'Unload time', value: '68', unit: ' mins', sub: 'of 80.00 total' },
  { label: 'Issue reported', value: '4', unit: ' issues', sub: 'of 80.00 total' },
  { label: 'Attendance', value: '3.5', unit: 'pts', sub: 'of 5 max' },
];

const ActionCardComponent: React.FC<{ card: ActionCard }> = ({ card }) => (
  <View style={ac.card}>
    <View style={ac.header}>
      <View style={ac.iconCircle}><Text style={{ fontSize: 28 }}>{card.icon}</Text></View>
      <View style={ac.textArea}><Text style={ac.title}>{card.title}</Text><Text style={ac.desc}>{card.description}</Text></View>
    </View>
    <View style={ac.buttons}>
      {card.secondaryLabel && <Button label={card.secondaryLabel} variant="outline" badge={card.secondaryBadge} fullWidth />}
      <Button label={card.primaryLabel} variant="filled" fullWidth />
    </View>
  </View>
);
const ac = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, borderRadius: radius.lg, marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: spacing.xl, ...shadow.card },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.lg, marginBottom: spacing.xl },
  iconCircle: { width: 52, height: 52, borderRadius: 26, backgroundColor: color.tagBlueBg, justifyContent: 'center', alignItems: 'center' },
  textArea: { flex: 1 },
  title: { fontSize: font.size.xl, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, marginBottom: 6 },
  desc: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, lineHeight: 20 },
  buttons: { gap: spacing.sm },
});

const MetricsSnapshot: React.FC = () => (
  <View style={mt.card}>
    <View style={mt.headerRow}><Text style={mt.title}>Metrics Snapshot</Text><Text style={mt.sub}>updated today</Text></View>
    <TouchableOpacity style={mt.viewBtn} activeOpacity={0.7}><Text style={mt.viewBtnText}>View metrics</Text></TouchableOpacity>
    <View style={mt.row}>
      {METRICS.map((m, i) => (
        <View key={i} style={[mt.col, i < METRICS.length - 1 && mt.colBorder]}>
          <Text style={mt.label}>{m.label}</Text>
          <View style={mt.valRow}><Text style={mt.val}>{m.value}</Text><Text style={mt.unit}>{m.unit}</Text></View>
          <Text style={mt.colSub}>{m.sub}</Text>
        </View>
      ))}
    </View>
    <View style={mt.linksRow}>
      <TouchableOpacity style={mt.linkPill} activeOpacity={0.7}><Text style={mt.linkText}>Full schedule</Text></TouchableOpacity>
      <TouchableOpacity style={mt.linkPill} activeOpacity={0.7}><Text style={mt.linkText}>Time clock</Text></TouchableOpacity>
    </View>
  </View>
);
const mt = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, marginHorizontal: spacing.lg, marginTop: spacing.xs, borderRadius: radius.lg, padding: spacing.lg, ...shadow.card },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  title: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  sub: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  viewBtn: { alignSelf: 'flex-start', marginBottom: spacing.lg },
  viewBtnText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.brandInteractive },
  row: { flexDirection: 'row', marginBottom: spacing.lg },
  col: { flex: 1, alignItems: 'center', paddingHorizontal: spacing.xs },
  colBorder: { borderRightWidth: 1, borderRightColor: color.divider },
  label: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginBottom: spacing.xs },
  valRow: { flexDirection: 'row', alignItems: 'baseline' },
  val: { fontSize: font.size.h2, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  unit: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginLeft: 2 },
  colSub: { fontSize: font.size.xs, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginTop: 2 },
  linksRow: { flexDirection: 'row', gap: spacing.sm },
  linkPill: { flex: 1, backgroundColor: color.bgPage, borderRadius: radius.md, paddingVertical: 10, alignItems: 'center' },
  linkText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.brandInteractive },
});

export const VizPickScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={s.root}>
    <AppHeader headerTitle="VizPick" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }}
      headerRight={[{ icon: <LocationPinIcon color="#FFFFFF" size={20} />, onPress: () => {}, accessibilityLabel: 'Location' }, { icon: <PrintIcon color="#FFFFFF" size={20} />, onPress: () => {}, accessibilityLabel: 'Print' }]}
    />
    <ScrollView style={s.scroll} contentContainerStyle={s.content}>
      <View style={{ height: spacing.lg }} />
      {ACTION_CARDS.map((card, i) => <ActionCardComponent key={i} card={card} />)}
      <MetricsSnapshot />
      <View style={{ height: 100 }} />
    </ScrollView>
    <BottomFab />
  </View>
);

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bgPage },
  scroll: { flex: 1 },
  content: { paddingBottom: 40 },
});
