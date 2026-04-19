/**
 * Home Screen Scenario — "For You" (Associate Home)
 * ─────────────────────────────────────────────────────────────────────
 * Migrated from preview-app/src/screens/HomeScreen.tsx
 * Rewired: @shared/components → ../../components (3205 canonical)
 *          @shared/tokens → ../bridgeTokens
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MegaNav } from './MegaNavScenario';
import {
  AppHeader, AssociateAvatar, SectionHeader, ClockingWidget,
  AxBottomNav, BulletListIcon, AxCalendarIcon, YourTeamIcon, ChatIcon,
} from '../../components';
import { color, font, spacing, primitive } from '../bridgeTokens';

// ── AI Insight Banner ────────────────────────────────────────────────
const InsightBanner: React.FC<{ text: string }> = ({ text }) => (
  <View style={ib.wrap}>
    <View style={ib.icon}><Text style={ib.spark}>✦</Text></View>
    <Text style={ib.text}>{text}</Text>
  </View>
);
const ib = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: primitive.blue10, borderRadius: 8, marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: spacing.md, gap: 10 },
  icon: { width: 20, height: 20, borderRadius: 10, backgroundColor: color.brandInteractive, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  spark:{ color: color.textOnDark, fontSize: 10, fontFamily: font.family.sans, fontWeight: font.weight.bold },
  text: { flex: 1, color: color.navQuickBar, fontSize: 13, fontFamily: font.family.sans, lineHeight: 18 },
});

// ── Action Card ─────────────────────────────────────────────────────
const ActionCard: React.FC<{
  goal: string; title: string; isAI?: boolean;
  labels: string[]; due?: string;
}> = ({ goal, title, isAI, labels, due }) => (
  <TouchableOpacity style={ac.card} activeOpacity={0.95}>
    <View style={ac.header}>
      <Text style={ac.goal}>{goal}</Text>
      <View style={ac.headerRight}>
        {due && <Text style={ac.due}>{due}</Text>}
        <Text style={ac.chev}>›</Text>
      </View>
    </View>
    <View style={ac.titleRow}>
      {isAI && <Text style={ac.spark}>✦ </Text>}
      <Text style={[ac.title, isAI && { color: color.brandInteractive }]}>{title}</Text>
    </View>
    {labels.map((l, i) => (
      <View key={i} style={ac.label}>
        <View style={ac.labelDot} /><Text style={ac.labelText}>{l}</Text>
      </View>
    ))}
    <TouchableOpacity style={ac.btn} activeOpacity={0.8}>
      <Text style={ac.btnText}>Get started</Text>
    </TouchableOpacity>
  </TouchableOpacity>
);
const ac = StyleSheet.create({
  card:      { backgroundColor: color.bgSurface, borderWidth: 1, borderColor: color.divider, borderRadius: 12, marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: spacing.lg },
  header:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  goal:      { fontSize: font.size.sm, fontFamily: font.family.sans, color: color.textSecondary },
  headerRight:{ flexDirection: 'row', alignItems: 'center', gap: 4 },
  due:       { fontSize: font.size.sm, fontFamily: font.family.sans, color: color.textSecondary },
  chev:      { fontSize: 20, color: '#ABACAD' },
  titleRow:  { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  spark:     { fontSize: 15, color: color.brandInteractive, fontFamily: font.family.sans, fontWeight: font.weight.bold },
  title:     { fontSize: font.size.lg, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textPrimary, flex: 1 },
  label:     { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: 4 },
  labelDot:  { width: 14, height: 14, borderRadius: 3, borderWidth: 1.5, borderColor: '#ABACAD' },
  labelText: { fontSize: font.size.md, fontFamily: font.family.sans, color: color.textPrimary },
  btn:       { marginTop: 10, borderWidth: 1.5, borderColor: color.textPrimary, borderRadius: 24, paddingVertical: 10, alignItems: 'center' },
  btnText:   { fontSize: 15, fontFamily: font.family.sans, fontWeight: '600', color: color.textPrimary },
});

// ── Bottom Nav Items ────────────────────────────────────────────────
const BOTTOM_NAV_ITEMS = [
  { key: 'foryou', label: 'For you', icon: BulletListIcon },
  { key: 'plan', label: "Today's plan", icon: AxCalendarIcon },
  { key: 'team', label: 'My team', icon: YourTeamIcon },
];

// ═══════════════════════════════════════════════════════════════════════
// HOME SCREEN SCENARIO
// ═══════════════════════════════════════════════════════════════════════

export const HomeScenario: React.FC<{ onNavigate?: (screen: string) => void }> = ({ onNavigate }) => {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: color.bgSurface }}>
      <MegaNav visible={navOpen} onClose={() => setNavOpen(false)} onNavigate={onNavigate} />
      <AppHeader
        headerTitle="For You"
        variant="screen"
        bannerOnClose={() => {}}
        headerLeft={{ onPress: () => setNavOpen(true), accessibilityLabel: 'Navigation Menu' }}
        headerRight={{ icon: <ChatIcon color="#FFFFFF" size={24} />, onPress: () => {}, accessibilityLabel: 'Messages' }}
        AssociateAvatar={<AssociateAvatar associateName="Chris Kim" isClockedIn size="small" />}
      />
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <ClockingWidget clockState="clocked-in" role="Sales Associate" />
        <SectionHeader title="Your actions" count={6} countVariant="inline" rightAction={{ label: "View all" }} />
        <Text style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.md, fontSize: 13, fontFamily: font.family.sans, color: color.textSecondary }}>
          Your personalized actions, ordered by impact.
        </Text>
        <InsightBanner text="Actions assigned for maximum customer value." />
        <ActionCard goal="Stock Grocery"  title="Stock Aisle A3"                   isAI due="Due today" labels={['25h (1,190 cases)', 'Me, Jordan Taylor']} />
        <ActionCard goal="Notes"          title="Fix DSL labels in A24"             isAI due="Due today" labels={['Daily tour']} />
        <ActionCard goal="Notes"          title="Clean underneath produce bins"          due="Due today" labels={['Daily tour', 'Me, Jordan Taylor']} />
        <View style={{ height: spacing.lg }} />
      </ScrollView>
      <AxBottomNav
        items={BOTTOM_NAV_ITEMS}
        activeItem="foryou"
        onTabPress={(key) => {
          if (key === 'plan') onNavigate?.('todays-plan');
          if (key === 'team') onNavigate?.('my-team');
        }}
      />
    </View>
  );
};
