/**
 * AX Components — Visual Validation Overview
 * Full desktop layout matching LD Kit overview pattern:
 *   - Sticky left sidebar (280px) with search + collapsible nav sections
 *   - Main content: section dividers (title + count badge + line)
 *   - Responsive card grid (auto-fill, minmax 375px)
 *   - Preview cards: light #F7F7F8 preview area + white label below
 *
 * All components are now imported from ../components/ (the prefab library).
 */

import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView as RNScrollView } from 'react-native';
import { LdIconShowcase } from './LdIconShowcase';
import { IllustrationShowcase, ILLUSTRATION_SECTIONS, TOTAL_ILLUSTRATION_COUNT } from './IllustrationShowcase';
import type { IllustrationSectionId } from './IllustrationShowcase';
import { ICON_COUNT } from './ldIcons';
import { AX_ICON_COUNT } from './axIcons';
import { ColorsShowcase, PALETTES, TOTAL_TOKENS } from './ColorsShowcase';
import { ScreensShowcase, SCREEN_COUNT } from './ScreensShowcase';
import { TypographyShowcase } from './TypographyShowcase';

// ── [AX] App Header component (Figma node 180:235725) ───────────────────────
import { AxAppHeaderDemo, AxAppHeader } from './AxAppHeader';

// ── [AX] MegaNav — slide-in drawer (Figma node 123:11999) ──────────────────
import { MegaNav } from './MegaNav';

// ── Team & Goal Illustration data ───────────────────────────────────────────
import { TEAM_NAMES, TEAM_ILLUSTRATION_SVGS } from './teamIllustrationData';
import { GOAL_ILLUSTRATION_SVGS } from './goalIllustrationData';

// ── Prefab Component Library ────────────────────────────────────────────────
import {
  // Tokens & Helpers
  c, sp, rad,
  SvgIcon, AxSvgIcon, LdSvgIcon,
  // Icons
  HomeIcon, CalendarIcon, CheckCircleIcon, CheckCircleFillIcon,
  GridIcon, UserIcon, BellIcon, ClockIcon, StarIcon, StarFillIcon,
  MenuIcon, ArrowRightIcon, SearchSvg,
  LdLocationIcon, LdUserIcon16, LdClockIcon16, LdTagIcon,
  BulletListIcon, AxCalendarIcon, YourTeamIcon,
  // SVG Assets
  placeholderSmUri, placeholderLgUri,
  arrowUpUri, arrowDownUri,
  facilityIconUri, chevronRightDarkUri, chevronRightUri, chevronDownUri,
  truckIconUri, alertWarningUri,
  closeIconUri, closeXCsUri,
  sidekickLogoUri, sidekickUri, lightbulbUri,
  squigglyEnabledUri, squigglyPressedUri,
  infoIconUri, searchIconGrayUri,
  CONFETTI_SHAPES,
  // UI Components
  AssociateAvatar, TimeChip, TIME_CHIP_VARIANT,
  Tag, TAG_TOKENS,
  Header, Attribute, Divider, ClockedOut, ConfettiDecoration,
  Metric, OutcomeMetricItem, OutcomeMetricCard, TeamMetricCard,
  TodaysFreight,
  BottomSheet, SuccessBottomSheetContent,
  LdSegmented, AxSegmentedControl,
  Insight, AssistantButton, LdButton, LdAlert,
  ActionListItem, GoalListItem, ListItemSkeleton,
  TeamSwitcher, TeamCard, TeamSwitcherBottomSheetContent, TeamSwitcherDemo, TEAM_CATEGORIES,
  BottomNav, AxBottomNav, AxFloatingFab,
  ClockingWidget,
} from '../components';
import type {
  IconProps, AvatarRole, TagColor, TagVariant,
  OutcomeMetric, TeamMetricCardProps,
  FreightAttribute, TodaysFreightProps,
  BottomSheetProps, SuccessBottomSheetProps,
  ClockState,
} from '../components';

// NOTE: All component definitions have been extracted to ../components/
// Inline definitions removed — components are now imported above.

// =============================================================================
// SECTION & CARD DEFINITIONS
// =============================================================================

interface CardEntry { id: string; title: string; description: string; preview: React.ReactNode; wide?: boolean; }
interface Section { id: string; title: string; entries: CardEntry[]; }

