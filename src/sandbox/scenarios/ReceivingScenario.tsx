/**
 * Receiving Scenario
 * Migrated from mw-home/src/screens/Receiving.tsx
 */

import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { AppHeader, Tag } from '../../components';
import type { TagColor } from '../../components';
import { Button } from '../../components/Button';
import { color, font, spacing, radius, shadow } from '../bridgeTokens';

interface TruckCard { type: string; pallets: number; cases: string; trailer: string; statusLabel: string; timePrefix: string; time: string; tag: string; tagColor: TagColor; hasStartReceiving?: boolean; }

const TRUCKS: TruckCard[] = [
  { type: 'Frozen, Dairy, Deli', pallets: 15, cases: '2,650', trailer: 'Trailer 123123', statusLabel: 'Arrived', timePrefix: 'today,', time: '11:58am', tag: 'Arrived', tagColor: 'brand', hasStartReceiving: true },
  { type: 'General Merchandise', pallets: 20, cases: '2,093', trailer: 'Trailer 123123', statusLabel: 'ETA', timePrefix: 'today,', time: '11:58am', tag: 'On the way', tagColor: 'warning' },
  { type: 'Grocery', pallets: 9, cases: '962', trailer: 'Trailer 123123', statusLabel: 'ETA', timePrefix: 'today,', time: '11:58am', tag: 'Planned', tagColor: 'gray' },
  { type: 'Meat & Produce', pallets: 12, cases: '1,478', trailer: 'Trailer 123123', statusLabel: 'ETA', timePrefix: 'today,', time: '11:58am', tag: 'Planned', tagColor: 'gray' },
];

const FreightSectionHeader: React.FC = () => (
  <View style={sh.container}>
    <View style={sh.textArea}>
      <Text style={sh.heading}>Today's freight</Text>
      <Text style={sh.subtext}>Receive freight and report issues while unloading.</Text>
      <View style={sh.statsRow}><Text style={sh.statsValue}>1 of 4</Text><Text style={sh.statsLabel}> trucks arrived</Text></View>
    </View>
    <View style={sh.illustrationArea}><Text style={{ fontSize: 48 }}>🚛</Text></View>
  </View>
);
const sh = StyleSheet.create({
  container: { backgroundColor: color.bgSurface, marginHorizontal: spacing.lg, marginTop: spacing.lg, borderRadius: radius.lg, padding: spacing.xl, flexDirection: 'row', alignItems: 'center', ...shadow.card },
  textArea: { flex: 1 },
  heading: { fontSize: font.size.h2, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, marginBottom: spacing.sm },
  subtext: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary, lineHeight: 24, marginBottom: spacing.md },
  statsRow: { flexDirection: 'row', alignItems: 'baseline' },
  statsValue: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  statsLabel: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary },
  illustrationArea: { marginLeft: spacing.md, alignItems: 'center', justifyContent: 'center' },
});

const FilterPills: React.FC = () => (
  <View style={fp.row}>
    <View style={fp.pill}><Text style={fp.pillText}>Truck</Text><Text style={fp.chevron}>▾</Text></View>
    <View style={fp.pill}><Text style={fp.pillText}>Status</Text><Text style={fp.chevron}>▾</Text></View>
  </View>
);
const fp = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  pill: { flexDirection: 'row', alignItems: 'center', backgroundColor: color.bgSurface, borderRadius: 20, paddingHorizontal: 14, paddingVertical: spacing.sm, borderWidth: 1, borderColor: color.divider, gap: 6 },
  pillText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary },
  chevron: { fontSize: 10, color: color.textPrimary },
});

const TruckCardComponent: React.FC<{ truck: TruckCard }> = ({ truck }) => (
  <View style={tc.card}>
    <View style={tc.body}>
      <View style={tc.contentRow}>
        <View style={tc.info}>
          <Text style={tc.truckType}>{truck.type}</Text>
          <View style={tc.metricsRow}>
            <View style={tc.metric}><Text style={tc.metricValue}>{truck.pallets}</Text><Text style={tc.metricLabel}>pallets</Text></View>
            <View style={tc.metric}><Text style={tc.metricValue}>{truck.cases}</Text><Text style={tc.metricLabel}>cases</Text></View>
          </View>
          <Text style={tc.trailer}>{truck.trailer}</Text>
          <View style={tc.timeRow}>
            <Text style={tc.statusLabel}>{truck.statusLabel}</Text>
            <Text style={tc.timeText}> {truck.timePrefix} </Text>
            <Text style={tc.timeValue}>{truck.time}</Text>
          </View>
        </View>
        <Tag color={truck.tagColor}>{truck.tag}</Tag>
      </View>
    </View>
    <View style={tc.actions}>
      <View style={tc.btnWrap}><Button label="View details" variant="outline" fullWidth /></View>
      {truck.hasStartReceiving && <View style={tc.btnWrap}><Button label="Start receiving" variant="filled" fullWidth /></View>}
    </View>
  </View>
);
const tc = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, borderRadius: radius.lg, marginHorizontal: spacing.lg, marginBottom: spacing.md, ...shadow.card, overflow: 'hidden' },
  body: { padding: spacing.lg },
  contentRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  info: { flex: 1 },
  truckType: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, marginBottom: spacing.md },
  metricsRow: { flexDirection: 'row', gap: spacing.xxl, marginBottom: spacing.md },
  metric: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs },
  metricValue: { fontSize: font.size.xxl, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  metricLabel: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  trailer: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary, marginBottom: spacing.xs },
  timeRow: { flexDirection: 'row', alignItems: 'center' },
  statusLabel: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textPrimary },
  timeText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  timeValue: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  actions: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, paddingTop: spacing.xs },
  btnWrap: { flex: 1 },
});

const BottomBar: React.FC = () => (
  <View style={bb.container}>
    <View style={bb.fabWrap}><View style={bb.fab}><Text style={bb.fabIcon}>✦</Text></View></View>
    <Pressable style={bb.scanBtn}>
      <Text style={bb.scanIcon}>⎚</Text><Text style={bb.scanText}>Scan pallet label</Text>
    </Pressable>
  </View>
);
const bb = StyleSheet.create({
  container: { backgroundColor: color.bgSurface, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, paddingBottom: 28, borderTopWidth: 1, borderTopColor: color.divider, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  fabWrap: {},
  fab: { width: 48, height: 48, borderRadius: radius.pill, backgroundColor: color.brandDark, justifyContent: 'center', alignItems: 'center' },
  fabIcon: { color: color.textOnDark, fontSize: 20 },
  scanBtn: { flex: 1, backgroundColor: color.brandInteractive, borderRadius: radius.pill, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  scanIcon: { color: color.textOnDark, fontSize: 18 },
  scanText: { color: color.textOnDark, fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold },
});

export const ReceivingScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={s.root}>
    <AppHeader headerTitle="Receiving" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }} />
    <ScrollView style={s.scroll} contentContainerStyle={s.content}>
      <FreightSectionHeader />
      <FilterPills />
      {TRUCKS.map((truck, i) => <TruckCardComponent key={i} truck={truck} />)}
      <View style={{ height: 20 }} />
    </ScrollView>
    <BottomBar />
  </View>
);

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bgPage },
  scroll: { flex: 1 },
  content: { paddingBottom: 20 },
});
