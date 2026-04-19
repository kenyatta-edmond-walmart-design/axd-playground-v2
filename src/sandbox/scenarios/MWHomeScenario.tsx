/**
 * MWHome (For You) Scenario
 * Migrated from mw-home/src/screens/HomeScreen.tsx
 * Uses the MegaNav from MegaNavScenario for full navigation integration.
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { MegaNav } from '../../screens/MegaNav';
// ⚠️ LOCKED — Base always uses AppHeader (AX App Header). See AGENTS.md §Base Header Rule.
// ⚠️ LOCKED — Base always uses ClockingWidget (AX Clocking Widget). See AGENTS.md §Base Clocking Widget Rule.
import { AppHeader, AssociateAvatar, ChatIcon, SectionHeader, ClockingWidget, ActionListItem, Attribute, Insight, LdButton, Tag, LdLocationIcon, LdUserIcon16, LdClockIcon16, Card, AxBottomNav, BulletListIcon, AxCalendarIcon, YourTeamIcon } from '../../components';
import { color, font, spacing } from '../bridgeTokens';



// ─── Your actions widget ─────────────────────────────────────────────────────
const act = StyleSheet.create({
  widget:    { backgroundColor: color.bgSurface },
  headerPad: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  subtitle:  { fontSize: 16, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textPrimary, lineHeight: 24 },
  divider:   { height: 1, backgroundColor: color.divider },
});

// ─── Things to know widget ───────────────────────────────────────────────────
const ttk = StyleSheet.create({
  widget:    { backgroundColor: color.bgSurface, paddingBottom: spacing.sm },
  cardGroup: { paddingTop: spacing.sm },
  cardTitle: { fontSize: 16, fontFamily: font.family.sans, fontWeight: font.weight.bold, color: color.textPrimary, lineHeight: 22, marginBottom: spacing.xs },
  cardBody:  { fontSize: 14, fontFamily: font.family.sans, fontWeight: font.weight.regular, color: color.textSecondary, lineHeight: 20 },
  cardAction:{ marginTop: spacing.sm, alignItems: 'flex-start' },
});

// ─── AX Bottom Nav items ──────────────────────────────────────────────────────
const AX_NAV_ITEMS = [
  { key: 'foryou',  label: 'For You',       icon: BulletListIcon },
  { key: 'plan',    label: "Today's Plan",  icon: AxCalendarIcon },
  { key: 'team',    label: 'My Team',       icon: YourTeamIcon },
];

// ─── Main Scenario ────────────────────────────────────────────────────────────
export const MWHomeScenario: React.FC<{ onNavigate?: (screen: string) => void }> = ({ onNavigate }) => {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: color.bgSurface, position: 'relative' as const }}>
      {/* ⚠️ LOCKED — See AGENTS.md §Base Header Rule. Do not replace this component. */}
      <AppHeader
        headerTitle="For You"
        variant="screen"
        bannerOnClose={() => {}}
        headerLeft={{ onPress: () => setNavOpen(true), accessibilityLabel: 'Navigation Menu' }}
        headerRight={{ icon: <ChatIcon color="#FFFFFF" size={24} />, onPress: () => {}, accessibilityLabel: 'Messages' }}
        AssociateAvatar={<AssociateAvatar associateName="Chris Kim" isClockedIn size="small" />}
      />
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* ⚠️ LOCKED — See AGENTS.md §Base Clocking Widget Rule. Do not replace this component. */}
        <ClockingWidget
          clockState="clocked-in"
          role="Food & Consumables TL"
          schedule="Today, 7:30am – 4:00pm"
          mealBreak="12:00pm – 12:30pm"
          storeNumber="Store #972"
          wmWeek="WM WK 9"
        />
        {/* ── [MW] Your actions widget ───────────────────────────────────── */}
        <View style={act.widget}>
          {/* Widget header */}
          <SectionHeader
            title="Your actions"
            count={7}
            countVariant="inline"
            rightAction={{ label: 'View all' }}
            paddingBottom={4}
          />
          <View style={act.headerPad}>
            <Text style={act.subtitle}>
              Your personalized actions, ordered by impact.
            </Text>
            <View style={{ height: spacing.md }} />
            <Insight
              variant="intelligence-informed"
              message="Actions assigned for maximum customer value."
            />
          </View>
          {/* Divider between header and action list */}
          <View style={act.divider} />

          {/* [MW] Action List Item / For You — Item 1 */}
          <ActionListItem
            eyebrowText="Refrigeration alarms"
            title="High Temperature Alarm in Produce A2-2"
            statusTag={<Tag color="brand">Active alarm</Tag>}
            actionType="chevron"
            attributes={[
              <Attribute icon={<LdLocationIcon />} text="Aisle A2-2" />,
              <Attribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
            showDivider
          />

          {/* [MW] Action List Item / For You — Item 2 */}
          <ActionListItem
            eyebrowText="Stock Fresh"
            title="Stock D80 Service Deli"
            actionType="chevron"
            attributes={[
              <Attribute icon={<LdClockIcon16 />} text="25h (1,190 cases)" />,
              <Attribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
            showDivider
          />

          {/* [MW] Action List Item / For You — Item 3 */}
          <ActionListItem
            eyebrowText="Stock Grocery"
            title="Stock Aisle A5"
            actionType="chevron"
            attributes={[
              <Attribute icon={<LdClockIcon16 />} text="25h (1,190 cases)" />,
              <Attribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
            showDivider
          />

          {/* [MW] Action List Item / For You — Item 4 */}
          <ActionListItem
            eyebrowText="Stock Grocery"
            title="Stock Aisle A5"
            actionType="chevron"
            attributes={[
              <Attribute icon={<LdClockIcon16 />} text="25h (1,190 cases)" />,
              <Attribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
            showDivider
          />

          {/* [MW] Action List Item / For You — Item 5 */}
          <ActionListItem
            eyebrowText="Notes"
            title="Fix DSL labels in A24"
            statusTag={<Tag color="warning">Due today</Tag>}
            actionType="chevron"
            attributes={[
              <Attribute icon={<LdClockIcon16 />} text="Daily tour" />,
              <Attribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
            showDivider
          />

          {/* [MW] Action List Item / For You — Item 6 */}
          <ActionListItem
            eyebrowText="Notes"
            title="Clean underneath produce bins"
            statusTag={<Tag color="warning">Due today</Tag>}
            actionType="chevron"
            attributes={[
              <Attribute icon={<LdClockIcon16 />} text="Daily tour" />,
              <Attribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
            showDivider
          />

          {/* [MW] Action List Item / For You — Item 7 */}
          <ActionListItem
            eyebrowText="Learnings"
            title="Hazardous waste foundations"
            statusTag={<Tag color="negative">Overdue</Tag>}
            actionType="chevron"
            attributes={[
              <Attribute icon={<LdClockIcon16 />} text="Store essentials" />,
              <Attribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
          />
        </View>

        <View style={{ height: spacing.lg }} />

        {/* ── [MW] Things to know widget ─────────────────────────────────── */}
        <View style={ttk.widget}>
          <SectionHeader
            title="Things to know"
            paddingBottom={4}
          />
          <View style={ttk.cardGroup}>
            {/* Card 1 — Site updates */}
            <Card variant="outlined" marginHorizontal={spacing.lg} marginBottom={spacing.md} padding={spacing.lg}>
              <Text style={ttk.cardTitle}>Planogram changes effective Monday</Text>
              <Text style={ttk.cardBody}>New shelf layouts for Grocery aisles A1–A8. Review the updated planogram in the Store Hub before your shift.</Text>
              <View style={ttk.cardAction}>
                <LdButton variant="tertiary" size="small">Learn more</LdButton>
              </View>
            </Card>

            {/* Card 2 — My Updates */}
            <Card variant="outlined" marginHorizontal={spacing.lg} marginBottom={spacing.md} padding={spacing.lg}>
              <Text style={ttk.cardTitle}>Great work this week, Chris!</Text>
              <Text style={ttk.cardBody}>You completed 12 of 12 assigned actions — 100% completion rate. Keep it up!</Text>
              <View style={ttk.cardAction}>
                <LdButton variant="tertiary" size="small">View details</LdButton>
              </View>
            </Card>

            {/* Card 3 — Team news */}
            <Card variant="outlined" marginHorizontal={spacing.lg} marginBottom={spacing.md} padding={spacing.lg}>
              <Text style={ttk.cardTitle}>Store #972 Q1 results are in</Text>
              <Text style={ttk.cardBody}>Your store ranked in the top 10% for customer satisfaction scores in the region. Team huddle Friday at 7am.</Text>
              <View style={ttk.cardAction}>
                <LdButton variant="tertiary" size="small">Learn more</LdButton>
              </View>
            </Card>
          </View>
        </View>

        <View style={{ height: spacing.lg }} />
      </ScrollView>
      <AxBottomNav items={AX_NAV_ITEMS} activeItem="foryou" fab />
      <MegaNav visible={navOpen} onClose={() => setNavOpen(false)} onNavigate={onNavigate} />
    </View>
  );
};
