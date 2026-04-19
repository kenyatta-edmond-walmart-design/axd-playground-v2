/**
 * Pinpoint Scenario
 * Migrated from mw-home/src/screens/Pinpoint.tsx
 */

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { AppHeader, BottomFab, SettingsIcon } from '../../components';
import { ProgressBar } from '../../components/ProgressBar';
import { color, font, spacing } from '../bridgeTokens';

interface Department { title: string; issues: number; completed: number; }

const DEPARTMENTS: Department[] = [
  { title: 'D1 Candy', issues: 24, completed: 8 },
  { title: 'D2 Personal Care', issues: 24, completed: 8 },
  { title: 'D3 Stationery', issues: 24, completed: 8 },
  { title: 'D4 Paper Goods', issues: 24, completed: 8 },
  { title: 'D5 Household Essentials', issues: 24, completed: 8 },
  { title: 'D6 Electronics', issues: 24, completed: 8 },
];

const TOTAL_ISSUES = 52;
const TOTAL_COMPLETED = 28;

const ProgressHeader: React.FC = () => (
  <View style={ph.container}>
    <Text style={ph.label}>Total progress in your store today</Text>
    <View style={ph.progressSection}>
      <Text style={ph.count}>
        <Text style={ph.countBold}>{TOTAL_COMPLETED}</Text> of {TOTAL_ISSUES} issues
      </Text>
      <ProgressBar value={TOTAL_COMPLETED} total={TOTAL_ISSUES} fillColor={color.brandPrimary} />
    </View>
    <View style={ph.divider} />
  </View>
);
const ph = StyleSheet.create({
  container: { backgroundColor: color.bgSurface, paddingTop: 16 },
  label: { fontFamily: font.family.sans, fontSize: 16, color: color.textPrimary, paddingHorizontal: 16, marginBottom: 12 },
  progressSection: { paddingHorizontal: 16, gap: 8, paddingBottom: 16 },
  count: { fontFamily: font.family.sans, fontSize: 24, color: color.textPrimary },
  countBold: { fontFamily: font.family.sans, fontWeight: font.weight.bold },
  divider: { height: 1, backgroundColor: color.divider },
});

const DepartmentRow: React.FC<{ dept: Department; isLast?: boolean }> = ({ dept, isLast }) => {
  const pct = Math.round((dept.completed / dept.issues) * 100);
  return (
    <View>
      <TouchableOpacity style={dr.row} activeOpacity={0.7}>
        <View style={dr.content}>
          <View style={dr.textSection}>
            <Text style={dr.title}>{dept.title}</Text>
            <Text style={dr.subtitle}>{dept.issues} issues | {dept.completed} completed</Text>
          </View>
          <View style={dr.ringContainer}>
            <View style={dr.ringBg}>
              <View style={[dr.ringFill, { transform: [{ rotate: `${(pct / 100) * 360}deg` }] }]} />
            </View>
            <Text style={dr.ringText}>{pct}%</Text>
          </View>
          <Text style={dr.chevron}>›</Text>
        </View>
      </TouchableOpacity>
      {!isLast && <View style={dr.dividerLine} />}
    </View>
  );
};
const dr = StyleSheet.create({
  row: { backgroundColor: color.bgSurface, paddingHorizontal: spacing.lg, paddingVertical: 14 },
  content: { flexDirection: 'row', alignItems: 'center' },
  textSection: { flex: 1, gap: 2 },
  title: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg, color: color.textPrimary },
  subtitle: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textPrimary },
  ringContainer: { alignItems: 'center', justifyContent: 'center', width: 44, height: 44, marginRight: 8 },
  ringBg: { width: 36, height: 36, borderRadius: 18, borderWidth: 3, borderColor: color.divider, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  ringFill: { position: 'absolute', width: 36, height: 36, borderRadius: 18, borderWidth: 3, borderColor: color.brandPrimary, borderTopColor: 'transparent', borderRightColor: 'transparent' },
  ringText: { position: 'absolute', fontSize: 10, fontWeight: font.weight.bold, color: color.textPrimary },
  chevron: { fontSize: 20, color: color.textSecondary },
  dividerLine: { height: 1, backgroundColor: color.divider, marginLeft: spacing.lg },
});

export const PinpointScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={{ flex: 1, backgroundColor: color.bgPage }}>
    <AppHeader headerTitle="Pinpoint" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }}
      headerRight={[{ icon: <SettingsIcon color="#FFFFFF" size={20} />, onPress: () => {}, accessibilityLabel: 'Settings' }]}
    />
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 80 }}>
      <ProgressHeader />
      <View style={{ backgroundColor: color.bgSurface, marginTop: 8 }}>
        {DEPARTMENTS.map((dept, i) => (
          <DepartmentRow key={i} dept={dept} isLast={i === DEPARTMENTS.length - 1} />
        ))}
      </View>
    </ScrollView>
    <BottomFab fabColor="white" fabIcon={<Text style={{ fontSize: 22 }}>✨</Text>} />
  </View>
);
