/**
 * Today's Plan Scenario — TL+ / Total Store view
 * ─────────────────────────────────────────────────────────────────────
 * Migrated from preview-app/src/screens/TodaysPlan.tsx
 * Rewired: @shared/components → ../../components
 *          @shared/tokens → ../bridgeTokens
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MegaNav } from './MegaNavScenario';
import {
  AppHeader, AssociateAvatar, SectionHeader, AxBottomNav,
  BulletListIcon, AxCalendarIcon, YourTeamIcon, ChatIcon,
} from '../../components';
import { primitive, font, spacing } from '../bridgeTokens';

// ── Bottom Nav Items ────────────────────────────────────────────────
const BOTTOM_NAV_ITEMS = [
  { key: 'foryou', label: 'For you', icon: BulletListIcon },
  { key: 'plan', label: "Today's plan", icon: AxCalendarIcon },
  { key: 'team', label: 'My team', icon: YourTeamIcon },
];

// ── Tab Bar ─────────────────────────────────────────────────────────
const TabBar: React.FC<{ tabs: string[]; active: number; onPress: (i: number) => void }> = ({ tabs, active, onPress }) => (
  <View style={tb.row}>
    {tabs.map((tab, i) => (
      <TouchableOpacity key={tab} style={[tb.tab, i === active && tb.tabActive]} onPress={() => onPress(i)} activeOpacity={0.7}>
        <Text style={[tb.label, i === active && tb.labelActive]}>{tab}</Text>
      </TouchableOpacity>
    ))}
  </View>
);
const tb = StyleSheet.create({
  row:        { flexDirection: 'row', paddingHorizontal: 16, gap: 8, paddingTop: 8, paddingBottom: 12, backgroundColor: primitive.blue100 },
  tab:        { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.15)' },
  tabActive:  { backgroundColor: '#ffffff' },
  label:      { fontSize: 14, fontWeight: '600', color: 'rgba(255,255,255,0.8)' },
  labelActive:{ color: primitive.blue100 },
});

// ── Metric Card ─────────────────────────────────────────────────────
const MetricCard: React.FC<{ value: string; label: string; color?: string }> = ({ value, label, color: c = primitive.blue100 }) => (
  <View style={mc.card}>
    <Text style={[mc.value, { color: c }]}>{value}</Text>
    <Text style={mc.label} numberOfLines={2}>{label}</Text>
  </View>
);
const mc = StyleSheet.create({
  card:  { flex: 1, backgroundColor: '#ffffff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: primitive.gray20 },
  value: { fontSize: 22, fontWeight: '700', marginBottom: 2 },
  label: { fontSize: 12, color: primitive.gray100, lineHeight: 16 },
});

// ── Progress Goal Item ──────────────────────────────────────────────
const GoalItem: React.FC<{
  title: string; progress: number; detail: string;
  illustrationColor?: string; isAI?: boolean;
}> = ({ title, progress, detail, illustrationColor = primitive.cyan50, isAI }) => (
  <TouchableOpacity style={gi.row} activeOpacity={0.7}>
    <View style={[gi.circle, { backgroundColor: `${illustrationColor}22` }]}>
      <View style={[gi.innerCircle, { backgroundColor: illustrationColor }]} />
    </View>
    <View style={gi.content}>
      <View style={gi.titleRow}>
        {isAI && <Text style={gi.spark}>✦ </Text>}
        <Text style={[gi.title, isAI && { color: primitive.blue100 }]} numberOfLines={1}>{title}</Text>
      </View>
      <Text style={gi.detail}>{detail}</Text>
      <View style={gi.barBg}>
        <View style={[gi.barFill, { width: `${Math.min(progress, 100)}%` }]} />
      </View>
      <Text style={gi.percent}>{progress}% complete</Text>
    </View>
    <Text style={gi.chev}>›</Text>
  </TouchableOpacity>
);
const gi = StyleSheet.create({
  row:        { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  circle:     { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  innerCircle:{ width: 28, height: 28, borderRadius: 14 },
  content:    { flex: 1 },
  titleRow:   { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  spark:      { fontSize: 14, color: primitive.blue100, fontWeight: '700' },
  title:      { fontSize: 16, fontWeight: '700', color: primitive.gray160 },
  detail:     { fontSize: 13, color: primitive.gray100, marginBottom: 6 },
  barBg:      { height: 6, backgroundColor: primitive.gray20, borderRadius: 3 },
  barFill:    { height: 6, backgroundColor: primitive.blue100, borderRadius: 3 },
  percent:    { fontSize: 12, color: primitive.gray100, marginTop: 4 },
  chev:       { fontSize: 22, color: primitive.gray40 },
});

// ── Freight Action Item ─────────────────────────────────────────────
const FreightItem: React.FC<{ icon: string; title: string; subtitle?: string; isAI?: boolean }> = ({ icon, title, subtitle, isAI }) => (
  <TouchableOpacity style={fi.row} activeOpacity={0.7}>
    <View style={fi.iconWrap}>
      <Text style={fi.icon}>{icon}</Text>
    </View>
    <View style={fi.content}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {isAI && <Text style={{ fontSize: 13, color: primitive.blue100, fontWeight: '700', marginRight: 4 }}>✦</Text>}
        <Text style={[fi.title, isAI && { color: primitive.blue100 }]} numberOfLines={1}>{title}</Text>
      </View>
      {subtitle && <Text style={fi.subtitle}>{subtitle}</Text>}
    </View>
    <Text style={fi.chev}>›</Text>
  </TouchableOpacity>
);
const fi = StyleSheet.create({
  row:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, gap: 12, borderBottomWidth: 1, borderBottomColor: primitive.gray10 },
  iconWrap: { width: 36, height: 36, borderRadius: 18, backgroundColor: primitive.blue10, alignItems: 'center', justifyContent: 'center' },
  icon:     { fontSize: 16 },
  content:  { flex: 1 },
  title:    { fontSize: 15, fontWeight: '600', color: '#2e2f32' },
  subtitle: { fontSize: 13, color: primitive.gray100, marginTop: 2 },
  chev:     { fontSize: 20, color: '#c7c8cb' },
});

// ── Shift Item ──────────────────────────────────────────────────────
const ShiftItem: React.FC<{ name: string; role: string; time: string }> = ({ name, role, time }) => (
  <View style={si.row}>
    <View style={si.avatar}>
      <Text style={si.initials}>{name.split(' ').map(n => n[0]).join('')}</Text>
    </View>
    <View style={si.content}>
      <Text style={si.name}>{name}</Text>
      <Text style={si.role}>{role}</Text>
    </View>
    <Text style={si.time}>{time}</Text>
  </View>
);
const si = StyleSheet.create({
  row:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, gap: 12, borderBottomWidth: 1, borderBottomColor: primitive.gray10 },
  avatar:   { width: 36, height: 36, borderRadius: 18, backgroundColor: primitive.blue10, alignItems: 'center', justifyContent: 'center' },
  initials: { fontSize: 13, fontWeight: '700', color: primitive.blue100 },
  content:  { flex: 1 },
  name:     { fontSize: 15, fontWeight: '600', color: '#2e2f32' },
  role:     { fontSize: 13, color: primitive.gray100 },
  time:     { fontSize: 13, color: primitive.gray100 },
});

// ── Additional Work Item ────────────────────────────────────────────
const WorkItem: React.FC<{ title: string; count?: number }> = ({ title, count }) => (
  <TouchableOpacity style={wi.row} activeOpacity={0.7}>
    <View style={wi.dot} />
    <Text style={wi.title}>{title}</Text>
    {count !== undefined && <View style={wi.badge}><Text style={wi.badgeText}>{count}</Text></View>}
    <Text style={wi.chev}>›</Text>
  </TouchableOpacity>
);
const wi = StyleSheet.create({
  row:       { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 10, borderBottomWidth: 1, borderBottomColor: primitive.gray10 },
  dot:       { width: 8, height: 8, borderRadius: 4, backgroundColor: primitive.blue100 },
  title:     { flex: 1, fontSize: 15, fontWeight: '600', color: '#2e2f32' },
  badge:     { backgroundColor: primitive.blue10, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontSize: 12, fontWeight: '700', color: primitive.blue100 },
  chev:      { fontSize: 20, color: '#c7c8cb' },
});

const s = StyleSheet.create({
  sectionSubtitle: { fontSize: font.size.md, color: primitive.gray70, paddingHorizontal: spacing.lg, paddingBottom: spacing.sm, fontFamily: font.family.sans },
  metricsRow:      { flexDirection: 'row', paddingHorizontal: spacing.lg, gap: spacing.sm, marginBottom: spacing.sm },
  linkRow:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: 12 },
  linkText:        { fontSize: font.size.md, color: primitive.blue100, fontFamily: font.family.sans, fontWeight: font.weight.bold },
  linkChev:        { fontSize: 20, color: primitive.gray40 },
  divider:         { height: 8, backgroundColor: primitive.gray10 },
  thinDivider:     { height: 1, backgroundColor: primitive.gray10, marginHorizontal: spacing.lg },
});

// ═══════════════════════════════════════════════════════════════════════
// TODAY'S PLAN SCENARIO
// ═══════════════════════════════════════════════════════════════════════

export const TodaysPlanScenario: React.FC<{ onNavigate?: (screen: string) => void }> = ({ onNavigate }) => {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <MegaNav visible={navOpen} onClose={() => setNavOpen(false)} onNavigate={onNavigate} />
      <AppHeader
        headerTitle="Today's Plan"
        variant="screen"
        bannerOnClose={() => {}}
        headerLeft={{ onPress: () => setNavOpen(true), accessibilityLabel: 'Navigation Menu' }}
        headerRight={{ icon: <ChatIcon color="#FFFFFF" size={24} />, onPress: () => {}, accessibilityLabel: 'Messages' }}
        AssociateAvatar={<AssociateAvatar associateName="Chris Kim" isClockedIn size="small" />}
      />

      <TabBar tabs={['Taskforce']} active={0} onPress={() => {}} />

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <SectionHeader title="Today's summary" />
        <Text style={s.sectionSubtitle}>Customer metrics</Text>
        <View style={s.metricsRow}>
          <MetricCard value="52.91" label="CFF score" />
          <MetricCard value="97.51" label="First time fill rate" />
          <MetricCard value="17" label="Item not found" />
        </View>

        <TouchableOpacity style={s.linkRow}>
          <Text style={s.linkText}>View all metrics and alerts</Text>
          <Text style={s.linkChev}>›</Text>
        </TouchableOpacity>

        <View style={s.divider} />
        <SectionHeader title="Today's freight" />
        <FreightItem icon="📦" title="2 trucks with arrive at 7:15am & 2pm" isAI />
        <FreightItem icon="📋" title="Sort and organize backroom by categories" />
        <FreightItem icon="🔔" title="Review today's delivery & assign" />

        <View style={s.divider} />
        <SectionHeader title="Track progress" />
        <Text style={s.sectionSubtitle}>Goal progress across your store</Text>

        <GoalItem title="Stock goods" progress={60} detail="17h (890 cases)" illustrationColor="#4DBCF5" isAI />
        <View style={s.thinDivider} />
        <GoalItem title="Refrigeration store chores" progress={40} detail="8 tasks remaining" illustrationColor="#79CDF6" />
        <View style={s.thinDivider} />
        <GoalItem title="Vizpick" progress={85} detail="3 departments left" illustrationColor="#FFC220" />
        <View style={s.thinDivider} />
        <GoalItem title="Fixed hours aisle clean, relo..." progress={30} detail="12 aisles" illustrationColor="#90D6F9" isAI />
        <View style={s.thinDivider} />
        <GoalItem title="Check quantities" progress={70} detail="5 sections" illustrationColor="#4DBCF5" />

        <View style={s.divider} />
        <SectionHeader title="Shift trends" />
        <ShiftItem name="Jordan Taylor" role="Stocking Associate" time="7:00am – 3:30pm" />
        <ShiftItem name="Priya Patel" role="Stocking Associate" time="7:00am – 3:30pm" />
        <ShiftItem name="Marcus Johnson" role="Sales Associate" time="8:00am – 5:00pm" />
        <ShiftItem name="Sarah Rodriguez" role="Bakery/production" time="4:00am – 1:00pm" />
        <ShiftItem name="Devon Mitchell" role="Stocking Associate" time="7:00am – 3:30pm" />

        <TouchableOpacity style={s.linkRow}>
          <Text style={s.linkText}>View entire team's schedule</Text>
          <Text style={s.linkChev}>›</Text>
        </TouchableOpacity>

        <View style={s.divider} />
        <SectionHeader title="Additional work" count={11} countVariant="inline" />
        <WorkItem title="Daily store notes" count={3} />
        <WorkItem title="Claims" />
        <WorkItem title="Return truck load" />
        <WorkItem title="Self-checkout" />
        <WorkItem title="Test scan" />
        <WorkItem title="Market manager notes" count={2} />

        <View style={{ height: 24 }} />
      </ScrollView>

      <AxBottomNav
        items={BOTTOM_NAV_ITEMS}
        activeItem="plan"
        onTabPress={(key) => {
          if (key === 'foryou') onNavigate?.('home');
          if (key === 'team') onNavigate?.('my-team');
        }}
      />
    </View>
  );
};