const useSections = (): Section[] => {
  return [
    {
      id: 'figma', title: 'For You',
      entries: [
        {
          id: 'ax-app-header', title: '[AX] App Header', description: 'Figma node 180:235725. Blue topnav with MenuIcon, Heading large, trailing ChatIcon + AssociateAvatar (40px, clock-in dot). Sourced from allspark Header.tsx + AssociateAvatar.tsx.',
          preview: (
            <View style={{ borderRadius: 8, overflow: 'hidden' }}>
              <AxAppHeaderDemo />
            </View>
          ),
        },
        {
          id: 'clocking-widget', title: '[AX] Clocking Widget', description: 'Figma node 18411:4560. Full-width clocking status card with blue bg (#0053E2). 4 states: Clocked in (Start meal + Clock out + More), Clocked out (Clock in + View timecard), On meal (End meal + View timecard), Not scheduled (Clock in + View timecard). Shows role, schedule, meal break, store/WM week attributes with icons.',
          wide: true,
          preview: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Clocked In</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                  <ClockingWidget clockState="clocked-in" role="Sales Associate" />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Clocked Out</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                  <ClockingWidget clockState="clocked-out" role="Sales Associate" />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>On Meal</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                  <ClockingWidget clockState="on-meal" role="Sales Associate" />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Not Scheduled</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                  <ClockingWidget clockState="not-scheduled" />
                </View>
              </View>
            </div>
          ),
        },
      ],
    },
    {
      id: 'todays-plan', title: "Today's Plan",
      entries: [
        {
          id: 'team-switcher', title: '[AX] Team Switcher', description: 'Figma node 242:544. Navy pill trigger (team image + name + chevron) opens a full BottomSheet with: shift filter pills, search bar, "Your saved teams" (with Primary tag), and "All other teams" organized by category. Uses real team illustrations from teamIllustrationData.ts. Based on allspark TeamSwitcherFilter.',
          wide: true,
          preview: (
            <TeamSwitcherDemo />
          ),
        },
        {
          id: 'todays-freight', title: "[AX] Today's Freight", description: "Figma node 202:361760. Widget with WidgetHeader (heading/large + body/medium subtitle), Truck Goal Illustration (80px rounded), AttributeLarge rows (blue truck icon + bold value + description text), optional warning Alert, and full-width secondary Button.",
          preview: (
            <View style={{ gap: sp._200 }}>
              <View style={{ borderRadius: 8, overflow: 'hidden', backgroundColor: c.white }}>
                <TodaysFreight
                  attributes={[
                    { boldValue: '3 of 5', description: 'warehouse trucks arrived' },
                    { boldValue: '7 of 17', description: 'DSD trucks arrived' },
                  ]}
                />
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>With alert</Text>
                <View style={{ borderRadius: 8, overflow: 'hidden', backgroundColor: c.white }}>
                  <TodaysFreight
                    attributes={[
                      { boldValue: '1 of 4', description: 'warehouse trucks arrived' },
                      { boldValue: '0 of 8', description: 'DSD trucks arrived' },
                    ]}
                    alertMessage="GM truck delayed — expected ETA 2:30 PM"
                  />
                </View>
              </View>
            </View>
          ),
        },
      ],
    },
    {
      id: 'nav', title: 'Navigation Components',
      entries: [
        {
          id: 'header', title: 'Header', description: 'Main screen header — screen, subScreen, overlayScreen variants. Exports BASE_HEADER_HEIGHT = 64.',
          preview: (
            <Header
              headerTitle={<View><Text style={{ fontSize: 12, color: c.gray120 }}>Good morning</Text><Text style={{ fontSize: 18, fontWeight: '700', color: c.gray160 }}>Jane Smith</Text></View>}
              AssociateAvatar={<AssociateAvatar associateName="Jane Smith" isClockedIn size="small" />}
              headerRight={<TimeChip variant={TIME_CHIP_VARIANT.CLOCKEDIN} onPress={() => {}} duration={135} />}
            />
          ),
        },
        {
          id: 'bottom-nav', title: 'BottomNav', description: 'Fully controlled bottom tab bar. Icon is ComponentType ref — BottomNav injects color + size.',
          preview: (
            <BottomNav
              items={[
                { key: 'home', label: 'For You', icon: HomeIcon },
                { key: 'tasks', label: 'Tasks', icon: CheckCircleIcon },
                { key: 'schedule', label: 'Schedule', icon: CalendarIcon },
                { key: 'team', label: 'My Team', icon: GridIcon },
                { key: 'me', label: 'Me', icon: UserIcon },
              ]}
              activeItem="home"
            />
          ),
        },
        {
          id: 'ax-bottom-nav', title: '[AX] Bottom Nav', description: 'Figma node 26618:250386. Full-spec bottom tab navigation with elevation/300 shadow, 5 equal tabs, home indicator bar (134×5px), and Squiggly FAB overlay (always present). Active tab: blue icon + bold label (#0053E2). Inactive: gray (#74767C). FAB can also float standalone without nav.',
          wide: true,
          preview: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Nav + FAB — "For You" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'home', label: 'For You', icon: HomeIcon },
                      { key: 'tasks', label: 'Tasks', icon: CheckCircleIcon },
                      { key: 'schedule', label: 'Schedule', icon: CalendarIcon },
                      { key: 'team', label: 'My Team', icon: GridIcon },
                      { key: 'me', label: 'Me', icon: UserIcon },
                    ]}
                    activeItem="home"
                  />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Nav + FAB — "Tasks" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'home', label: 'For You', icon: HomeIcon },
                      { key: 'tasks', label: 'Tasks', icon: CheckCircleIcon },
                      { key: 'schedule', label: 'Schedule', icon: CalendarIcon },
                      { key: 'team', label: 'My Team', icon: GridIcon },
                      { key: 'me', label: 'Me', icon: UserIcon },
                    ]}
                    activeItem="tasks"
                  />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Floating FAB only (no nav) — 16px from bottom-right</Text>
                <View style={{ height: 90, backgroundColor: c.gray5, borderRadius: rad.card, justifyContent: 'flex-end', position: 'relative' }}>
                  <AxFloatingFab />
                </View>
              </View>
            </div>
          ),
        },
        {
          id: 'ax-bottom-nav-3tab', title: '[AX] Bottom Nav — 3 Tab', description: 'MyWalmart 3-tab bottom navigation using real AX icons: Bullet List (For You), Calendar (Today\'s Plan), Your Team (My Team). Figma component: [AX] BottomNav. Each icon uses the 1024×1024 IcoMoon path from the AX icon library.',
          wide: true,
          preview: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>3-Tab Nav + FAB — "For You" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'foryou', label: 'For You', icon: BulletListIcon },
                      { key: 'plan', label: "Today's Plan", icon: AxCalendarIcon },
                      { key: 'team', label: 'My Team', icon: YourTeamIcon },
                    ]}
                    activeItem="foryou"
                  />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>3-Tab Nav + FAB — "Today's Plan" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'foryou', label: 'For You', icon: BulletListIcon },
                      { key: 'plan', label: "Today's Plan", icon: AxCalendarIcon },
                      { key: 'team', label: 'My Team', icon: YourTeamIcon },
                    ]}
                    activeItem="plan"
                  />
                </View>
              </View>
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>3-Tab Nav + FAB — "My Team" active</Text>
                <View style={{ paddingTop: 76 }}>
                  <AxBottomNav
                    items={[
                      { key: 'foryou', label: 'For You', icon: BulletListIcon },
                      { key: 'plan', label: "Today's Plan", icon: AxCalendarIcon },
                      { key: 'team', label: 'My Team', icon: YourTeamIcon },
                    ]}
                    activeItem="team"
                  />
                </View>
              </View>
            </div>
          ),
        },
        {
          id: 'ax-segmented-control', title: '[AX] Segmented Control Group', description: 'Figma node 202:367666. Bordered button-group style segmented control. Selected: 2px border + bold text. Unselected: 1px border + regular text. Supports 2–4 segments. Min touch target 44px.',
          preview: (() => {
            const AxSegDemo = () => {
              const [idx2, setIdx2] = React.useState(0);
              const [idx3, setIdx3] = React.useState(1);
              return (
                <View style={{ gap: sp._200 }}>
                  <View>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>2 segments</Text>
                    <AxSegmentedControl segments={['View by work', 'View by associate']} selectedIndex={idx2} onChange={setIdx2} />
                  </View>
                  <View>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>3 segments</Text>
                    <AxSegmentedControl segments={['Daily', 'Weekly', 'Monthly']} selectedIndex={idx3} onChange={setIdx3} />
                  </View>
                </View>
              );
            };
            return <AxSegDemo />;
          })(),
        },
        {
          id: 'ld-segmented', title: '[LD 3.5] Segmented', description: 'gtp-shared-components-3 Segmented + Segment. Pill-toggle style: gray-20 bg, white selected segment, rounded 4px. Sizes: small (padV 4) and large (padV 8).',
          preview: (() => {
            const LdSegDemo = () => {
              const [idx, setIdx] = React.useState(0);
              const [idx2, setIdx2] = React.useState(1);
              return (
                <View style={{ gap: sp._200 }}>
                  <View>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>small (default)</Text>
                    <LdSegmented segments={['First', 'Second', 'Third']} selectedIndex={idx} onChange={setIdx} size="small" />
                  </View>
                  <View>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>large</Text>
                    <LdSegmented segments={['Week', 'Month']} selectedIndex={idx2} onChange={setIdx2} size="large" />
                  </View>
                </View>
              );
            };
            return <LdSegDemo />;
          })(),
        },
        {
          id: 'time-chip', title: 'TimeChip', description: 'Clock-status chip. Always use TIME_CHIP_VARIANT enum: CLOCKEDIN, CLOCKEDOUT, MEAL.',
          preview: (
            <View style={{ flexDirection: 'row', gap: sp._100, flexWrap: 'wrap' }}>
              <TimeChip variant={TIME_CHIP_VARIANT.CLOCKEDIN} onPress={() => {}} duration={135} />
              <TimeChip variant={TIME_CHIP_VARIANT.CLOCKEDOUT} onPress={() => {}} />
              <TimeChip variant={TIME_CHIP_VARIANT.MEAL} onPress={() => {}} duration={30} />
            </View>
          ),
        },
        {
          id: 'associate-avatar', title: '[AX] AssociateAvatar', description: 'Figma node 17898:206736. Circular avatar with photo, initials, or placeholder. Sizes: Large (64px), Small (40px). Clock status dot: 12px ring with 8px green (clocked-in) or gray outline (clocked-out). Roles: associate, lead, area-manager, store-manager, human-resources, market-manager, placeholder.',
          preview: (
            <View style={{ gap: sp._200 }}>
              {/* Row 1: Photo + Initials + Placeholder — Large */}
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Large (64px) — Photo, Initials, Clocked Out, Placeholder</Text>
                <View style={{ flexDirection: 'row', gap: sp._200, alignItems: 'center' }}>
                  <AssociateAvatar associateName="Alex Carter" isClockedIn size="large" imageUrl="https://i.pravatar.cc/128?img=32" />
                  <AssociateAvatar associateName="Beth Karlov" isClockedIn size="large" />
                  <AssociateAvatar associateName="Daniel Kim" isClockedIn={false} size="large" />
                  <AssociateAvatar associateName="" isClockedIn={false} size="large" role="placeholder" />
                </View>
              </View>
              {/* Row 2: Same variants — Small */}
              <View>
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Small (40px) — Photo, Initials, Clocked Out, Placeholder</Text>
                <View style={{ flexDirection: 'row', gap: sp._200, alignItems: 'center' }}>
                  <AssociateAvatar associateName="Alex Carter" isClockedIn size="small" imageUrl="https://i.pravatar.cc/80?img=32" />
                  <AssociateAvatar associateName="Beth Karlov" isClockedIn size="small" />
                  <AssociateAvatar associateName="Daniel Kim" isClockedIn={false} size="small" />
                  <AssociateAvatar associateName="" isClockedIn={false} size="small" role="placeholder" />
                </View>
              </View>
            </View>
          ),
        },
        {
          id: 'mega-nav', title: '[AX] Mega Nav', description: 'Figma node 123:11999. Slide-in navigation drawer from left edge. Navy quick-action bar (Time clock, Ask Sam, Scan item, Notes), two-column body: left icon rail (Me, Inventory, Checkout & returns, Facility management, GIF link, Sign out) + right scrollable menu. Animated slide + scrim overlay. Tap menu button in header to open.',
          wide: true,
          preview: (() => {
            const MegaNavDemo = () => {
              const [open, setOpen] = React.useState(false);
              return (
                <View style={{ gap: sp._150 }}>
                  {/* Trigger: header with working menu button */}
                  <View style={{ borderRadius: 8, overflow: 'hidden' }}>
                    <AxAppHeader
                      headerTitle="For You"
                      variant="screen"
                      bannerOnClose={() => {}}
                      headerLeft={{
                        icon: <MenuIcon color="#ffffff" size={24} />,
                        onPress: () => setOpen(true),
                        accessibilityLabel: 'Open navigation menu',
                      }}
                    />
                  </View>

                  <Text style={{ fontSize: 12, color: c.gray100, fontFamily: 'monospace', textAlign: 'center' }}>↑ Tap the menu icon to open the MegaNav</Text>

                  {/* Static anatomy preview */}
                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>Anatomy (static preview)</Text>
                    <View style={{ height: 320, backgroundColor: c.white, position: 'relative', overflow: 'hidden' }}>
                      {/* Navy quick bar */}
                      <View style={{ backgroundColor: '#002D58', paddingHorizontal: 12, paddingTop: 12, paddingBottom: 16, gap: 12 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#6DD400', borderWidth: 1, borderColor: '#2A8703' }} />
                          <Text style={{ fontSize: 12, color: c.white, textDecorationLine: 'underline', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Time clock</Text>
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                          {([
                            { label: 'Ask Sam', paths: ['M11.3018 12.0089C10.2107 12.9387 8.79592 13.5 7.25 13.5C3.79822 13.5 1 10.7018 1 7.25C1 3.79822 3.79822 1 7.25 1C10.7018 1 13.5 3.79822 13.5 7.25C13.5 8.79588 12.9388 10.2107 12.0089 11.3018L14.3536 13.6464L13.6465 14.3535L11.3018 12.0089ZM12.5 7.25C12.5 4.35051 10.1495 2 7.25 2C4.35051 2 2 4.35051 2 7.25C2 10.1495 4.35051 12.5 7.25 12.5C10.1495 12.5 12.5 10.1495 12.5 7.25Z'] },
                            { label: 'Scan item', paths: ['M1 2.7C1 2.3134 1.3134 2 1.7 2H5.5V3H2V13H5.5V14H1.7C1.3134 14 1 13.6866 1 13.3V2.7Z', 'M14 3H10.5V2H14.3C14.6866 2 15 2.3134 15 2.7V13.3C15 13.6866 14.6866 14 14.3 14H10.5V13H14V3Z', 'M5.5 6V10H6.5V6H5.5Z', 'M11.5 10V6H12.5V10H11.5Z', 'M9.5 6V10H10.5V6H9.5Z', 'M7.5 10V6H8.5V10H7.5Z', 'M3.5 6V10H4.5V6H3.5Z'] },
                            { label: 'Notes', paths: ['M1 2C1 1.44772 1.44772 1 2 1H9V2H2V10H5.5C5.77614 10 6 10.2239 6 10.5V14H14V7H15V14C15 14.5523 14.5523 15 14 15H5.70711C5.44189 15 5.18754 14.8946 5 14.7071L1.29289 11C1.10536 10.8125 1 10.5581 1 10.2929V2ZM5 13.2929V11H2.70711L5 13.2929Z', 'M12.8536 1.14645C12.6583 0.951184 12.3417 0.951184 12.1464 1.14645L7.14645 6.14645C7.05268 6.24021 7 6.36739 7 6.5V8.5C7 8.77614 7.22386 9 7.5 9H9.5C9.63261 9 9.75978 8.94732 9.85355 8.85355L14.8536 3.85355C15.0488 3.65829 15.0488 3.34171 14.8536 3.14645L12.8536 1.14645ZM8 8V6.70711L11 3.70708L12.2929 4.99997L9.29289 8H8ZM13 4.29286L11.7071 2.99997L12.5 2.20711L13.7929 3.5L13 4.29286Z', 'M3 6H6V5H3V6Z', 'M5 8H3V7H5V8Z', 'M3 4H7V3H3V4Z'] },
                          ] as const).map(item => (
                            <View key={item.label} style={{ alignItems: 'center', gap: 2, width: 51 }}>
                              <LdSvgIcon paths={[...item.paths]} color={c.white} size={16} />
                              <Text style={{ fontSize: 10, color: c.white, textAlign: 'center', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{item.label}</Text>
                            </View>
                          ))}
                        </View>
                      </View>
                      {/* Two-column body preview */}
                      <View style={{ flex: 1, flexDirection: 'row' }}>
                        {/* Left icons */}
                        <View style={{ width: 72, paddingTop: 12, alignItems: 'center', gap: 8 }}>
                          {([
                            { paths: ['M8 9.5C9.45869 9.5 10.8572 10.0799 11.8887 11.1113C12.9201 12.1428 13.5 13.5413 13.5 15H12.5C12.5 13.8065 12.0256 12.6623 11.1816 11.8184C10.3377 10.9744 9.19347 10.5 8 10.5C6.80653 10.5 5.66227 10.9744 4.81836 11.8184C3.97445 12.6623 3.5 13.8065 3.5 15H2.5C2.5 13.5413 3.07988 12.1428 4.11133 11.1113C5.14278 10.0799 6.54131 9.5 8 9.5ZM8 2C8.92826 2 9.81823 2.36901 10.4746 3.02539C11.131 3.68177 11.5 4.57174 11.5 5.5C11.5 6.19219 11.2947 6.86879 10.9102 7.44434C10.5257 8.01977 9.97919 8.46847 9.33984 8.7334C8.70035 8.99828 7.99627 9.06762 7.31738 8.93262C6.63845 8.79757 6.01487 8.46409 5.52539 7.97461C5.03591 7.48513 4.70243 6.86155 4.56738 6.18262C4.43238 5.50373 4.50172 4.79965 4.7666 4.16016C5.03153 3.52081 5.48023 2.97434 6.05566 2.58984C6.63121 2.20531 7.30781 2 8 2ZM8.4873 3.04785C8.00249 2.95151 7.49965 3.00127 7.04297 3.19043C6.58629 3.37967 6.19554 3.7003 5.9209 4.11133C5.64635 4.52237 5.5 5.0057 5.5 5.5C5.5 6.16304 5.76358 6.79874 6.23242 7.26758C6.70126 7.73642 7.33696 8 8 8C8.4943 8 8.97763 7.85364 9.38867 7.5791C9.7997 7.30446 10.1203 6.91371 10.3096 6.45703C10.4987 6.00035 10.5485 5.49751 10.4521 5.0127C10.3557 4.52774 10.1172 4.08205 9.76758 3.73242C9.41795 3.38279 8.97226 3.14431 8.4873 3.04785Z'] },
                            { paths: ['M7.59503 1.08559L1.59503 3.74074C1.23327 3.90083 1 4.25897 1 4.65427V11.3467C1 11.7421 1.23333 12.1003 1.59516 12.2603L7.59516 14.9145C7.85298 15.0285 8.14702 15.0285 8.40484 14.9145L14.4048 12.2603C14.7667 12.1003 15 11.7421 15 11.3467V4.65427C15 4.25896 14.7667 3.90083 14.405 3.74074L8.40497 1.08559C8.14707 0.971469 7.85293 0.971468 7.59503 1.08559ZM8 14.0009L2 11.3467V5.28438L7.37147 7.76135C7.41368 7.78082 7.45657 7.79822 7.5 7.81357V11.9971H8.5V7.81361C8.54347 7.79825 8.58639 7.78083 8.62864 7.76135L14 5.28444L14 11.3467L8 14.0009ZM13.4796 4.42399L8.20959 6.85419C8.07664 6.91549 7.92347 6.91549 7.79053 6.85419L6.03405 6.04421L11.2236 3.45172L11.2068 3.41822L13.4796 4.42399ZM8 1.99912L10.0655 2.91318L4.87129 5.50803L2.52043 4.42397L8 1.99912Z'] },
                            { paths: ['M8 5H3.5V4H8V5Z', 'M3.5 7.5H8V6.5H3.5V7.5Z', 'M10 10H3.5V9H10V10Z', 'M1 3.5C1 2.11929 2.11929 1 3.5 1H13V1.01773C13.0818 1.00604 13.1652 1 13.25 1C14.2165 1 15 1.7835 15 2.75V7H12.5L12.5 13.5C12.5 13.6326 12.4474 13.7598 12.3536 13.8536L11.3536 14.8536C11.1735 15.0337 10.8867 15.0496 10.6878 14.8904L9.72316 14.1188L8.52735 14.916C8.3594 15.028 8.1406 15.028 7.97265 14.916L6.75 14.1009L5.52735 14.916C5.3594 15.028 5.1406 15.028 4.97265 14.916L3.77685 14.1188L2.81235 14.8904C2.6134 15.0496 2.3266 15.0337 2.14645 14.8536L1.14645 13.8536C1.05268 13.7598 1 13.6326 1 13.5V3.5ZM11.5854 2H3.5C2.67157 2 2 2.67157 2 3.5V13.2929L2.53711 13.83L3.43765 13.1096C3.60768 12.9735 3.84618 12.9632 4.02735 13.084L5.25 13.8991L6.47265 13.084C6.6406 12.972 6.8594 12.972 7.02735 13.084L8.25 13.8991L9.47265 13.084C9.65381 12.9632 9.89231 12.9735 10.0623 13.1096L10.963 13.83L11.5 13.2929L11.5 2.5001C11.5 2.32475 11.5301 2.15642 11.5854 2ZM12.5 2.75V6H14V2.75C14 2.33579 13.6643 2 13.25 2C12.8359 2 12.5 2.33579 12.5 2.75Z'] },
                            { paths: ['M6 10.5016H10V14H14C14.5523 14 15 13.5525 15 13.0004V5.00404C15 4.45201 14.5523 4.00449 14 4.00449H11.7029C11.5728 4.00449 11.4478 3.95381 11.3545 3.8632L8.69679 1.28259C8.30874 0.905802 7.69126 0.905802 7.30321 1.28259L4.64552 3.8632C4.5522 3.95381 4.42722 4.00449 4.29713 4.00449H2C1.44772 4.00449 1 4.45201 1 5.00404V13.0004C1 13.5525 1.44772 14 2 14H6V10.5016ZM5 13.0004H2V5.00404H4.29713C4.68742 5.00404 5.06235 4.85199 5.3423 4.58015L8 1.99955L10.6577 4.58015C10.9376 4.85199 11.3126 5.00404 11.7029 5.00404H14V13.0004H11V9.50202H5V13.0004Z'] },
                          ] as const).map((icon, i) => (
                            <View key={i} style={{ width: 44, height: 44, borderRadius: 6, backgroundColor: i === 1 ? '#0071DC' : '#F8F8F8', alignItems: 'center', justifyContent: 'center' }}>
                              <LdSvgIcon paths={[...icon.paths]} color={i === 1 ? '#FFFFFF' : '#2E2F32'} size={20} />
                            </View>
                          ))}
                        </View>
                        {/* Divider */}
                        <View style={{ width: 1, backgroundColor: '#E3E4E5' }} />
                        {/* Right menu items */}
                        <View style={{ flex: 1, padding: 12 }}>
                          <Text style={{ fontSize: 12, fontWeight: '700', color: '#2E2F32', marginBottom: 6, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Inventory</Text>
                          {['Aisle locations', 'Features', 'Item information', 'Modulars', 'Pinpoint', 'Price changes'].map(item => (
                            <Text key={item} style={{ fontSize: 12, color: '#2E2F32', paddingVertical: 4, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{item}</Text>
                          ))}
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Live MegaNav overlay — rendered at this level so it overlays the card */}
                  <MegaNav visible={open} onClose={() => setOpen(false)} />
                </View>
              );
            };
            return <MegaNavDemo />;
          })(),
        },
      ],
    },
    {
      id: 'data', title: 'Data Display',
      entries: [
        {
          id: 'metric', title: 'Metric', description: 'KPI display with trend variant (positiveUp/Down, negativeUp/Down, neutral), units, and timescope.',
          preview: (
            <View style={{ flexDirection: 'row', gap: sp._150 }}>
              <Metric value="94" valueUnit="%" title="On-time" timescope="MTD" variant="positiveUp" label="+3% vs last mo." />
              <Metric value="8" title="Tasks" timescope="Today" variant="neutral" />
              <Metric value="2.4" valueUnit="h" title="OT" timescope="WTD" variant="negativeDown" label="↓ from 3.1h" />
            </View>
          ),
        },
        {
          id: 'metric-loading', title: 'Metric (Loading)', description: 'Skeleton loading state with animated placeholders.',
          preview: (
            <View style={{ flexDirection: 'row', gap: sp._150 }}>
              <Metric value="" isLoading />
              <Metric value="" isLoading />
              <Metric value="" isLoading />
            </View>
          ),
        },
        {
          id: 'outcome-metric-card', title: '[AX] Outcome Metric Card', description: 'Figma node 229:17676. Composite card with SectionHeader, 3-column MetricGroup (value + unit + label + trend arrow), vertical LD Dividers, and full-width primary Button.',
          preview: (
            <OutcomeMetricCard
              title="Outcome metrics"
              metrics={[
                { value: '52.3', valueUnit: 'k', label: 'Your team sales', timescope: '23m ago', trendValue: '4.5', trendUnit: '%', trendDirection: 'up', trendSentiment: 'positive' },
                { value: '97.3', valueUnit: '%', label: 'FTPR', timescope: '7h ago', trendValue: '2.2', trendUnit: '%', trendDirection: 'up', trendSentiment: 'positive' },
                { value: '17', label: 'Nil picks', timescope: '22m ago', trendValue: '28', trendDirection: 'down', trendSentiment: 'positive' },
              ]}
              buttonLabel="View all outcomes"
            />
          ),
        },
        {
          id: 'team-metric-card', title: '[AX] Team Metric Card', description: 'Figma node 229:17677. Navigable card with AttributeSmall (facility icon + store label) and body summary text. Tapping navigates to detailed metrics.',
          preview: (
            <View style={{ gap: sp._150 }}>
              <TeamMetricCard
                attributeLabel="Store #100"
                message="Total Store sales are up 17.3% and this store is #2 in the market."
              />
              <TeamMetricCard
                attributeLabel="Store #247"
                message="On-shelf availability improved 4.2 points WoW. Top performer in region."
              />
            </View>
          ),
        },
      ],
    },
    {
      id: 'page-elements', title: 'Page Elements',
      entries: [
        {
          id: 'divider', title: 'Divider', description: 'Horizontal separator. Five thickness variants: hairline, thin, medium, thick, fat.',
          preview: (
            <View style={{ gap: sp._150 }}>
              {['hairline', 'thin', 'medium', 'thick', 'fat'].map(v => (
                <View key={v} style={{ flexDirection: 'row', alignItems: 'center', gap: sp._100 }}>
                  <Text style={{ fontSize: 12, color: c.gray120, width: 55 }}>{v}</Text>
                  <View style={{ flex: 1 }}><Divider variant={v} /></View>
                </View>
              ))}
            </View>
          ),
        },
        {
          id: 'tag', title: '[LD 3.5] Tag', description: 'Figma node 218:271738. 11 colors × 3 variants (primary, secondary, tertiary). From @livingdesign/react Tag component.',
          wide: true,
          preview: (() => {
            const colors: TagColor[] = ['warning', 'brand', 'positive', 'negative', 'info', 'edited', 'gray', 'cyan', 'orange', 'pink', 'yellow'];
            const variants: TagVariant[] = ['primary', 'secondary', 'tertiary'];
            return (
              <View style={{ gap: sp._150 }}>
                {variants.map(v => (
                  <View key={v}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100, textTransform: 'capitalize' }}>{v}</Text>
                    <View style={{ flexDirection: 'row', gap: sp._50, flexWrap: 'wrap' }}>
                      {colors.map(clr => (
                        <Tag key={`${clr}-${v}`} color={clr} variant={v}>Due today</Tag>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            );
          })(),
        },
      ],
    },
    {
      id: 'list', title: 'List Items',
      entries: [
        {
          id: 'action-list-chevron', title: 'ActionListItem', description: 'List row with chevron action, eyebrow text, description, and status tag slot.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <ActionListItem title="Approve timesheet" eyebrowText="ACTION REQUIRED" description="3 associates pending" actionType="chevron" statusTag={<Tag variant="warning">Urgent</Tag>} showDivider />
              <ActionListItem title="Submit schedule" description="Due tomorrow by 9 AM" actionType="chevron" />
            </View>
          ),
        },
        {
          id: 'action-list-insight', title: 'ActionListItem + Insight', description: 'List row with nested AI Insight composition slot.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <ActionListItem title="Safety checklist" eyebrowText="COMPLIANCE" actionType="chevron" statusTag={<Tag variant="info">In progress</Tag>}
                insight={<Insight message="You finished this 2 days early last month — great consistency." variant="intelligence-informed" />}
              />
            </View>
          ),
        },
        {
          id: 'action-list-foryou', title: '[MW] ActionListItem / For You', description: 'Figma nodes 195:284915, 195:285036, 195:285091, 195:285149. Four "For You" action list variants with real LD 3.5 attribute icons (Location, Clock, Tag, User), status tags, and info Alert.',
          wide: true,
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              {/* Card 1: Refrigeration alarm — Location + User icons, brand tag */}
              <ActionListItem
                title="High Temperature Alarm in Produce A2-2"
                eyebrowText="Refrigeration alarms"
                actionType="chevron"
                statusTag={<Tag variant="brand">Active alarm</Tag>}
                attributes={[
                  <Attribute icon={<LdLocationIcon color={c.gray160} size={16} />} text="Aisle A2-2" />,
                  <Attribute icon={<LdUserIcon16 color={c.gray160} size={16} />} text="Alex Carter" />,
                ]}
                buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
                showDivider
              />
              {/* Card 2: Stock Fresh TL+ — Clock + User icons */}
              <ActionListItem
                title="Stock D80 Service Deli"
                eyebrowText="Stock Fresh"
                actionType="chevron"
                attributes={[
                  <Attribute icon={<LdClockIcon16 color={c.gray160} size={16} />} text="25h (1,190 cases)" />,
                  <Attribute icon={<LdUserIcon16 color={c.gray160} size={16} />} text="Me, Jordan Taylor" />,
                ]}
                buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
                showDivider
              />
              {/* Card 3: Notes — Tag + User icons, gray "Due today" tag */}
              <ActionListItem
                title="Clean underneath produce bins"
                eyebrowText="Notes"
                actionType="chevron"
                statusTag={<Tag variant="neutral">Due today</Tag>}
                attributes={[
                  <Attribute icon={<LdTagIcon color={c.gray160} size={16} />} text="Daily tour" />,
                  <Attribute icon={<LdUserIcon16 color={c.gray160} size={16} />} text="Me, Jordan Taylor" />,
                ]}
                buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
                showDivider
              />
              {/* Card 4: Notes + Alert — Tag + User icons, info alert with action */}
              <ActionListItem
                title="Fix DSL labels in A24"
                eyebrowText="Notes"
                actionType="chevron"
                statusTag={<Tag variant="neutral">Due today</Tag>}
                attributes={[
                  <Attribute icon={<LdTagIcon color={c.gray160} size={16} />} text="Daily tour" />,
                  <Attribute icon={<LdUserIcon16 color={c.gray160} size={16} />} text="Me, Jordan Taylor" />,
                ]}
                alert={<LdAlert variant="info" actionButtonLabel="Action button">Prioritized by Emilee Nelson at 6:32am. Look to complete this soon as part of today's actions.</LdAlert>}
                buttonGroup={<LdButton variant="secondary" size="medium" isFullWidth>Get started</LdButton>}
              />
            </View>
          ),
        },
        {
          id: 'action-list-states', title: 'ActionListItem (States)', description: 'Disabled, loading, and no-action (read-only) states.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <ActionListItem title="Disabled" actionType="chevron" disabled showDivider />
              <ActionListItem title="Loading" isLoading showDivider />
              <ActionListItem title="Read-only" actionType="none" statusTag={<Tag variant="success">Auto</Tag>} />
            </View>
          ),
        },
        {
          id: 'goal-list-item', title: 'GoalListItem', description: 'Goal row with image thumbnail, title, chevron, and optional status tag.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <GoalListItem title="Complete CBL Training" statusTag={<Tag variant="info">In progress</Tag>} showDivider />
              <GoalListItem title="Safety Review" statusTag={<Tag variant="success">Done</Tag>} />
            </View>
          ),
        },
      ],
    },
    {
      id: 'messaging', title: 'Messaging & Insight',
      entries: [
        {
          id: 'insight-ai', title: '[AX] Insight (AI)', description: 'Figma node 19376:96628. Intelligence-informed variant — Blue 10 bg, sidekick logo (15×15), Body small (2-line max), optional full-width secondary Button. Matches allspark Insight.tsx.',
          preview: (
            <View style={{ gap: sp._200 }}>
              <Insight message="Data-based intelligence to support action." variant="intelligence-informed" />
              <Insight message="You're on track to hit your attendance goal. 3 more perfect shifts to go." variant="intelligence-informed" buttonTitle="View goals" onButtonPress={() => {}} />
            </View>
          ),
        },
        {
          id: 'insight-plain', title: '[AX] Insight (Plain)', description: 'Non-intelligent variant — Gray 10 bg, lightbulb icon (15×15), Body small (2-line max), optional full-width secondary Button.',
          preview: (
            <View style={{ gap: sp._200 }}>
              <Insight message="Your schedule for next week has been published." variant="non-intelligent" />
              <Insight message="You have 3 tasks due tomorrow. Plan ahead to stay on track." variant="non-intelligent" buttonTitle="View schedule" onButtonPress={() => {}} />
            </View>
          ),
        },
        {
          id: 'assistant-button', title: '[AX] Assistant Button', description: 'Figma node 18097:341823. Sidekick AI squiggly mascot FAB. Two states: Enabled (light blue #4DBCF5) and Pressed (bright blue #10A4EE). 56×56px. Tap to invoke AI assistant.',
          preview: (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp._400 }}>
              <View style={{ alignItems: 'center', gap: sp._100 }}>
                <AssistantButton onPress={() => {}} />
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace' }}>Enabled</Text>
              </View>
              <View style={{ alignItems: 'center', gap: sp._100 }}>
                <Image source={{ uri: squigglyPressedUri }} style={{ width: 56, height: 56 }} />
                <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace' }}>Pressed</Text>
              </View>
            </View>
          ),
        },
      ],
    },
    {
      id: 'overlays', title: 'Overlays & Sheets',
      entries: [
        {
          id: 'bottom-sheet', title: '[LD 3.5] BottomSheet', description: 'Figma node 9541:2212. Slides up from bottom with scrim overlay, 20px top border-radius, swipe-to-dismiss, close X button, title, scrollable content, and actions slot. From @walmart/gtp-shared-components-3.',
          wide: true,
          preview: (() => {
            const BSDemo = () => {
              const [open1, setOpen1] = React.useState(false);
              const [open2, setOpen2] = React.useState(false);
              return (
                <View style={{ gap: sp._150 }}>
                  {/* Trigger buttons */}
                  <TouchableOpacity onPress={() => setOpen1(true)} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 10, alignItems: 'center' }}>
                    <Text style={{ color: c.white, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open BottomSheet (with title)</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setOpen2(true)} style={{ backgroundColor: c.white, borderRadius: 1000, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: c.gray160 }}>
                    <Text style={{ color: c.gray160, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open BottomSheet (with handle)</Text>
                  </TouchableOpacity>

                  {/* Static preview of sheet anatomy */}
                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20, marginTop: 8 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>Anatomy (static preview)</Text>
                    <View style={{
                      backgroundColor: c.white,
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 20,
                      paddingTop: 8,
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: -2 },
                      shadowOpacity: 0.15,
                      shadowRadius: 4,
                    }}>
                      {/* Close handle */}
                      <View style={{ alignSelf: 'center', height: 4, width: 32, backgroundColor: '#c1c2c3', borderRadius: 4, marginBottom: 8 }} />
                      {/* Header */}
                      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8 }}>
                        <View style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
                          <Image source={{ uri: closeIconUri }} style={{ width: 16, height: 16 }} />
                        </View>
                        <Text style={{ flex: 1, fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, paddingLeft: 8, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Confirmation</Text>
                      </View>
                      {/* Content */}
                      <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
                        <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Are you sure you want to clock out? Your shift ends in 2 hours.</Text>
                      </View>
                      {/* Actions */}
                      <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 16 }}>
                        <TouchableOpacity style={{ flex: 1, borderRadius: 1000, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: c.gray160, backgroundColor: c.white }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={{ flex: 1, borderRadius: 1000, paddingVertical: 12, alignItems: 'center', backgroundColor: '#0053e2' }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Clock out</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>

                  {/* Live bottom sheet 1: with title */}
                  <BottomSheet isOpen={open1} onClose={() => setOpen1(false)} title="Confirmation" showCloseHandle>
                    <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', marginBottom: 8 }}>
                      Are you sure you want to clock out? Your shift ends in 2 hours.
                    </Text>
                  </BottomSheet>

                  {/* Live bottom sheet 2: with close handle, no title */}
                  <BottomSheet isOpen={open2} onClose={() => setOpen2(false)} showCloseHandle hideCloseIcon
                    actions={
                      <View style={{ flexDirection: 'row', gap: 8 }}>
                        <TouchableOpacity onPress={() => setOpen2(false)} style={{ flex: 1, borderRadius: 1000, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: c.gray160, backgroundColor: c.white }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setOpen2(false)} style={{ flex: 1, borderRadius: 1000, paddingVertical: 12, alignItems: 'center', backgroundColor: '#0053e2' }}>
                          <Text style={{ fontSize: 16, fontWeight: '700', color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Confirm</Text>
                        </TouchableOpacity>
                      </View>
                    }
                  >
                    <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', marginBottom: 8 }}>End meal break?</Text>
                    <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>
                      Your meal break has been 28 minutes. Ending now will resume your clocked-in shift.
                    </Text>
                  </BottomSheet>
                </View>
              );
            };
            return <BSDemo />;
          })(),
        },
        {
          id: 'core-bottom-sheet-store', title: '[MW] Core Bottom Sheet / Your Store', description: 'Figma node 24587:57152. LD BottomSheet with title "Your store", map placeholder, store details (facility icon + bold name + address), Directions link (external), divider, store number TextField, and Update button.',
          wide: true,
          preview: (() => {
            const StoreSheetDemo = () => {
              const [open, setOpen] = React.useState(false);
              return (
                <View style={{ gap: sp._150 }}>
                  <TouchableOpacity onPress={() => setOpen(true)} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 10, alignItems: 'center' }}>
                    <Text style={{ color: c.white, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open "Your Store" sheet</Text>
                  </TouchableOpacity>

                  {/* Static preview */}
                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>Your Store (static preview)</Text>
                    <View style={{
                      backgroundColor: c.white,
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 20,
                      paddingTop: 8,
                    }}>
                      {/* Header */}
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 8, position: 'relative' }}>
                        <Text style={{ fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, textAlign: 'center', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Your store</Text>
                        <TouchableOpacity style={{ position: 'absolute', right: 16, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
                          <Image source={{ uri: closeIconUri }} style={{ width: 16, height: 16 }} />
                        </TouchableOpacity>
                      </View>

                      {/* Map placeholder */}
                      <View style={{ height: 160, backgroundColor: '#e9f1fe', marginHorizontal: 16, borderRadius: 8, marginTop: 8, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 1, opacity: 0.3 }}>
                          {Array.from({ length: 80 }).map((_, i) => (
                            <View key={i} style={{ width: 20, height: 20, backgroundColor: i % 7 === 0 ? '#a9ddf7' : i % 11 === 0 ? '#c9dcfd' : '#ddf1fc' }} />
                          ))}
                        </View>
                        <View style={{ position: 'absolute', alignItems: 'center', justifyContent: 'center' }}>
                          <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#ffc220', alignItems: 'center', justifyContent: 'center' }}>
                            <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                          </View>
                        </View>
                      </View>

                      {/* Store details */}
                      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 }}>
                        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
                          {/* Facility icon in yellow circle */}
                          <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#ffc220', alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>
                            <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                          </View>
                          <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Dallas Supercenter 972</Text>
                            <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>6360 Lake Worth Blvd</Text>
                            <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Lake Worth, TX 76135</Text>
                          </View>
                          {/* Directions link */}
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: 4 }}>
                            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray160, textDecorationLine: 'underline', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Directions</Text>
                            <Text style={{ fontSize: 12, color: c.gray160 }}>↗</Text>
                          </View>
                        </View>
                      </View>

                      {/* Divider */}
                      <View style={{ height: 1, backgroundColor: '#e3e4e5', marginHorizontal: 0 }} />

                      {/* Update store section */}
                      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, gap: 12 }}>
                        <Text style={{ fontSize: 14, fontWeight: '700', lineHeight: 20, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Need to update your store location?</Text>
                        {/* TextField */}
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                          <View style={{
                            flex: 1,
                            flexDirection: 'row',
                            alignItems: 'center',
                            borderWidth: 1,
                            borderColor: '#abacad',
                            borderRadius: 8,
                            paddingHorizontal: 12,
                            height: 48,
                            gap: 8,
                          }}>
                            <Image source={{ uri: facilityIconUri }} style={{ width: 20, height: 20, opacity: 0.5 }} />
                            <Text style={{ fontSize: 16, lineHeight: 24, color: '#abacad', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Enter store number</Text>
                          </View>
                          {/* Update button (disabled state) */}
                          <TouchableOpacity style={{
                            backgroundColor: c.white,
                            borderWidth: 1,
                            borderColor: '#abacad',
                            borderRadius: 1000,
                            paddingVertical: 10,
                            paddingHorizontal: 24,
                            opacity: 0.5,
                          }}>
                            <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: '#abacad', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Update</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Live bottom sheet */}
                  <BottomSheet isOpen={open} onClose={() => setOpen(false)} title="Your store">
                    {/* Map placeholder */}
                    <View style={{ height: 140, backgroundColor: '#e9f1fe', borderRadius: 8, marginBottom: 16, alignItems: 'center', justifyContent: 'center' }}>
                      <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#ffc220', alignItems: 'center', justifyContent: 'center' }}>
                        <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                      </View>
                    </View>
                    {/* Store info */}
                    <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                      <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#ffc220', alignItems: 'center', justifyContent: 'center' }}>
                        <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Dallas Supercenter 972</Text>
                        <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>6360 Lake Worth Blvd{'\n'}Lake Worth, TX 76135</Text>
                      </View>
                    </View>
                    <View style={{ height: 1, backgroundColor: '#e3e4e5', marginBottom: 16 }} />
                    <Text style={{ fontSize: 14, fontWeight: '700', lineHeight: 20, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', marginBottom: 12 }}>Need to update your store location?</Text>
                  </BottomSheet>
                </View>
              );
            };
            return <StoreSheetDemo />;
          })(),
        },
        {
          id: 'success-bottom-sheet', title: '[MW] Success Bottom Sheet', description: 'Figma node 24251:31267. Two variants — "1st shift" (simple: confetti + title + subtitle + primary button) and "3rd shift" (confetti + "Up next" goal card + View details button + link). Confetti: colorful geometric shapes at 50% opacity.',
          wide: true,
          preview: (() => {
            const SuccessSheetDemo = () => {
              const [open1st, setOpen1st] = React.useState(false);
              const [open3rd, setOpen3rd] = React.useState(false);
              return (
                <View style={{ gap: sp._150 }}>
                  {/* Trigger buttons */}
                  <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
                    <TouchableOpacity onPress={() => setOpen1st(true)} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 10, paddingHorizontal: 24, alignItems: 'center' }}>
                      <Text style={{ color: c.white, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open "1st shift" variant</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setOpen3rd(true)} style={{ backgroundColor: c.white, borderRadius: 1000, paddingVertical: 10, paddingHorizontal: 24, alignItems: 'center', borderWidth: 1, borderColor: c.gray160 }}>
                      <Text style={{ color: c.gray160, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open "3rd shift" variant</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Static previews — side by side */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginTop: 8 }}>
                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>1st shift — simple (static)</Text>
                    <SuccessBottomSheetContent variant="1st shift" />
                  </View>

                  <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
                    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>3rd shift — with "Up next" card (static)</Text>
                    <SuccessBottomSheetContent
                      variant="3rd shift"
                      upNextGoal={{
                        category: 'Stock grocery',
                        title: 'Stock D4 Paper Goods',
                        timeEstimate: '2h 33m (224 cases)',
                        assignee: 'Me',
                      }}
                    />
                  </View>
                  </div>

                  {/* Live bottom sheets */}
                  <BottomSheet isOpen={open1st} onClose={() => setOpen1st(false)} hideCloseIcon>
                    <SuccessBottomSheetContent
                      variant="1st shift"
                      onClose={() => setOpen1st(false)}
                      onButtonPress={() => setOpen1st(false)}
                    />
                  </BottomSheet>

                  <BottomSheet isOpen={open3rd} onClose={() => setOpen3rd(false)} hideCloseIcon>
                    <SuccessBottomSheetContent
                      variant="3rd shift"
                      onClose={() => setOpen3rd(false)}
                      onViewDetails={() => setOpen3rd(false)}
                      onBackToActions={() => setOpen3rd(false)}
                      upNextGoal={{
                        category: 'Stock grocery',
                        title: 'Stock D4 Paper Goods',
                        timeEstimate: '2h 33m (224 cases)',
                        assignee: 'Me',
                      }}
                    />
                  </BottomSheet>
                </View>
              );
            };
            return <SuccessSheetDemo />;
          })(),
        },
      ],
    },
    {
      id: 'states', title: 'Empty & Loading States',
      entries: [
        {
          id: 'clocked-out', title: 'ClockedOut', description: 'Full-screen empty state for clocked-out associates.',
          preview: <View style={{ height: 180 }}><ClockedOut title="You're Clocked Out" subtitle="Clock in to access your tasks" /></View>,
        },
        {
          id: 'skeleton', title: 'ListItemSkeleton', description: 'Animated skeleton placeholder. Configurable line count.',
          preview: (
            <View style={{ backgroundColor: c.white, borderRadius: rad.card }}>
              <ListItemSkeleton lineCount={2} />
              <View style={{ height: 1, backgroundColor: c.gray20 }} />
              <ListItemSkeleton lineCount={3} />
              <View style={{ height: 1, backgroundColor: c.gray20 }} />
              <ListItemSkeleton lineCount={1} />
            </View>
          ),
        },
      ],
    },
    {
      id: 'icons', title: 'Icons',
      entries: [
        {
          id: 'icon-gallery', title: 'Living Design Icons', description: 'SVG icons matching @walmart/gtp-shared-icons. Accepts color + size props.',
          preview: (
            <View style={{ gap: sp._200 }}>
              <View style={{ flexDirection: 'row', gap: sp._200, alignItems: 'center', flexWrap: 'wrap' }}>
                <HomeIcon color={c.gray160} size={24} />
                <CalendarIcon color={c.gray160} size={24} />
                <CheckCircleIcon color={c.success} size={24} />
                <CheckCircleFillIcon color={c.success} size={24} />
                <GridIcon color={c.gray160} size={24} />
                <UserIcon color={c.gray160} size={24} />
                <BellIcon color={c.warning} size={24} />
                <ClockIcon color={c.blue100} size={24} />
                <StarIcon color={c.spark100} size={24} />
                <StarFillIcon color={c.spark100} size={24} />
                <MenuIcon color={c.gray160} size={24} />
                <ArrowRightIcon color={c.gray160} size={24} />
              </View>
              <View style={{ flexDirection: 'row', gap: sp._200, alignItems: 'flex-end' }}>
                <HomeIcon color={c.blue100} size={16} />
                <HomeIcon color={c.blue100} size={24} />
                <HomeIcon color={c.blue100} size={32} />
                <Text style={{ fontSize: 12, color: c.gray120, marginLeft: sp._100 }}>16 / 24 / 32</Text>
              </View>
            </View>
          ),
        },
      ],
    },
  ];
};


// =============================================================================
// MAIN SCREEN — DESKTOP LAYOUT
// =============================================================================

interface CurrentScreenProps {
  activePage?: 'colors' | 'components' | 'icons' | 'illustrations' | 'screens' | 'typography';
  onNavigate?: (page: 'colors' | 'components' | 'icons' | 'illustrations' | 'screens' | 'typography') => void;
}

export const CurrentScreen: React.FC<CurrentScreenProps> = ({
  activePage = 'components',
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [colorSearchQuery, setColorSearchQuery] = useState('');
  const [iconSearchQuery, setIconSearchQuery] = useState('');
  const [illustSearchQuery, setIllustSearchQuery] = useState('');
  const [illustSection, setIllustSection] = useState<IllustrationSectionId | null>(null);
  const [iconSet, setIconSet] = useState<'ld' | 'ax'>('ld');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const sections = useSections();

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalComponents = sections.reduce((sum, s) => sum + s.entries.length, 0);

  // Filter entries by search
  const filteredSections = searchQuery
    ? sections.map(s => ({
        ...s,
        entries: s.entries.filter(e =>
          e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.description.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter(s => s.entries.length > 0)
    : sections;

  // When embedded in the new App layout (no onNavigate), we only show the component
  // sub-nav sidebar (search + sections). When standalone, we show the full sidebar.
  const isEmbedded = !onNavigate;

  return (
    <div style={{ display: 'flex', minHeight: isEmbedded ? 'auto' : '100vh', fontFamily: 'EverydaySans, -apple-system, sans-serif' }}>

      {/* ── SIDEBAR ───────────────────────────────────────────────── */}
      {activePage === 'components' && !isEmbedded && (
      <div style={{
        width: 240, flexShrink: 0, borderRight: `1px solid ${c.gray20}`,
        position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
        display: 'flex', flexDirection: 'column', backgroundColor: c.white,
      }}>
        {/* Logo — only shown in standalone mode */}
        {!isEmbedded && (
        <div style={{ padding: '28px 24px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, backgroundColor: c.blue100,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: c.white, fontWeight: 700, fontSize: 14,
            }}>AX</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: c.navy, lineHeight: '1.2' }}>AX Components</div>
              <div style={{ fontSize: 11, color: c.gray120, lineHeight: '1.3' }}>PORTABLE KIT</div>
            </div>
          </div>
        </div>
        )}

        {/* ── Page Nav — only shown in standalone mode ── */}
        {onNavigate && (
          <div style={{ padding: '0 12px 16px', display: 'flex', flexDirection: 'column', gap: 2 }}>
            {([
              { key: 'colors' as const, label: `Colors (${TOTAL_TOKENS})`, icon: 'M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9zM5 12c-.83 0-1.5-.67-1.5-1.5S4.17 9 5 9s1.5.67 1.5 1.5S5.83 12 5 12zm3-4c-.83 0-1.5-.67-1.5-1.5S7.17 5 8 5s1.5.67 1.5 1.5S8.83 8 8 8zm4 0c-.83 0-1.5-.67-1.5-1.5S11.17 5 12 5s1.5.67 1.5 1.5S12.83 8 12 8zm4 4c-.83 0-1.5-.67-1.5-1.5S15.17 9 16 9s1.5.67 1.5 1.5S16.83 12 16 12z' },
              { key: 'typography' as const, label: 'Typography', icon: 'M9.93 13.5h4.14L12 7.98 9.93 13.5zM20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-4.05 16.5l-1.14-3H9.17l-1.12 3H5.96l5.11-13h1.86l5.11 13h-2.09z' },
              { key: 'icons' as const, label: `Icons (${ICON_COUNT + AX_ICON_COUNT})`, icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' },
              { key: 'illustrations' as const, label: `Illustrations (${TOTAL_ILLUSTRATION_COUNT})`, icon: 'M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z' },
              { key: 'components' as const, label: 'Components', icon: 'M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z' },
              { key: 'screens' as const, label: `Cookbook (${SCREEN_COUNT})`, icon: 'M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z' },
            ] as const).map(tab => {
              const isActive = activePage === tab.key;
              return (
                <div
                  key={tab.key}
                  onClick={() => onNavigate(tab.key)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 12px', borderRadius: 8,
                    cursor: 'pointer', transition: 'all 0.15s',
                    backgroundColor: isActive ? c.blue5 : 'transparent',
                    borderLeft: isActive ? `3px solid ${c.blue100}` : '3px solid transparent',
                  }}
                  onMouseEnter={(e: any) => { if (!isActive) { e.currentTarget.style.backgroundColor = c.gray5; } }}
                  onMouseLeave={(e: any) => { if (!isActive) { e.currentTarget.style.backgroundColor = 'transparent'; } }}
                >
                  <SvgIcon d={tab.icon} color={isActive ? c.blue100 : c.gray100} size={20} />
                  <span style={{
                    fontSize: 14, fontWeight: isActive ? 700 : 500,
                    color: isActive ? c.blue100 : c.gray120,
                    fontFamily: 'inherit',
                  }}>
                    {tab.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Search + Nav Sections (components page only) */}
        {activePage === 'components' && (
          <>
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                backgroundColor: c.gray5, borderRadius: rad.card, padding: '8px 12px',
                border: `1px solid ${c.gray20}`,
              }}>
                <SearchSvg color={c.gray100} size={16} />
                <input
                  type="text"
                  placeholder="Search components..."
                  value={searchQuery}
                  onChange={(e: any) => setSearchQuery(e.target.value)}
                  style={{
                    border: 'none', background: 'none', outline: 'none', flex: 1,
                    fontSize: 13, color: c.gray160, fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>

            {/* Nav Sections */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 24px' }}>
              {sections.map(section => {
                const isExpanded = expandedSections[section.id] !== false; // default open
                return (
                  <div key={section.id}>
                    <div
                      onClick={() => toggleSection(section.id)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '10px 20px', cursor: 'pointer', userSelect: 'none',
                      }}
                    >
                      <span style={{ fontSize: 12, fontWeight: 700, color: c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {section.title}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{
                          fontSize: 11, fontWeight: 700, color: c.blue100,
                          backgroundColor: c.blue10, borderRadius: rad.pill,
                          padding: '1px 7px', lineHeight: '18px',
                        }}>{section.entries.length}</span>
                        <span style={{ fontSize: 12, color: c.gray100, transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s' }}>⌄</span>
                      </div>
                    </div>
                    {isExpanded && section.entries.map(entry => (
                      <div
                        key={entry.id}
                        onClick={() => scrollToSection(entry.id)}
                        style={{
                          padding: '7px 20px 7px 32px', cursor: 'pointer',
                          fontSize: 14, color: c.gray120, lineHeight: '1.4',
                        }}
                        onMouseEnter={(e: any) => { e.currentTarget.style.color = c.blue100; e.currentTarget.style.backgroundColor = c.blue5; }}
                        onMouseLeave={(e: any) => { e.currentTarget.style.color = c.gray120; e.currentTarget.style.backgroundColor = 'transparent'; }}
                      >
                        {entry.title}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Colors page — search + palette nav */}
        {activePage === 'colors' && (
          <>
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                backgroundColor: c.gray5, borderRadius: rad.card, padding: '8px 12px',
                border: `1px solid ${c.gray20}`,
              }}>
                <SearchSvg color={c.gray100} size={16} />
                <input
                  type="text"
                  placeholder="Search colors..."
                  value={colorSearchQuery}
                  onChange={(e: any) => setColorSearchQuery(e.target.value)}
                  style={{
                    border: 'none', background: 'none', outline: 'none', flex: 1,
                    fontSize: 13, color: c.gray160, fontFamily: 'inherit',
                  }}
                />
                {colorSearchQuery && (
                  <div
                    onClick={() => setColorSearchQuery('')}
                    style={{ cursor: 'pointer', fontSize: 14, color: c.gray100, lineHeight: 1 }}
                  >✕</div>
                )}
              </div>
            </div>

            {/* Palette nav list */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 24px' }}>
              <div style={{ padding: '10px 20px' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  PALETTES
                </span>
              </div>
              {PALETTES.map(palette => (
                <div
                  key={palette.name}
                  onClick={() => { setColorSearchQuery(palette.name.toLowerCase()); }}
                  style={{
                    padding: '8px 20px 8px 32px', cursor: 'pointer',
                    fontSize: 14, color: c.gray120, lineHeight: '1.4',
                    display: 'flex', alignItems: 'center', gap: 10,
                  }}
                  onMouseEnter={(e: any) => { e.currentTarget.style.color = c.blue100; e.currentTarget.style.backgroundColor = c.blue5; }}
                  onMouseLeave={(e: any) => { e.currentTarget.style.color = c.gray120; e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <div style={{
                    width: 14, height: 14, borderRadius: 3,
                    backgroundColor: palette.steps[Math.floor(palette.steps.length / 2)].hex,
                    border: '1px solid rgba(0,0,0,0.08)',
                    flexShrink: 0,
                  }} />
                  {palette.name}
                  <span style={{ fontSize: 11, color: c.gray100, marginLeft: 'auto' }}>{palette.steps.length}</span>
                </div>
              ))}

              {/* Special */}
              <div style={{ padding: '16px 20px 10px' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  SPECIAL
                </span>
              </div>
              {['Black', 'White', 'Magic'].map(name => (
                <div
                  key={name}
                  onClick={() => { setColorSearchQuery(name.toLowerCase()); }}
                  style={{
                    padding: '8px 20px 8px 32px', cursor: 'pointer',
                    fontSize: 14, color: c.gray120, lineHeight: '1.4',
                  }}
                  onMouseEnter={(e: any) => { e.currentTarget.style.color = c.blue100; e.currentTarget.style.backgroundColor = c.blue5; }}
                  onMouseLeave={(e: any) => { e.currentTarget.style.color = c.gray120; e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  {name}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Icons page — search + collapsible LD/AX sections */}
        {activePage === 'icons' && (
          <>
            {/* Search */}
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                backgroundColor: c.gray5, borderRadius: rad.card, padding: '8px 12px',
                border: `1px solid ${c.gray20}`,
              }}>
                <SearchSvg color={c.gray100} size={16} />
                <input
                  type="text"
                  placeholder="Search icons..."
                  value={iconSearchQuery}
                  onChange={(e: any) => setIconSearchQuery(e.target.value)}
                  style={{
                    border: 'none', background: 'none', outline: 'none', flex: 1,
                    fontSize: 13, color: c.gray160, fontFamily: 'inherit',
                  }}
                />
                {iconSearchQuery && (
                  <div
                    onClick={() => setIconSearchQuery('')}
                    style={{ cursor: 'pointer', fontSize: 14, color: c.gray100, lineHeight: 1 }}
                  >✕</div>
                )}
              </div>
            </div>

            {/* LD / AX collapsible sections — matches components sidebar pattern */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 24px' }}>
              {([
                { key: 'ld' as const, title: 'Living Design', count: ICON_COUNT },
                { key: 'ax' as const, title: 'AX Icons', count: AX_ICON_COUNT },
              ]).map(section => {
                const isActive = iconSet === section.key;
                return (
                  <div key={section.key}>
                    <div
                      onClick={() => { setIconSet(section.key); setIconSearchQuery(''); }}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '10px 20px', cursor: 'pointer', userSelect: 'none',
                        backgroundColor: isActive ? c.blue5 : 'transparent',
                      }}
                      onMouseEnter={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = c.gray5; }}
                      onMouseLeave={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      <span style={{ fontSize: 12, fontWeight: 700, color: isActive ? c.blue100 : c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {section.title}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{
                          fontSize: 11, fontWeight: 700, color: c.blue100,
                          backgroundColor: c.blue10, borderRadius: rad.pill,
                          padding: '1px 7px', lineHeight: '18px',
                        }}>{section.count}</span>
                        <span style={{ fontSize: 12, color: c.gray100, transform: isActive ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s' }}>⌄</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Search + Nav — Illustrations page */}
        {activePage === 'illustrations' && (
          <>
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                backgroundColor: c.gray5, borderRadius: rad.card, padding: '8px 12px',
                border: `1px solid ${c.gray20}`,
              }}>
                <SearchSvg color={c.gray100} size={16} />
                <input
                  type="text"
                  placeholder="Search illustrations..."
                  value={illustSearchQuery}
                  onChange={(e: any) => setIllustSearchQuery(e.target.value)}
                  style={{
                    border: 'none', background: 'none', outline: 'none', flex: 1,
                    fontSize: 13, color: c.gray160, fontFamily: 'inherit',
                  }}
                />
                {illustSearchQuery && (
                  <div
                    onClick={() => setIllustSearchQuery('')}
                    style={{ cursor: 'pointer', fontSize: 14, color: c.gray100, lineHeight: 1 }}
                  >✕</div>
                )}
              </div>
            </div>

            {/* Illustration category sections */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 0 24px' }}>
              {/* Show All option */}
              <div
                onClick={() => setIllustSection(null)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 20px', cursor: 'pointer', userSelect: 'none',
                  backgroundColor: illustSection === null ? c.blue5 : 'transparent',
                }}
                onMouseEnter={(e: any) => { if (illustSection !== null) e.currentTarget.style.backgroundColor = c.gray5; }}
                onMouseLeave={(e: any) => { if (illustSection !== null) e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: illustSection === null ? c.blue100 : c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  All Illustrations
                </span>
                <span style={{
                  fontSize: 11, fontWeight: 700, color: c.blue100,
                  backgroundColor: c.blue10, borderRadius: rad.pill,
                  padding: '1px 7px', lineHeight: '18px',
                }}>{TOTAL_ILLUSTRATION_COUNT}</span>
              </div>

              {ILLUSTRATION_SECTIONS.map(section => {
                const isActive = illustSection === section.id;
                return (
                  <div key={section.id}>
                    <div
                      onClick={() => {
                        setIllustSection(isActive ? null : section.id);
                        sectionRefs.current[section.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '10px 20px', cursor: 'pointer', userSelect: 'none',
                        backgroundColor: isActive ? c.blue5 : 'transparent',
                      }}
                      onMouseEnter={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = c.gray5; }}
                      onMouseLeave={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      <span style={{ fontSize: 12, fontWeight: 700, color: isActive ? c.blue100 : c.gray160, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {section.title}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{
                          fontSize: 11, fontWeight: 700, color: c.blue100,
                          backgroundColor: c.blue10, borderRadius: rad.pill,
                          padding: '1px 7px', lineHeight: '18px',
                        }}>{section.count}</span>
                        <span style={{ fontSize: 12, color: c.gray100, transform: isActive ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s' }}>⌄</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Footer — only in standalone mode */}
        {!isEmbedded && (
        <div style={{ padding: '16px 20px', borderTop: `1px solid ${c.gray20}` }}>
          <div style={{ fontSize: 11, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Walmart · AI + Product + Design</div>
          <div style={{ fontSize: 10, color: c.gray40, marginTop: 2, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Version 2.0 · Port 3205</div>
        </div>
        )}
      </div>
      )}

      {/* ── MAIN CONTENT ──────────────────────────────────────────── */}
      <div style={{ flex: 1, overflowY: 'auto', backgroundColor: c.white }}>

        {activePage === 'colors' ? (
          /* Colors Page */
          <ColorsShowcase searchQuery={colorSearchQuery} onSearchChange={setColorSearchQuery} />
        ) : activePage === 'components' ? (
          <>
            {/* Page Header */}
            <div style={{ padding: '48px 48px 24px' }}>
              <div style={{ fontSize: 38, fontWeight: 700, color: c.gray160, lineHeight: '1.2', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>
                AX Components
              </div>
              <p style={{ fontSize: 16, color: c.gray120, marginTop: 8, maxWidth: 700, lineHeight: '1.6', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>
                A portable kit of MyWalmart AX components from <code style={{ fontSize: 14, backgroundColor: c.gray10, padding: '2px 6px', borderRadius: 4 }}>@walmart/ax-components</code> and Living Design icons.
                Each component follows the Living Design specification with proper accessibility, semantic tokens, and responsive behavior.
              </p>
            </div>

            {/* Sections */}
            {filteredSections.map(section => (
              <div key={section.id} id={section.id} style={{ maxWidth: 1400 }}>

                {/* Section Divider — title + badge + line */}
                <div
                  ref={(el: any) => { sectionRefs.current[section.id] = el; }}
                  style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '48px 48px 24px' }}
                >
                  <span style={{ fontSize: 20, fontWeight: 700, color: c.gray160, whiteSpace: 'nowrap' }}>{section.title}</span>
                  <span style={{
                    fontSize: 12, fontWeight: 700, color: c.blue100,
                    backgroundColor: c.blue10, borderRadius: rad.pill,
                    padding: '2px 10px', lineHeight: '20px',
                  }}>{section.entries.length}</span>
                  <div style={{ flex: 1, height: 1, backgroundColor: c.gray20 }} />
                </div>

                {/* Card Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: 24,
                  padding: '0 48px',
                }}>
                  {section.entries.map(entry => (
                    <div
                      key={entry.id}
                      ref={(el: any) => { sectionRefs.current[entry.id] = el; }}
                      style={{
                        display: 'flex', flexDirection: 'column',
                        backgroundColor: c.white, borderRadius: 8,
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                        overflow: 'hidden', transition: 'box-shadow 0.2s, transform 0.2s',
                        cursor: 'default',
                        ...(entry.wide ? { gridColumn: '1 / -1' } : {}),
                      }}
                      onMouseEnter={(e: any) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                      onMouseLeave={(e: any) => { e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                      {/* Preview Area */}
                      <div style={{
                        padding: 24, backgroundColor: '#F7F7F8',
                        borderBottom: `1px solid ${c.gray20}`,
                        minHeight: 80, display: 'flex', alignItems: 'stretch',
                      }}>
                        <div style={{ width: '100%' }}>{entry.preview}</div>
                      </div>
                      {/* Label Area */}
                      <div style={{ padding: '16px 24px' }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: c.gray160, marginBottom: 4, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{entry.title}</div>
                        <div style={{ fontSize: 13, color: c.gray120, lineHeight: '1.5', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{entry.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Footer spacer */}
            <div style={{ height: 80 }} />
          </>
        ) : activePage === 'icons' ? (
          /* Icons Page */
          <LdIconShowcase searchQuery={iconSearchQuery} onSearchChange={setIconSearchQuery} iconSet={iconSet} onIconSetChange={setIconSet} />
        ) : activePage === 'screens' ? (
          /* Screens Page */
          <ScreensShowcase />
        ) : activePage === 'typography' ? (
          /* Typography Page */
          <TypographyShowcase />
        ) : (
          /* Illustrations Page */
          <IllustrationShowcase searchQuery={illustSearchQuery} onSearchChange={setIllustSearchQuery} activeSection={illustSection} sectionRefs={sectionRefs} />
        )}

      </div>
    </div>
  );
};
