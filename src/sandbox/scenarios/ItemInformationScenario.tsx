/**
 * Item Information Scenario
 * ─────────────────────────────────────────────────────────────────────
 * Migrated from mw-home/src/screens/ItemInformation.tsx
 * Rewired: ../components → ../../components (3205 canonical)
 *          ../tokens     → ../bridgeTokens
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { AppHeader, Tag, BottomFab, SearchSvg, PrintIcon } from '../../components';
import { Divider } from '../../components/Divider';
import { Button } from '../../components/Button';
import { color, font, spacing, radius, shadow } from '../bridgeTokens';

// ─── Item Details Section ────────────────────────────────────────────────────
const ItemDetails: React.FC = () => (
  <View style={id.container}>
    <View style={id.tagRow}>
      <Tag color="brand">Grocery</Tag>
      <Tag color="brand">Dept 92</Tag>
    </View>
    <View style={id.mainRow}>
      <View style={id.imageSection}>
        <View style={id.productImage}><Text style={{ fontSize: 40 }}>📦</Text></View>
        <View style={id.barcode}><Text style={id.barcodeText}>|||||||||||||||</Text></View>
      </View>
      <View style={id.attrSection}>
        <Text style={id.itemName}>Great Value Whole Vitamin D Milk, Gallon</Text>
        <Text style={id.price}>$3.36</Text>
        <Pressable><Text style={id.link}>View price history</Text></Pressable>
        <View style={id.attrGrid}>
          <View style={id.attrRow}><Text style={id.attrKey}>UPC</Text><Text style={id.attrVal}>0078742370804</Text></View>
          <View style={id.attrRow}><Text style={id.attrKey}>Item #</Text><Text style={id.attrVal}>5656244</Text></View>
          <View style={id.attrRow}><Text style={id.attrKey}>GTIN</Text><Text style={id.attrVal}>10078742370801</Text></View>
          <View style={id.attrRow}><Text style={id.attrKey}>Dept</Text><Text style={id.attrVal}>92</Text></View>
        </View>
      </View>
    </View>
    <View style={id.bottomAttrs}>
      <View style={id.bottomAttrItem}><Text style={id.bottomAttrKey}>Size</Text><Text style={id.bottomAttrVal}>1 Gallon</Text></View>
      <Divider direction="vertical" />
      <View style={id.bottomAttrItem}><Text style={id.bottomAttrKey}>Color</Text><Text style={id.bottomAttrVal}>N/A</Text></View>
      <Divider direction="vertical" />
      <View style={id.bottomAttrItem}><Text style={id.bottomAttrKey}>Case pack</Text><Text style={id.bottomAttrVal}>4</Text></View>
    </View>
  </View>
);
const id = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.lg },
  tagRow: { flexDirection: 'row', gap: spacing.sm },
  mainRow: { flexDirection: 'row', gap: spacing.lg },
  imageSection: { alignItems: 'center', gap: spacing.sm },
  productImage: { width: 100, height: 100, backgroundColor: color.bgMuted, borderRadius: radius.md, justifyContent: 'center', alignItems: 'center' },
  barcode: { paddingHorizontal: 4, paddingVertical: 2, backgroundColor: color.bgSurface, borderWidth: 1, borderColor: color.divider, borderRadius: radius.sm },
  barcodeText: { fontSize: 10, letterSpacing: -1, color: color.textPrimary },
  attrSection: { flex: 1, gap: spacing.sm },
  itemName: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg, color: color.textPrimary, lineHeight: 24 },
  price: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg, color: color.textPrimary },
  link: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textLinkDark, textDecorationLine: 'underline' },
  attrGrid: { gap: 4, marginTop: 4 },
  attrRow: { flexDirection: 'row', gap: spacing.sm },
  attrKey: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textSecondary, width: 50 },
  attrVal: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary },
  bottomAttrs: { flexDirection: 'row', alignItems: 'center', backgroundColor: color.bgSurface, borderTopWidth: 1, borderTopColor: color.divider, paddingTop: spacing.md },
  bottomAttrItem: { flex: 1, alignItems: 'center', gap: 4 },
  bottomAttrKey: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textSecondary, textAlign: 'center' },
  bottomAttrVal: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary, textAlign: 'center' },
});

// ─── Inventory Section ───────────────────────────────────────────────────────
const InventorySection: React.FC = () => (
  <View style={inv.container}>
    <View style={inv.header}>
      <View style={inv.headerLeft}><Text style={{ fontSize: 18 }}>📦</Text><Text style={inv.headerTitle}>Inventory</Text></View>
      <Pressable><Text style={inv.headerLink}>Details</Text></Pressable>
    </View>
    <View style={inv.metricsRow}>
      <View style={inv.metric}><Text style={inv.metricLabel}>On hand</Text><Text style={inv.metricValue}>48</Text></View>
      <Divider direction="vertical" />
      <View style={inv.metric}><Text style={inv.metricLabel}>On order</Text><Text style={inv.metricValue}>24</Text></View>
      <Divider direction="vertical" />
      <View style={inv.metric}><Text style={inv.metricLabel}>In transit</Text><Text style={inv.metricValue}>12</Text></View>
    </View>
    <View style={inv.btnRow}>
      <Button label="On hand adjust" variant="outline" buttonColor="dark" fullWidth />
      <Button label="Sales floor count" variant="outline" buttonColor="dark" fullWidth />
    </View>
    <Divider marginHorizontal={spacing.lg} />
    <View style={inv.locSection}>
      <View style={inv.locRow}><View><Text style={inv.locLabel}>Position: 2</Text><Text style={inv.locValue}>A35-36 0001-0003</Text></View></View>
      <View style={inv.locRow}>
        <View style={{ flex: 1 }}><Text style={inv.locLabel}>Shelf cap: 001</Text><Text style={inv.locLabel}>Position: 2</Text></View>
        <Pressable><Text style={inv.locLink}>View shelf label</Text></Pressable>
      </View>
    </View>
    <Divider marginHorizontal={spacing.lg} />
    <View style={{ padding: spacing.lg }}><Button label="View all locations" variant="outline" buttonColor="dark" size="lg" fullWidth /></View>
  </View>
);
const inv = StyleSheet.create({
  container: { backgroundColor: color.bgSurface },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  headerTitle: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg, color: color.textPrimary },
  headerLink: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textLinkDark },
  metricsRow: { flexDirection: 'row', paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, alignItems: 'center' },
  metric: { flex: 1, alignItems: 'center', gap: 4 },
  metricLabel: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textSecondary, textAlign: 'center' },
  metricValue: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.xxl, color: color.textPrimary, textAlign: 'center' },
  btnRow: { flexDirection: 'row', gap: spacing.md, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  locSection: { padding: spacing.lg, gap: spacing.md },
  locRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  locLabel: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textSecondary },
  locValue: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg, color: color.textPrimary },
  locLink: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textLinkDark },
});

// ─── Alert Card ──────────────────────────────────────────────────────────────
const AlertCard: React.FC<{ title: string; subtitle: string; body: string; accentColor: string; icon: string }> = ({ title, subtitle, body, accentColor, icon }) => (
  <View style={[al.card, { borderLeftColor: accentColor, borderLeftWidth: 4 }]}>
    <View style={al.header}><Text style={{ fontSize: 16 }}>{icon}</Text><Text style={al.title}>{title}</Text></View>
    <Text style={al.subtitle}>{subtitle}</Text>
    <Text style={al.body}>{body}</Text>
  </View>
);
const al = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, borderRadius: radius.lg, padding: spacing.lg, gap: 4, marginHorizontal: spacing.lg, marginBottom: spacing.sm, ...shadow.card },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.md, color: color.textLinkDark },
  subtitle: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.md, color: color.textPrimary },
  body: { fontFamily: font.family.sans, fontSize: font.size.sm, color: color.textPrimary },
});

// ─── Accordion ───────────────────────────────────────────────────────────────
const AccordionItem: React.FC<{ title: string; expanded?: boolean; onToggle?: () => void; children?: React.ReactNode }> = ({ title, expanded, onToggle, children }) => (
  <View>
    <Pressable style={acc.row} onPress={onToggle}>
      <View style={acc.left}><Text style={{ fontSize: 16 }}>📊</Text><Text style={acc.title}>{title}</Text></View>
      <Text style={acc.chevron}>{expanded ? '∧' : '∨'}</Text>
    </Pressable>
    {expanded && children && <View style={acc.content}>{children}</View>}
    <Divider />
  </View>
);
const acc = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: 14 },
  left: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  title: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg, color: color.textPrimary },
  chevron: { fontSize: 16, color: color.textSecondary },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, gap: spacing.sm },
});

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={dr.row}>
    <Text style={dr.label}>{label}</Text>
    <Text style={dr.value}>{value}</Text>
  </View>
);
const dr = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  label: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textSecondary },
  value: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary },
});

// ─── Main Scenario ────────────────────────────────────────────────────────────
export const ItemInformationScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
  const [expanded, setExpanded] = useState<string | null>(null);
  const toggle = (key: string) => setExpanded(expanded === key ? null : key);

  return (
    <View style={{ flex: 1, backgroundColor: color.bgPage }}>
      <AppHeader headerTitle="Item Information" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }}
        headerRight={[
          { icon: <SearchSvg color="#FFFFFF" size={20} />, onPress: () => {}, accessibilityLabel: 'Search' },
          { icon: <PrintIcon color="#FFFFFF" size={20} />, onPress: () => {}, accessibilityLabel: 'Print' },
        ]}
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 80 }}>
        <ItemDetails />
        <Divider variant="section" />
        <InventorySection />
        <Divider variant="section" />
        <View style={{ paddingVertical: spacing.lg }}>
          <AlertCard icon="⚠️" title="Price change pending" subtitle="New retail effective 04/15" body="$3.36 → $3.48 effective Tuesday" accentColor={color.warning} />
          <AlertCard icon="📋" title="Recall notice" subtitle="Voluntary recall — Lot #A2847" body="Remove from salesfloor and backroom. See details for disposition." accentColor={color.error} />
        </View>
        <Divider variant="section" />
        <AccordionItem title="Replenishment" expanded={expanded === 'replenishment'} onToggle={() => toggle('replenishment')}>
          <DetailRow label="Last delivered" value="Apr 5, 2026" />
          <DetailRow label="Next delivery (est.)" value="Apr 9, 2026" />
          <DetailRow label="Avg. daily sales" value="6.2 units" />
          <DetailRow label="Days of supply" value="7.7 days" />
        </AccordionItem>
        <AccordionItem title="Sales" expanded={expanded === 'sales'} onToggle={() => toggle('sales')}>
          <DetailRow label="Today" value="4 units / $13.44" />
          <DetailRow label="WTD" value="28 units / $94.08" />
          <DetailRow label="LW" value="45 units / $151.20" />
          <DetailRow label="Comp %" value="+8.2%" />
        </AccordionItem>
        <AccordionItem title="Profit + Margin" expanded={expanded === 'profit'} onToggle={() => toggle('profit')}>
          <DetailRow label="Current margin" value="32.4%" />
          <DetailRow label="Unit cost" value="$2.27" />
          <DetailRow label="Unit profit" value="$1.09" />
        </AccordionItem>
        <AccordionItem title="Item History" expanded={expanded === 'history'} onToggle={() => toggle('history')}>
          <DetailRow label="Last received" value="Apr 5, 2026" />
          <DetailRow label="Last sold" value="Apr 8, 2026" />
          <DetailRow label="Last counted" value="Mar 28, 2026" />
        </AccordionItem>
        <Divider variant="section" />
        <View style={{ alignItems: 'center', paddingVertical: spacing.xxl }}>
          <Text style={{ fontSize: 64 }}>⬜</Text>
          <Text style={{ fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary }}>Scan QR Code to view</Text>
        </View>
        <Divider variant="section" />
      </ScrollView>
      <BottomFab fabColor="white" fabIcon={<Text style={{ fontSize: 22 }}>✨</Text>} />
    </View>
  );
};
