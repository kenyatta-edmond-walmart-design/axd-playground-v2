/**
 * Manager Approvals Scenario
 * Migrated from mw-home/src/screens/ManagerApprovals.tsx
 */

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { AppHeader, BottomFab } from '../../components';
import { Button } from '../../components/Button';
import { color, font, shadow, spacing, radius } from '../bridgeTokens';

interface ApprovalCard { title: string; totalUnapproved: number; overdue: number; }

const CARDS: ApprovalCard[] = [
  { title: 'Aisle Location Approvals', totalUnapproved: 4, overdue: 1 },
  { title: 'Price Change Approvals', totalUnapproved: 12, overdue: 12 },
  { title: 'Counts Approvals', totalUnapproved: 12, overdue: 12 },
];

const TaskCard: React.FC<{ card: ApprovalCard }> = ({ card }) => (
  <View style={tc.card}>
    <Text style={tc.title}>{card.title}</Text>
    <View style={tc.metricsRow}>
      <View style={tc.metric}>
        <Text style={tc.metricValue}>{card.totalUnapproved}</Text>
        <Text style={tc.metricLabel}>Total unapproved</Text>
      </View>
      <View style={tc.divider} />
      <View style={tc.metric}>
        <Text style={[tc.metricValue, { color: color.error }]}>{card.overdue}</Text>
        <Text style={tc.metricLabel}>Overdue (&gt;8hrs)</Text>
      </View>
    </View>
    <View style={tc.btnRow}>
      <Button label="Review" variant="filled" size="sm" />
    </View>
  </View>
);
const tc = StyleSheet.create({
  card: { backgroundColor: color.bgSurface, borderRadius: radius.md, padding: spacing.lg, gap: spacing.xxl, width: 343, alignSelf: 'center', ...shadow.card },
  title: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.lg, color: color.textHeading, lineHeight: 24 },
  metricsRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: spacing.xxxl },
  metric: { alignItems: 'center', gap: 4 },
  metricValue: { fontFamily: font.family.sans, fontWeight: font.weight.bold, fontSize: font.size.h2, color: color.textHeading },
  metricLabel: { fontFamily: font.family.sans, fontSize: font.size.md, color: color.textSecondary },
  divider: { width: 1, height: 40, backgroundColor: color.divider },
  btnRow: { flexDirection: 'row', justifyContent: 'flex-end' },
});

export const ManagerApprovalsScenario: React.FC<{ onBack?: () => void }> = ({ onBack }) => (
  <View style={{ flex: 1, backgroundColor: color.bgPage }}>
    <AppHeader headerTitle="Manager Approvals" variant="subScreen" bannerOnClose={() => {}} headerLeft={{ onPress: onBack, accessibilityLabel: 'Back' }} />
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingVertical: spacing.lg, gap: spacing.lg, alignItems: 'center', paddingBottom: 80 }}
    >
      {CARDS.map((card, i) => (
        <TaskCard key={i} card={card} />
      ))}
    </ScrollView>
    <BottomFab fabColor="white" fabIcon={<Text style={{ fontSize: 22 }}>✨</Text>} />
  </View>
);
