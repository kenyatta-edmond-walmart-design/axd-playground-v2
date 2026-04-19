/**
 * RFID Scanning Scenario
 * Migrated from mw-home/src/screens/RFIDScanning.tsx
 */

import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { NavHeader, BottomFab, Tag } from '../../components';
import { ProgressBar } from '../../components/ProgressBar';
import { color, font, spacing, radius, shadow } from '../bridgeTokens';

const HelpIcon: React.FC = () => (
  <View style={helpStyles.circle}>
    <Text style={helpStyles.q}>?</Text>
  </View>
);
const helpStyles = StyleSheet.create({
  circle: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: color.textOnDark, justifyContent: 'center', alignItems: 'center' },
  q: { color: color.textOnDark, fontSize: 13, fontFamily: font.family.sans, fontWeight: font.weight.bold, lineHeight: 16 },
});

interface BusinessUnit { name: string; tag: string; progress: string; detail?: string; }
interface ScanStat { value: string; label: string; sub: string; percent: number; }
interface MetricItem { label: string; value: string; unit: string; sub: string; }

const BUSINESS_UNITS: BusinessUnit[] = [
  { name: 'General Merchandise', tag: 'Incomplete', progress: '0/8 zones finalized' },
  { name: 'Stock grocery', tag: 'Incomplete', progress: '8h 0m planned', detail: 'All work planned' },
];

const SCAN_STATS: ScanStat[] = [
  { value: '24%', label: 'total sales floor complete', sub: '585 locations of 2,441 locations', percent: 24 },
  { value: '10%', label: 'total backroom complete', sub: '16 locations of 160 locations', percent: 10 },
  { value: '0', label: 'flagged locations', sub: 'of 160 locations', percent: 0 },
];

const METRICS: MetricItem[] = [
  { label: 'Unload time', value: '68', unit: ' mins', sub: 'of 80.00 total' },
  { label: 'Issue reported', value: '4', unit: ' issues', sub: 'of 80.00 total' },
  { label: 'Attendance', value: '3.5', unit: 'pts', sub: 'of 5 max' },
];

const HeroCard: React.FC = () => (
  <View style={hero.card}>
    <View style={hero.textArea}>
      <Text style={hero.heading}>Count store inventory</Text>
      <Text style={hero.desc}>Ensure on hands are accurate and{'\n'}we are in stock for our customers.</Text>
    </View>
    <View style={hero.illustration}>
      <Text style={{ fontSize: 52 }}>📡</Text>
    </View>
  </View>
);
const hero = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, marginHorizontal: spacing.lg, marginTop: spacing.lg, borderRadius: radius.lg, padding: spacing.xl, flexDirection: 'row', alignItems: 'center', ...shadow.card },
  textArea: { flex: 1 },
  heading: { fontSize: font.size.h2, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, marginBottom: spacing.sm },
  desc: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary, lineHeight: 24 },
  illustration: { marginLeft: spacing.md },
});

const ScanningProgress: React.FC = () => (
  <View style={sp.card}>
    <Text style={sp.heading}>Today's scanning progress</Text>
    {SCAN_STATS.map((item, i) => (
      <View key={i} style={sp.statRow}>
        <ProgressBar value={item.percent} />
        <View style={sp.textRow}>
          <Text style={sp.statValue}>{item.value}</Text>
          <Text style={sp.statLabel}> {item.label}</Text>
        </View>
        <Text style={sp.statSub}>{item.sub}</Text>
      </View>
    ))}
    <Pressable style={sp.viewBtn}>
      <Text style={sp.viewBtnText}>View trucks</Text>
    </Pressable>
  </View>
);
const sp = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, marginHorizontal: spacing.lg, marginTop: spacing.md, borderRadius: radius.lg, padding: spacing.lg, ...shadow.card },
  heading: { fontSize: font.size.xl, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, marginBottom: spacing.lg },
  statRow: { marginBottom: spacing.lg },
  textRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 6 },
  statValue: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  statLabel: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary },
  statSub: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginTop: 2 },
  viewBtn: { alignSelf: 'flex-start', marginTop: spacing.xs },
  viewBtnText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textLink },
});

