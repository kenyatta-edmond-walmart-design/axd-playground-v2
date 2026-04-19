/**
 * Price Changes Scenario
 * ─────────────────────────────────────────────────────────────────────
 * Migrated from mw-home/src/screens/PriceChanges.tsx
 */

import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { NavHeader, BottomFab, SectionHeader } from '../../components';
import { Button } from '../../components/Button';
import { color, font, spacing, radius, shadow } from '../bridgeTokens';

const HelpIcon: React.FC = () => (
  <Text style={helpIconStyle.text}>?</Text>
);
const helpIconStyle = StyleSheet.create({
  text: { color: color.textOnDark, fontSize: font.size.xl, fontFamily: font.family.sans, fontWeight: font.weight.bold, width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: color.textOnDark, textAlign: 'center', lineHeight: 22 },
});

const CARD_COLORS = [
  { bg: '#CCDFEF', icon: '📋' },
  { bg: '#CCDFEF', icon: '🔢' },
  { bg: '#CCDFEF', icon: '💲' },
  { bg: '#CCDFEF', icon: '🏷️' },
  { bg: '#CCDFEF', icon: '⚠️' },
];

interface ActionCard { label: string; count: number; }
interface DeptRow { number: string; name: string; actions: string; }

const ACTION_CARDS: ActionCard[] = [
  { label: 'Price audit', count: 19 },
  { label: 'Counts', count: 18 },
  { label: 'New price', count: 51 },
  { label: 'Clearance review', count: 14 },
  { label: 'Failed tag update', count: 8 },
];

const DEPARTMENTS: DeptRow[] = [
  { number: '1', name: 'Grocery', actions: '32 Actions' },
  { number: '2', name: 'Personal Care', actions: '16 Actions' },
  { number: '3', name: 'Beauty', actions: '10 Actions' },
  { number: '4', name: 'School, Office & Art Supplies', actions: '16 Actions' },
  { number: '5', name: 'Cleaning', actions: '20 Tasks' },
];

const TaskCard: React.FC<{ item: ActionCard; colorIndex: number }> = ({ item, colorIndex }) => {
  const colors = CARD_COLORS[colorIndex % CARD_COLORS.length];
  return (
    <View style={tc.card}>
      <View style={tc.iconCircle}><Text style={tc.iconText}>{colors.icon}</Text></View>
      <View style={tc.content}>
        <Text style={tc.label}>{item.label}</Text>
        <Text style={tc.count}>{item.count}</Text>
      </View>
    </View>
  );
};
const tc = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, borderRadius: radius.lg, padding: spacing.lg, flexDirection: 'row', alignItems: 'center', gap: spacing.md, ...shadow.card },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: color.iconCircleBg, justifyContent: 'center', alignItems: 'center' },
  iconText: { fontSize: 18 },
  content: { flex: 1 },
  label: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary },
  count: { fontSize: font.size.h2, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, marginTop: 2 },
});

const ActionCardsGrid: React.FC = () => (
  <View style={g.wrap}>
    <View style={g.row}><View style={g.half}><TaskCard item={ACTION_CARDS[0]} colorIndex={0} /></View><View style={g.half}><TaskCard item={ACTION_CARDS[1]} colorIndex={1} /></View></View>
    <View style={g.row}><View style={g.half}><TaskCard item={ACTION_CARDS[2]} colorIndex={2} /></View><View style={g.half}><TaskCard item={ACTION_CARDS[3]} colorIndex={3} /></View></View>
    <View style={g.row}><View style={g.half}><TaskCard item={ACTION_CARDS[4]} colorIndex={4} /></View><View style={g.half} /></View>
  </View>
);
const g = StyleSheet.create({
  wrap: { paddingHorizontal: spacing.lg, gap: spacing.md },
  row: { flexDirection: 'row', gap: spacing.md },
  half: { flex: 1 },
});

const DepartmentRow: React.FC<{ dept: DeptRow; isLast?: boolean }> = ({ dept, isLast }) => (
  <View>
    <View style={dr.row}>
      <View style={dr.left}>
        <View style={dr.info}><Text style={dr.number}>{dept.number}</Text><Text style={dr.name}>{dept.name}</Text></View>
        <Text style={dr.actions}>{dept.actions}</Text>
      </View>
      <View style={dr.star}><Text style={{ fontSize: 20, color: color.textDisabled }}>☆</Text></View>
    </View>
    {!isLast && <View style={dr.divider} />}
  </View>
);
const dr = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: 14 },
  left: { flex: 1 },
  info: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  number: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, minWidth: 16 },
  name: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary },
  actions: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginTop: spacing.xs, marginLeft: spacing.xxl },
  star: { paddingLeft: spacing.md },
  divider: { height: 1, backgroundColor: color.divider, marginHorizontal: spacing.lg },
});

