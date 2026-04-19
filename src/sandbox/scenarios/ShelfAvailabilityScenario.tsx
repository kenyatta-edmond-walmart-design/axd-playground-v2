/**
 * Shelf Availability Scenario
 * Migrated from mw-home/src/screens/ShelfAvailability.tsx
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppHeader } from '../../components';
import { color, font, spacing, radius } from '../bridgeTokens';

interface DeptRow { name: string; outs: number; }

const DEPARTMENTS: DeptRow[] = [
  { name: 'D1 Candy', outs: 82 },
  { name: 'D3 Stationery', outs: 202 },
  { name: 'D4 Household Paper', outs: 3 },
  { name: 'D5 Media And Gaming', outs: 62 },
  { name: 'D6 Cameras And Supplies', outs: 21 },
  { name: 'D7 Toys', outs: 474 },
  { name: 'D8 Pets And Supplies', outs: 105 },
  { name: 'D9 Sporting Goods', outs: 391 },
];

const TOTAL_OUTS = 3371;

const DateBar: React.FC = () => (
  <View style={db.bar}><Text style={db.text}>Aug 30 - Sep 4, 2025</Text></View>
);
const db = StyleSheet.create({
  bar: { backgroundColor: color.bgMuted, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: color.divider },
  text: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
});

const ColumnHeaders: React.FC = () => (
  <View style={ch.row}>
    <Text style={ch.left}>In progress</Text>
    <Text style={ch.right}>Outs scanned</Text>
  </View>
);
const ch = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.divider },
  left: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
  right: { fontSize: font.size.md, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textHeading },
});

const DepartmentRow: React.FC<{ dept: DeptRow }> = ({ dept }) => (
  <View style={dr.row}>
    <Text style={dr.name}>{dept.name}</Text>
    <Text style={dr.outs}>{dept.outs}</Text>
  </View>
);
const dr = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: color.divider },
  name: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textHeading },
  outs: { fontSize: font.size.xl, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.success },
});

const BottomBar: React.FC = () => (
  <View style={bb.bar}>
    <Text style={bb.totalText}><Text style={bb.totalBold}>{TOTAL_OUTS.toLocaleString()}</Text> Total outs</Text>
    <TouchableOpacity style={bb.scanBtn} activeOpacity={0.7}>
      <Text style={bb.scanBtnText}>Continue scanning</Text>
    </TouchableOpacity>
  </View>
);
const bb = StyleSheet.create({
  bar: { backgroundColor: color.bgSurface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md, paddingBottom: 28, borderTopWidth: 1, borderTopColor: color.divider },
  totalText: { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textHeading },
  totalBold: { fontWeight: font.weight.bold },
  scanBtn: { backgroundColor: color.brandInteractive, borderRadius: radius.pill, paddingHorizontal: spacing.xxl, paddingVertical: spacing.md },
  scanBtnText: { color: color.textOnDark, fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold },
});

export const ShelfAvailabilityScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={s.root}>
    <AppHeader headerTitle="Shelf Availability" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }} />
    <DateBar />
    <ColumnHeaders />
    <ScrollView style={s.scroll}>
      {DEPARTMENTS.map((dept, i) => <DepartmentRow key={i} dept={dept} />)}
      <View style={{ height: 20 }} />
    </ScrollView>
    <BottomBar />
  </View>
);

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bgSurface },
  scroll: { flex: 1 },
});