const ChooseWhereToScan: React.FC = () => (
  <View style={cw.container}>
    <View style={cw.headerRow}>
      <View style={cw.titleRow}>
        <Text style={cw.title}>Choose where to scan</Text>
        <View style={cw.countBadge}><Text style={cw.countText}>3</Text></View>
      </View>
      <Pressable style={cw.addBtn}>
        <Text style={cw.addBtnText}>Add associate</Text>
      </Pressable>
    </View>
    <Text style={cw.subtitle}>View zone progress and work zones as needed.</Text>
    {BUSINESS_UNITS.map((bu, i) => (
      <View key={i} style={cw.buCard}>
        <View style={cw.buTop}>
          <View style={cw.buNameRow}>
            <Text style={cw.buName}>{bu.name}</Text>
            <Tag color="warning">{bu.tag}</Tag>
          </View>
          <Text style={cw.buProgress}>{bu.progress}</Text>
          {bu.detail && <Text style={cw.buDetail}>{bu.detail}</Text>}
        </View>
        <View style={cw.unplannedSection}>
          <View style={cw.unplannedHeader}>
            <Text style={cw.unplannedTitle}>Unplanned actions</Text>
            <Text style={cw.unplannedCount}>(7)</Text>
          </View>
          <Text style={cw.unplannedDesc}>Highest priority work is listed first.</Text>
          <View style={cw.actionItem}>
            <View style={cw.actionTop}>
              <Text style={cw.actionCategory}>Stock grocery</Text>
              <Text style={cw.actionName}>Stock aisle A5</Text>
            </View>
            <View style={cw.actionMeta}>
              <Tag color="gray">Planned</Tag>
              <Text style={cw.actionTime}>3h 44m (313 cases)</Text>
            </View>
            <Text style={cw.actionAssignee}>Bethany Case</Text>
          </View>
          <View style={cw.actionItem}>
            <View style={cw.actionTop}>
              <Text style={cw.actionCategory}>Stock grocery</Text>
              <Text style={cw.actionName}>Stock D79 Infants Consumables</Text>
            </View>
            <View style={cw.actionMeta}>
              <Tag color="gray">Planned</Tag>
              <Text style={cw.actionTime}>47m (72 cases)</Text>
            </View>
            <Text style={cw.actionAssignee}>Bethany Case</Text>
            <View style={cw.insightRow}>
              <Text style={cw.insightLabel}>Best match:</Text>
              <Text style={cw.insightText}> Aurora has 7h 30m available.</Text>
            </View>
          </View>
          <Pressable style={cw.moreBtn}>
            <Text style={cw.moreBtnText}>+6 more actions</Text>
          </Pressable>
        </View>
      </View>
    ))}
  </View>
);
const cw = StyleSheet.create({
  container: { marginHorizontal: spacing.lg, marginTop: spacing.xl },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { fontSize: font.size.xl, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  countBadge: { backgroundColor: color.tagBlueBg, borderRadius: 10, paddingHorizontal: spacing.sm, paddingVertical: 2 },
  countText: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.brandInteractive },
  addBtn: { backgroundColor: color.brandInteractive, borderRadius: 20, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  addBtnText: { color: color.textOnDark, fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold },
  subtitle: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginBottom: spacing.lg },
  buCard: { backgroundColor: color.bgSurface, borderRadius: radius.lg, marginBottom: spacing.md, overflow: 'hidden', ...shadow.card },
  buTop: { padding: spacing.lg },
  buNameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.sm },
  buName: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  buProgress: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textLink },
  buDetail: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginTop: spacing.xs },
  unplannedSection: { borderTopWidth: 1, borderTopColor: color.divider, padding: spacing.lg },
  unplannedHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xs },
  unplannedTitle: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  unplannedCount: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  unplannedDesc: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginBottom: spacing.md },
  actionItem: { backgroundColor: color.bgPage, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm },
  actionTop: { marginBottom: 6 },
  actionCategory: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  actionName: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, marginTop: 2 },
  actionMeta: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xs },
  actionTime: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  actionAssignee: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary },
  insightRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, backgroundColor: color.insightBg, borderRadius: 6, padding: spacing.sm },
  insightLabel: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.insightText },
  insightText: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.insightText },
  moreBtn: { borderWidth: 1, borderColor: color.divider, borderRadius: 20, paddingVertical: spacing.sm, alignItems: 'center', marginTop: spacing.xs },
  moreBtnText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textLink },
});

const MetricsSnapshot: React.FC = () => (
  <View style={mt.card}>
    <View style={mt.headerRow}>
      <Text style={mt.title}>Metrics Snapshot</Text>
      <Text style={mt.sub}>updated today</Text>
    </View>
    <Pressable style={mt.viewBtn}>
      <Text style={mt.viewBtnText}>View metrics</Text>
    </Pressable>
    <View style={mt.row}>
      {METRICS.map((m, i) => (
        <View key={i} style={[mt.col, i < METRICS.length - 1 && mt.colBorder]}>
          <Text style={mt.label}>{m.label}</Text>
          <View style={mt.valRow}>
            <Text style={mt.val}>{m.value}</Text>
            <Text style={mt.unit}>{m.unit}</Text>
          </View>
          <Text style={mt.colSub}>{m.sub}</Text>
        </View>
      ))}
    </View>
    <View style={mt.linksRow}>
      <Pressable style={mt.linkPill}><Text style={mt.linkText}>Full schedule</Text></Pressable>
      <Pressable style={mt.linkPill}><Text style={mt.linkText}>Time clock</Text></Pressable>
    </View>
  </View>
);
const mt = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, marginHorizontal: spacing.lg, marginTop: spacing.md, borderRadius: radius.lg, padding: spacing.lg, ...shadow.card },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  title: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  sub: { fontSize: font.size.sm, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  viewBtn: { alignSelf: 'flex-start', marginBottom: spacing.lg },
  viewBtnText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textLink },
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
  linkText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textLink },
});

export const RFIDScanningScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={s.root}>
    <NavHeader
      title="RFID scanning"
      onBack={onBack}
      variant="back"
      rightIcons={[
        { icon: <Text style={{ color: color.textOnDark, fontSize: font.size.xl }}>⚡</Text> },
        { icon: <HelpIcon /> },
      ]}
    />
    <ScrollView style={s.scroll} contentContainerStyle={s.content}>
      <HeroCard />
      <ScanningProgress />
      <ChooseWhereToScan />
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
