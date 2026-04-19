/**
 * Aisle Location Scenario
 * Migrated from mw-home/src/screens/AisleLocation.tsx
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppHeader, BottomFab, SearchSvg } from '../../components';
import { color, font, spacing, radius } from '../bridgeTokens';

interface AisleItem { title: string; subtitle?: string; count: number; }
interface Zone { name: string; aisleCount: string; items: AisleItem[]; }

const ZONES: Zone[] = [
  {
    name: 'Fresh',
    aisleCount: '28 aisles',
    items: [
      { title: 'Bakery', subtitle: 'Zone AB', count: 6 },
      { title: 'Chilled', subtitle: 'Zone AC', count: 7 },
      { title: 'Deli', subtitle: 'Zone AD', count: 3 },
      { title: 'Produce', subtitle: 'Zone AP', count: 12 },
    ],
  },
  {
    name: 'Standard',
    aisleCount: '420 aisles',
    items: [
      { title: 'Zone A', count: 39 },
      { title: 'Zone B', count: 32 },
      { title: 'Zone C', count: 35 },
      { title: 'Zone D', count: 27 },
      { title: 'Zone E', count: 30 },
      { title: 'Zone F', count: 38 },
      { title: 'Zone G', count: 32 },
      { title: 'Zone H', count: 50 },
      { title: 'Zone I', count: 33 },
      { title: 'Zone J', count: 36 },
      { title: 'Zone K', count: 26 },
      { title: 'Zone L', count: 23 },
      { title: 'Zone M', count: 1 },
      { title: 'Zone S', count: 3 },
      { title: 'Zone T', count: 1 },
      { title: 'Fuel station', subtitle: 'Zone FT', count: 1 },
      { title: 'Zone U', count: 8 },
      { title: 'Liquor box', count: 5 },
      { title: 'Auto center & tires', subtitle: 'Zone V', count: 34 },
      { title: 'Seasonal & Garden center', subtitle: 'Zone W', count: 53 },
      { title: 'Front end & checkout', subtitle: 'Zone X', count: 43 },
    ],
  },
  {
    name: 'Action Alley',
    aisleCount: '7 alleys',
    items: [
      { title: 'Back alley', subtitle: 'Zone BK', count: 1 },
      { title: 'Front alley', count: 1 },
      { title: 'GM alley', subtitle: 'Zone GM', count: 3 },
      { title: 'Grocery alley', subtitle: 'Zone GR', count: 1 },
      { title: 'Middle alley', subtitle: 'Zone MD', count: 1 },
    ],
  },
  {
    name: 'Other',
    aisleCount: '12 zones',
    items: [
      { title: 'Backroom impulse', subtitle: 'Zone BI', count: 1 },
      { title: 'Backroom picking', subtitle: 'Zone BP', count: 1 },
      { title: 'Impulse picking', subtitle: 'Zone IM', count: 1 },
      { title: 'Extra zone', subtitle: 'Zone XA', count: 0 },
      { title: 'Extra zone', subtitle: 'Zone XB', count: 0 },
      { title: 'Extra zone', subtitle: 'Zone XC', count: 0 },
      { title: 'Extra zone', subtitle: 'Zone XD', count: 0 },
      { title: 'Extra zone', subtitle: 'Zone XE', count: 0 },
      { title: 'Outside lot', subtitle: 'Zone YL', count: 0 },
      { title: 'Outside patio', subtitle: 'Zone YP', count: 0 },
      { title: 'Outside sidewalk', subtitle: 'Zone YS', count: 0 },
      { title: 'Garden exterior', subtitle: 'Zone YY', count: 0 },
    ],
  },
];

const TOTAL_ZONES = 60;

const StatusCard: React.FC = () => (
  <View style={sc.card}>
    <View style={sc.headerRow}>
      <Text style={sc.headerText}>All Zones</Text>
      <TouchableOpacity style={sc.filterBtn} activeOpacity={0.7}>
        <Text style={sc.filterText}>Filter</Text>
        <Text style={{ fontSize: 12 }}>▼</Text>
      </TouchableOpacity>
    </View>
    <View style={sc.statsRow}>
      <View style={sc.statItem}>
        <Text style={{ fontSize: 16, marginRight: 6 }}>📍</Text>
        <Text style={sc.statText}>{TOTAL_ZONES} Zones</Text>
      </View>
    </View>
  </View>
);
const sc = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, padding: spacing.lg, gap: spacing.sm },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: spacing.sm },
  headerText: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.xxl, color: color.textPrimary },
  filterBtn: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  filterText: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statItem: { flexDirection: 'row', alignItems: 'center' },
  statText: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary },
});

const ZoneSection: React.FC<{ zone: Zone }> = ({ zone }) => (
  <View>
    <View style={za.header}>
      <Text style={za.zoneName}>{zone.name}</Text>
      <Text style={za.aisleCount}>{zone.aisleCount}</Text>
    </View>
    <View style={za.itemList}>
      {zone.items.map((item, i) => (
        <View key={i}>
          <TouchableOpacity style={za.listItem} activeOpacity={0.7}>
            <View style={za.itemLeft}>
              <Text style={za.itemTitle}>{item.title}</Text>
              {item.subtitle && <Text style={za.itemSubtitle}>{item.subtitle}</Text>}
            </View>
            <View style={za.itemRight}>
              <Text style={za.itemCount}>{item.count}</Text>
              <Text style={za.itemChevron}>›</Text>
            </View>
          </TouchableOpacity>
          {i < zone.items.length - 1 && <View style={za.divider} />}
        </View>
      ))}
    </View>
    <View style={za.sectionDivider} />
  </View>
);
const za = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.lg, backgroundColor: color.bgSurface },
  zoneName: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.xl, color: color.textPrimary },
  aisleCount: { fontFamily: font.family.sans, fontSize: font.size.xl, color: color.textSecondary },
  itemList: { backgroundColor: color.bgSurface, paddingHorizontal: spacing.lg },
  listItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 },
  itemLeft: { flex: 1, gap: 2 },
  itemTitle: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.xl, color: color.textPrimary },
  itemSubtitle: { fontFamily: font.family.sans, fontSize: font.size.lg, color: color.textPrimary },
  itemRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  itemCount: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary, textAlign: 'right' },
  itemChevron: { fontSize: 20, color: color.textSecondary },
  divider: { height: 1, backgroundColor: color.divider },
  sectionDivider: { height: 1, backgroundColor: color.divider },
});

export const AisleLocationScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={{ flex: 1, backgroundColor: color.bgPage }}>
    <AppHeader headerTitle="Aisle Location" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }}
      headerRight={[{ icon: <SearchSvg color="#FFFFFF" size={20} />, onPress: () => {}, accessibilityLabel: 'Search' }]}
    />
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 80 }}>
      <StatusCard />
      <View style={{ height: 1, backgroundColor: color.divider }} />
      {ZONES.map((zone) => (
        <ZoneSection key={zone.name} zone={zone} />
      ))}
    </ScrollView>
    <BottomFab fabColor="white" fabIcon={<Text style={{ fontSize: 22 }}>✨</Text>} />
  </View>
);