const AllLocationsPanel: React.FC = () => (
  <View style={lp.container}>
    <View style={lp.subheader}>
      <View style={lp.subheaderTop}>
        <Pressable><Text style={{ color: color.navQuickBar, fontSize: font.size.xl }}>‹</Text></Pressable>
        <Text style={lp.subTitle}>All Locations</Text>
      </View>
      <View style={lp.itemRow}>
        <View style={lp.itemImage}><Text style={{ fontSize: 28 }}>🍖</Text></View>
        <Text style={lp.itemName}>STUBB SPICY BBQ 18Z</Text>
      </View>
    </View>
    <View style={lp.section}>
      <View style={lp.sectionHeader}><Text style={lp.sectionTitle}>Available inventory</Text><Text style={lp.link}>Check nearby stores</Text></View>
      <View style={lp.inventoryRow}>
        <View style={lp.invCol}><Text style={lp.invLabel}>On hand</Text><Text style={lp.invValue}>48</Text></View>
        <Text style={lp.invOp}>=</Text>
        <View style={lp.invCol}><Text style={lp.invLabel}>Sales floor</Text><Text style={lp.invValue}>48</Text></View>
        <Text style={lp.invOp}>+</Text>
        <View style={lp.invCol}><Text style={lp.invLabel}>Backroom</Text><Text style={lp.invValue}>0</Text></View>
      </View>
      <Button label="Edit on hand" variant="filled" fullWidth />
    </View>
    <View style={lp.divider} />
    <View style={lp.section}>
      <View style={lp.sectionHeader}><Text style={lp.sectionTitle}>Modular locations</Text><Text style={lp.shelfCapLabel}>Shelf Cap Qty</Text></View>
      <View style={lp.locationRow}><Text style={lp.locationCode}>A35-4</Text><Button label="Edit shelf cap" variant="outline" /></View>
      <View style={lp.positionRow}>
        <Text style={lp.posLabel}>Position:</Text><Text style={lp.posValue}>0001</Text><Text style={lp.posQty}>9 ea</Text>
      </View>
    </View>
    <View style={lp.divider} />
    <View style={lp.section}><Text style={lp.sectionTitle}>Flex and feature locations</Text><View style={[lp.divider, { marginVertical: spacing.sm }]} /><Text style={lp.emptyText}>No flex and feature locations to display</Text></View>
    <View style={lp.divider} />
    <View style={lp.section}>
      <View style={lp.sectionHeader}><Text style={lp.sectionTitle}>Backroom locations</Text><Text style={lp.shelfCapLabel}>Quantity</Text></View>
      <View style={[lp.divider, { marginTop: spacing.sm }]} /><Text style={lp.emptyText}>No backroom locations to display</Text>
    </View>
  </View>
);
const lp = StyleSheet.create({
  container: { backgroundColor: color.bgSurface, borderRadius: radius.lg, marginHorizontal: spacing.lg, marginTop: spacing.lg, overflow: 'hidden', ...shadow.cardLifted },
  subheader: { padding: spacing.lg, borderBottomWidth: 1, borderBottomColor: color.divider },
  subheaderTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  subTitle: { fontSize: font.size.xl, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.md },
  itemImage: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: color.bgSubtle, justifyContent: 'center', alignItems: 'center' },
  itemName: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary, flex: 1 },
  section: { padding: spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  link: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textLink, textDecorationLine: 'underline' },
  shelfCapLabel: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textSecondary },
  inventoryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, marginTop: spacing.lg, marginBottom: spacing.lg },
  invCol: { alignItems: 'center' },
  invLabel: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  invValue: { fontSize: font.size.h2, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading, marginTop: spacing.xs },
  invOp: { fontSize: font.size.xxl, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginHorizontal: spacing.xs },
  locationRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.md },
  locationCode: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  positionRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md, paddingLeft: spacing.sm },
  posLabel: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary },
  posValue: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  posQty: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, marginLeft: 'auto' },
  divider: { height: 1, backgroundColor: color.divider },
  emptyText: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, paddingVertical: spacing.sm },
});

export const PriceChangesScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={s.root}>
    <NavHeader title="Price Changes" onBack={onBack} variant="back" rightIcons={[{ icon: <HelpIcon />, label: 'Help' }]} />
    <ScrollView style={s.scroll} contentContainerStyle={s.content}>
      <SectionHeader title="Price Change Actions" />
      <ActionCardsGrid />
      <SectionHeader title="Select a department" />
      <View style={s.deptList}>
        {DEPARTMENTS.map((dept, i) => <DepartmentRow key={dept.number} dept={dept} isLast={i === DEPARTMENTS.length - 1} />)}
      </View>
      <AllLocationsPanel />
      <View style={{ height: 100 }} />
    </ScrollView>
    <BottomFab />
  </View>
);

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bgPage },
  scroll: { flex: 1 },
  content: { paddingBottom: 40 },
  deptList: { backgroundColor: color.bgSurface, marginHorizontal: spacing.lg, borderRadius: radius.lg, overflow: 'hidden', ...shadow.card },
});
