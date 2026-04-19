/**
 * Topstock Scenario
 * Migrated from mw-home/src/screens/Topstock.tsx
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppHeader, BottomFab, SectionHeader, Tag } from '../../components';
import { ProgressBar } from '../../components/ProgressBar';
import { color, font, spacing, radius, shadow } from '../bridgeTokens';

interface CategoryCard { name: string; dateRange: string; priorityTag: string; isHighPriority: boolean; worked: number; total: number; }
interface ZoneRow { zone: string; worked: number; total: number; priorityTag: string; isHighPriority: boolean; }

const CATEGORIES: CategoryCard[] = [
  { name: 'Food & Consumables', dateRange: 'Jan 1–Jan 7', priorityTag: '20 priority', isHighPriority: false, worked: 64, total: 110 },
  { name: 'General Merchandise', dateRange: 'Jan 1–Jan 14', priorityTag: '10 priority', isHighPriority: false, worked: 22, total: 92 },
];

const ZONES: ZoneRow[] = [
  { zone: 'Zone A', worked: 10, total: 20, priorityTag: '10 priority', isHighPriority: false },
  { zone: 'Zone B', worked: 3, total: 11, priorityTag: '2 priority', isHighPriority: false },
  { zone: 'Zone C', worked: 10, total: 14, priorityTag: '6 priority', isHighPriority: false },
  { zone: 'Zone D', worked: 4, total: 12, priorityTag: '20 high priority', isHighPriority: true },
  { zone: 'Zone E', worked: 2, total: 16, priorityTag: '3 priority', isHighPriority: false },
  { zone: 'Zone F', worked: 10, total: 20, priorityTag: '20 high priority', isHighPriority: true },
  { zone: 'Zone G', worked: 9, total: 9, priorityTag: '20 high priority', isHighPriority: true },
  { zone: 'Zone H', worked: 12, total: 12, priorityTag: '2 priority', isHighPriority: false },
];

const CategoryCardComponent: React.FC<{ item: CategoryCard }> = ({ item }) => (
  <TouchableOpacity style={cc.card} activeOpacity={0.7}>
    <View style={cc.topRow}>
      <View><Text style={cc.name}>{item.name}</Text><Text style={cc.dateRange}>{item.dateRange}</Text></View>
      <Tag color={item.isHighPriority ? 'negative' : 'brand'}>{item.priorityTag}</Tag>
    </View>
    <View style={cc.statsRow}>
      <Text style={cc.statsValue}>{item.worked}/{item.total}</Text>
      <Text style={cc.statsLabel}> aisles worked</Text>
    </View>
    <ProgressBar value={item.worked} total={item.total} height={6} />
  </TouchableOpacity>
);
const cc = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, borderRadius: radius.lg, marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: spacing.lg, ...shadow.card },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  name: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  dateRange: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginTop: 2 },
  statsRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: spacing.md },
  statsValue: { fontSize: font.size.xxl, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  statsLabel: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
});

const ZoneRowComponent: React.FC<{ item: ZoneRow; isLast?: boolean }> = ({ item, isLast }) => (
  <View>
    <TouchableOpacity style={zr.row} activeOpacity={0.7}>
      <View style={zr.left}>
        <View style={zr.nameRow}>
          <Text style={zr.zone}>{item.zone}</Text>
          <Tag color={item.isHighPriority ? 'negative' : 'brand'}>{item.priorityTag}</Tag>
        </View>
        <Text style={zr.progress}>{item.worked}/{item.total} aisles worked</Text>
        <ProgressBar value={item.worked} total={item.total} height={6} />
      </View>
      <Text style={zr.chevron}>›</Text>
    </TouchableOpacity>
    {!isLast && <View style={zr.divider} />}
  </View>
);
const zr = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.lg, paddingHorizontal: spacing.lg },
  left: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xs },
  zone: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  progress: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  chevron: { fontSize: font.size.xxl, color: color.textSecondary, marginLeft: spacing.sm },
  divider: { height: 1, backgroundColor: color.divider, marginHorizontal: spacing.lg },
});

export const TopstockScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={s.root}>
    <AppHeader headerTitle="Topstock" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }} />
    <ScrollView style={s.scroll} contentContainerStyle={s.content}>
      <SectionHeader title="Aisles by category" description="Work priority aisles daily and work all aisles at least once within the scheduled time frame." />
      {CATEGORIES.map((cat, i) => <CategoryCardComponent key={i} item={cat} />)}
      <SectionHeader title="Aisles by zone" description="View aisle completion and work aisles as needed." />
      <View style={s.zoneCard}>
        {ZONES.map((zone, i) => <ZoneRowComponent key={i} item={zone} isLast={i === ZONES.length - 1} />)}
      </View>
      <View style={{ height: 100 }} />
    </ScrollView>
    <BottomFab />
  </View>
);

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bgPage },
  scroll: { flex: 1 },
  content: { paddingBottom: 40 },
  zoneCard: { backgroundColor: color.bgSurface, marginHorizontal: spacing.lg, borderRadius: radius.lg, overflow: 'hidden', ...shadow.card },
});
