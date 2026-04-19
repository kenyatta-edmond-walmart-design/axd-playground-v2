/**
 * Modulars Scenario
 * Migrated from mw-home/src/screens/ModularsLanding.tsx
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppHeader, SectionHeader } from '../../components';
import { color, font, spacing, radius, shadow, primitive } from '../bridgeTokens';

const AttentionTile: React.FC<{ count: number | string; label: string; color: string }> = ({ count, label, color: tileColor }) => (
  <View style={[at.card, { borderTopColor: tileColor, borderTopWidth: 3 }]}>
    <Text style={at.count}>{count}</Text>
    <Text style={at.label}>{label}</Text>
  </View>
);
const at = StyleSheet.create({
  card: { flex: 1, backgroundColor: color.bgSurface, borderRadius: radius.lg, paddingVertical: spacing.lg, paddingHorizontal: spacing.sm, alignItems: 'center', ...shadow.card },
  count: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.h2, color: color.textPrimary, textAlign: 'center' },
  label: { fontFamily: font.family.sans, fontSize: font.size.sm, color: color.textSecondary, textAlign: 'center', marginTop: spacing.xs },
});

const StatusRow: React.FC<{ label: string; value: string | number; active?: boolean }> = ({ label, value, active }) => (
  <View style={sr.row}>
    <View style={sr.left}>
      <View style={[sr.dot, active && { backgroundColor: color.brandInteractive }]} />
      <Text style={[sr.label, active && { fontWeight: font.weight.bold, color: color.textPrimary }]}>{label}</Text>
    </View>
    <View style={sr.badge}>
      <Text style={sr.badgeText}>{value}</Text>
    </View>
  </View>
);
const sr = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.md, paddingHorizontal: spacing.lg, borderBottomColor: color.divider, borderBottomWidth: 1 },
  left: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.divider },
  label: { fontFamily: font.family.sans, fontSize: font.size.lg, color: color.textSecondary },
  badge: { backgroundColor: color.bgPage, borderRadius: radius.lg, paddingHorizontal: 10, paddingVertical: 2 },
  badgeText: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.md, color: color.textPrimary },
});

const ActionCard: React.FC<{ title: string; body: string; iconBg: string; icon: string }> = ({ title, body, iconBg, icon }) => (
  <View style={ac.card}>
    <View style={[ac.iconBox, { backgroundColor: iconBg }]}>
      <Text style={ac.icon}>{icon}</Text>
    </View>
    <View style={ac.content}>
      <Text style={ac.title}>{title}</Text>
      <Text style={ac.body}>{body}</Text>
    </View>
    <Text style={ac.chevron}>›</Text>
  </View>
);
const ac = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: color.bgSurface, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.lg, ...shadow.card },
  iconBox: { width: 48, height: 48, borderRadius: radius.lg, justifyContent: 'center', alignItems: 'center' },
  icon: { fontSize: 22 },
  content: { flex: 1, gap: spacing.xs },
  title: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg, color: color.textPrimary },
  body: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textSecondary },
  chevron: { fontSize: 22, color: color.textSecondary },
});

const VideoCard: React.FC<{ title: string; duration: string; bgColor: string }> = ({ title, duration, bgColor }) => (
  <View style={vc.card}>
    <View style={[vc.thumb, { backgroundColor: bgColor }]}>
      <View style={vc.playBtn}>
        <Text style={{ color: color.textOnDark, fontSize: 14 }}>▶</Text>
      </View>
      <Text style={vc.duration}>{duration}</Text>
    </View>
    <Text style={vc.title} numberOfLines={2}>{title}</Text>
  </View>
);
const vc = StyleSheet.create({
  card: { width: 200, marginRight: spacing.md },
  thumb: { height: 112, borderRadius: radius.lg, justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' },
  playBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  duration: { position: 'absolute', bottom: spacing.sm, right: spacing.sm, color: color.textOnDark, fontSize: font.size.sm, fontWeight: font.weight.bold, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: radius.sm, overflow: 'hidden' },
  title: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary, marginTop: spacing.sm },
});

const BottomBar: React.FC = () => (
  <View style={bb.container}>
    <View style={bb.fabRow}>
      <View style={bb.fab}><Text style={{ fontSize: 22 }}>✨</Text></View>
    </View>
    <View style={bb.barBg}>
      <TouchableOpacity style={bb.scanBtn} activeOpacity={0.8}>
        <Text style={bb.scanIcon}>⊞</Text>
        <Text style={bb.scanText}>Scan location label</Text>
      </TouchableOpacity>
    </View>
  </View>
);
const bb = StyleSheet.create({
  container: { position: 'absolute', bottom: 0, left: 0, right: 0, alignItems: 'flex-end' },
  fabRow: { paddingRight: spacing.lg, paddingBottom: spacing.md },
  fab: { width: 56, height: 56, borderRadius: 28, backgroundColor: color.bgSurface, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.15, shadowRadius: 5, elevation: 5 },
  barBg: { width: '100%', backgroundColor: color.bgSurface, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, shadowColor: '#000', shadowOffset: { width: 0, height: -1 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 5 },
  scanBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: spacing.sm, backgroundColor: color.brandDark, borderRadius: radius.pill, height: 48 },
  scanIcon: { color: color.textOnDark, fontSize: font.size.xl },
  scanText: { color: color.textOnDark, fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg },
});

export const ModularsScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={{ flex: 1, backgroundColor: color.bgPage }}>
    <AppHeader headerTitle="Modulars" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }} />
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 140 }}>
      <SectionHeader title="Needs attention" />
      <View style={{ flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg }}>
        <AttentionTile count={0} label="No location" color={color.cardBlueAccent} />
        <AttentionTile count={0} label="Item swaps" color={color.cardYellowAccent} />
        <AttentionTile count={0} label={'Digital tag\nerrors'} color={color.cardPurpleAccent} />
      </View>

      <SectionHeader title="Modular status" />
      <View style={{ marginHorizontal: spacing.lg, backgroundColor: color.bgSurface, borderRadius: radius.lg, overflow: 'hidden', ...shadow.card }}>
        <StatusRow label="Ready modulars" value={20} active />
        <StatusRow label="Upcoming modulars" value="" />
        <StatusRow label="Current modulars" value="" />
      </View>

      <View style={{ gap: spacing.sm, paddingHorizontal: spacing.lg, paddingTop: spacing.xxl }}>
        <ActionCard title="Reset digital tags" body="Use this tool to unassign items from tags." iconBg={color.cardBlueAccent} icon="🏷️" />
        <ActionCard title="Manage digital tag" body="Scan a tag barcode to view and edit items connected to that tag." iconBg={primitive.blue10} icon="📋" />
      </View>

      <SectionHeader title="Modular training videos" rightAction={{ label: 'View all' }} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.lg }}>
        <VideoCard title="How to execute a modular" duration="3:42" bgColor={color.cardBlueAccent} />
        <VideoCard title="Scanning location labels" duration="2:18" bgColor={color.cardYellowAccent} />
        <VideoCard title="Digital tag setup guide" duration="4:05" bgColor={color.cardPurpleAccent} />
      </ScrollView>
    </ScrollView>
    <BottomBar />
  </View>
);
