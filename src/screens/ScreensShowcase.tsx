/**
 * Screens Showcase — Full composed screens demonstrating how AX & LD components,
 * icons, colors, and illustrations come together into real app experiences.
 *
 * Production imports:
 *   import { Header, ActionListItem, BottomNav, ClockingWidget, Insight, Metric } from '@walmart/ax-components';
 *   import { Button, Body, Heading, Tag, Divider } from '@walmart/gtp-shared-components-3';
 */

import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

// ── Real components from the showcase ──────────────────────────────────────────
import { AxAppHeader, AssociateAvatar } from './AxAppHeader';
import { ClockingWidget } from '../components/ClockingWidget';
import { StepScenario } from '../sandbox/scenarios/StepScenario';
import { TEAM_ILLUSTRATION_SVGS } from './teamIllustrationData';
import { GOAL_ILLUSTRATION_SVGS } from './goalIllustrationData';
// ── Prefab components — used in ForYouScreen for 1:1 match with component library ──
import {
  ActionListItem as PrefabActionListItem,
  Attribute as PrefabAttribute,
  Insight as PrefabInsight,
  LdButton as PrefabLdButton,
  Tag as PrefabTag,
  LdLocationIcon,
  LdUserIcon16,
  LdClockIcon16,
} from '../components';

// =============================================================================
// DESIGN TOKENS
// =============================================================================

const c = {
  white: '#ffffff',
  black: '#000000',
  blue5: '#f0f5ff',
  blue10: '#e9f1fe',
  blue100: '#0053E2',
  blue130: '#004f9a',
  navy: '#001E60',
  green100: '#2a8703',
  greenDot: '#6DD400',
  greenDotStroke: '#1D5F02',
  gray5: '#f8f8f8',
  gray10: '#f1f1f2',
  gray20: '#e6e7e8',
  gray40: '#c4c5c7',
  gray80: '#888b8d',
  gray100: '#74767c',
  gray120: '#46474a',
  gray140: '#2e2f32',
  gray160: '#2e2f32',
};

const sp = { _50: 4, _100: 8, _150: 12, _200: 16, _250: 20, _300: 24, _400: 32, _500: 40, _600: 48 };

const font = 'EverydaySans, system-ui, sans-serif';

// =============================================================================
// SVG ICON HELPERS
// =============================================================================

type IconProps = { color?: string; size?: number };

const AxSvgIcon: React.FC<IconProps & { d: string }> = ({ d, color = '#000', size = 24 }) => (
  <Image
    source={{ uri: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="${size}" height="${size}"><path d="${d}" fill="${color}"/></svg>`)}` }}
    style={{ width: size, height: size }}
  />
);

// =============================================================================
// ICON PATHS
// =============================================================================

// =============================================================================
// SIDEKICK ICONS (exact match from CurrentScreen.tsx)
// =============================================================================

// Sidekick logo — Insight component (gradient blue, 11×16)
const SIDEKICK_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="11" height="16" viewBox="0 0 10.88 16" fill="none"><path d="M2.383 15.32a2.32 2.32 0 010-3.281l6.562-6.562.984.984a3.281 3.281 0 010 4.594l-4.265 4.265a2.32 2.32 0 01-3.281 0z" fill="url(#a)"/><path d="M.951 9.538a3.281 3.281 0 010-4.593L5.217.68a2.32 2.32 0 013.28 0 2.32 2.32 0 010 3.281L1.936 10.522.951 9.538z" fill="url(#b)"/><defs><linearGradient id="a" x1="0" y1="8" x2="10.88" y2="8" gradientUnits="userSpaceOnUse"><stop stop-color="#0053E2"/><stop offset=".5" stop-color="#3D90EC"/><stop offset="1" stop-color="#79CDF6"/></linearGradient><linearGradient id="b" x1="0" y1="8" x2="10.88" y2="8" gradientUnits="userSpaceOnUse"><stop stop-color="#0053E2"/><stop offset=".5" stop-color="#3D90EC"/><stop offset="1" stop-color="#79CDF6"/></linearGradient></defs></svg>`;
const sidekickLogoUri = `data:image/svg+xml,${encodeURIComponent(SIDEKICK_LOGO_SVG)}`;

// Sidekick spark icon — ActionListItem title (gradient blue, 16×16)
const SIDEKICK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 10.88 16" fill="none"><defs><linearGradient id="a" x1="0" y1="8" x2="10.88" y2="8" gradientUnits="userSpaceOnUse"><stop stop-color="#0053E2"/><stop offset=".5" stop-color="#3D90EC"/><stop offset="1" stop-color="#79CDF6"/></linearGradient></defs><path d="M2.383 15.32a2.32 2.32 0 010-3.281l6.562-6.562.984.984a3.487 3.487 0 010 4.593l-4.265 4.266a2.32 2.32 0 01-3.281 0z" fill="url(#a)"/><path d="M.951 9.538A3.487 3.487 0 01.951 4.945L5.217.68a2.32 2.32 0 013.281 3.28L1.936 10.523.951 9.538z" fill="url(#a)"/></svg>`;
const sidekickUri = `data:image/svg+xml,${encodeURIComponent(SIDEKICK_SVG)}`;

// ChevronRight — LD 3.5 (10.5×18 viewBox)
const CHEVRON_RIGHT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 10.5 18" fill="none"><path d="M10.251 8.435A1.125 1.125 0 0110.251 9.565L1.038 18 0 16.869 8.596 9 0 1.131 1.038 0l9.213 8.435z" fill="#74767c"/></svg>`;
const chevronRightUri = `data:image/svg+xml,${encodeURIComponent(CHEVRON_RIGHT_SVG)}`;

// ChevronDown — LD 3.5 (white, for Team Switcher)
const CHEVRON_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 15.5L4.5 8L5.92 6.58L12 12.66L18.08 6.58L19.5 8L12 15.5Z" fill="white"/></svg>`;
const chevronDownUri = `data:image/svg+xml,${encodeURIComponent(CHEVRON_DOWN_SVG)}`;

// Facility icon — LD 3.5 (16×16, gray160)
const FACILITY_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 14V6.5L8 2l6 4.5V14H9.5V9.5h-3V14H2zm1-1h2.5v-4.5h5V13H13V7.1L8 3.35 3 7.1V13z" fill="#2e2f32"/></svg>`;
const facilityIconUri = `data:image/svg+xml,${encodeURIComponent(FACILITY_ICON_SVG)}`;

// =============================================================================
// [AX] TEAM SWITCHER
// =============================================================================
// Interactive: navy pill trigger opens "Update team" bottom sheet with
// search bar, team cards organized by category, Cancel/Apply footer.
// Production: TeamSwitcherFilter from @walmart/ax-components (allspark my-walmart-hub)

// Search icon (gray, 20×20)
const SEARCH_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16" fill="none"><path d="M11.5 10h-.79l-.28-.27a5.5 5.5 0 001.48-4.23C11.54 2.98 9.52 1 7 1S2.46 2.98 2.09 5.5A5.506 5.506 0 007 12c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l4 3.99L16.49 14l-4-3.99zm-4.5 0C5.01 10 3 7.99 3 6s2.01-4 4-4 4 2.01 4 4-2.01 4-4 4z" fill="#74767c"/></svg>`;
const searchIconUri = `data:image/svg+xml,${encodeURIComponent(SEARCH_ICON_SVG)}`;

// Close X icon (24×24)
const CLOSE_X_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" fill="#2e2f32"/></svg>`;
const closeXUri = `data:image/svg+xml,${encodeURIComponent(CLOSE_X_SVG)}`;

// Team categories — alphabetical, matching screenshot with "/" name format
const TS_TEAM_CATEGORIES: { category: string; teams: { name: string; illustrationKey: string }[] }[] = [
  { category: 'Asset Protection', teams: [
    { name: 'Asset Protection', illustrationKey: 'Asset Protection' },
  ]},
  { category: 'Digital', teams: [
    { name: 'Digital', illustrationKey: 'Digital' },
  ]},
  { category: 'Food & Consumables', teams: [
    { name: 'Deli/Bakery', illustrationKey: 'Deli & Bakery' },
    { name: 'Food/Consumables', illustrationKey: 'Food & Consumables' },
    { name: 'Health & Beauty', illustrationKey: 'Health & Beauty' },
    { name: 'Meat/Produce', illustrationKey: 'Placeholder' },
  ]},
  { category: 'Front End', teams: [
    { name: 'Front End', illustrationKey: 'Front End' },
  ]},
  { category: 'General Merchandise', teams: [
    { name: 'Apparel', illustrationKey: 'Apparel' },
    { name: 'Entertainment', illustrationKey: 'Entertainment' },
    { name: 'Hardlines', illustrationKey: 'Hardlines' },
    { name: 'Home', illustrationKey: 'Home' },
    { name: 'Seasonal', illustrationKey: 'Seasonal' },
  ]},
  { category: 'Stocking', teams: [
    { name: 'Stocking Day 1', illustrationKey: 'Stocking Day' },
    { name: 'Stocking Day 2', illustrationKey: 'Stocking Day' },
    { name: 'Stocking Overnight', illustrationKey: 'Stocking ON' },
  ]},
  { category: 'Total store', teams: [
    { name: 'Total Store', illustrationKey: 'Store' },
    { name: 'Food Store', illustrationKey: 'Store' },
    { name: 'Management', illustrationKey: 'Placeholder' },
  ]},
];

/** Team card row — rounded bordered card with illustration + name */
const TSTeamCard: React.FC<{ name: string; illustrationKey: string; selected?: boolean; onPress?: () => void }> = ({ name, illustrationKey, selected, onPress }) => {
  const imgUri = TEAM_ILLUSTRATION_SVGS[illustrationKey] || TEAM_ILLUSTRATION_SVGS['Placeholder'];
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={{
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingVertical: 12, paddingHorizontal: 16,
        borderRadius: 12, borderWidth: 1,
        borderColor: selected ? c.blue100 : c.gray20,
        backgroundColor: selected ? c.blue5 : c.white,
        marginBottom: 8,
      }}
    >
      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#C9DCFD', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <Image source={{ uri: imgUri }} style={{ width: 40, height: 40, borderRadius: 20 }} />
      </View>
      <Text style={{ flex: 1, fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: font }}>{name}</Text>
    </TouchableOpacity>
  );
};

/** Team Switcher pill trigger (renders inside ScrollView) */
const TeamSwitcherPill: React.FC<{
  teamName: string;
  illustrationKey: string;
  isOpen: boolean;
  onPress: () => void;
}> = ({ teamName, illustrationKey, isOpen, onPress }) => {
  const illustrationUri = TEAM_ILLUSTRATION_SVGS[illustrationKey] || TEAM_ILLUSTRATION_SVGS['Store'];
  return (
    <View style={{ backgroundColor: c.blue100, paddingHorizontal: 8, paddingBottom: 16 }}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        style={{
          flexDirection: 'row', alignItems: 'center',
          backgroundColor: c.navy, borderRadius: 1000,
          paddingVertical: sp._100, paddingLeft: sp._100, paddingRight: sp._200,
          gap: sp._100, minHeight: 56,
        }}
      >
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#C9DCFD', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {illustrationUri ? <Image source={{ uri: illustrationUri }} style={{ width: 40, height: 40 }} /> : null}
        </View>
        <View style={{ flex: 1, minWidth: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.white, fontFamily: font }} numberOfLines={1}>{teamName}</Text>
        </View>
        <Image source={{ uri: chevronDownUri }} style={{ width: 24, height: 24, transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }} />
      </TouchableOpacity>
    </View>
  );
};

/** "Update team" bottom sheet overlay — matches Figma screenshot exactly.
 *  Renders at phone-frame root (above ScrollView) for proper z-stacking. */
const TeamSwitcherSheet: React.FC<{
  currentTeam: string;
  onSelectTeam: (teamName: string) => void;
  onClose: () => void;
}> = ({ currentTeam, onSelectTeam, onClose }) => {
  const [pendingTeam, setPendingTeam] = useState(currentTeam);

  return (
    <View style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 200,
    } as any}>
      {/* Backdrop — tap to dismiss */}
      <TouchableOpacity
        activeOpacity={1}
        onPress={onClose}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)' } as any}
      />
      {/* Sheet — anchored to bottom */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        backgroundColor: c.white, borderTopLeftRadius: 20, borderTopRightRadius: 20,
        maxHeight: '90%', overflow: 'hidden',
      } as any}>

        {/* Header — "Update team" title + X close */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingTop: 20, paddingBottom: 16, paddingHorizontal: 16, position: 'relative' } as any}>
          <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: font }}>Update team</Text>
          <TouchableOpacity onPress={onClose} style={{ position: 'absolute', right: 16, top: 20, padding: 4 } as any}>
            <Image source={{ uri: closeXUri }} style={{ width: 24, height: 24 }} />
          </TouchableOpacity>
        </View>

        {/* Scrollable content */}
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 16 }}>
          {/* Search bar */}
          <View style={{ paddingHorizontal: 16, paddingBottom: 20 }}>
            <View style={{
              flexDirection: 'row', alignItems: 'center',
              borderRadius: 12, borderWidth: 1, borderColor: c.gray20,
              paddingHorizontal: 16, height: 48, gap: 10,
            }}>
              <Image source={{ uri: searchIconUri }} style={{ width: 20, height: 20 }} />
              <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray80, fontFamily: font }}>Search</Text>
            </View>
          </View>

          {/* "All other teams" header */}
          <View style={{ paddingHorizontal: 16, paddingBottom: 4 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: font }}>All other teams</Text>
            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: font, marginTop: 4, marginBottom: 16 }}>You can view any team, just choose one.</Text>
          </View>

          {/* Team categories with card rows */}
          {TS_TEAM_CATEGORIES.map(cat => (
            <View key={cat.category} style={{ paddingHorizontal: 16 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: font, marginTop: 8, marginBottom: 8 }}>{cat.category}</Text>
              {cat.teams.map(team => (
                <TSTeamCard
                  key={`${cat.category}-${team.name}`}
                  name={team.name}
                  illustrationKey={team.illustrationKey}
                  selected={pendingTeam === team.name}
                  onPress={() => setPendingTeam(team.name)}
                />
              ))}
            </View>
          ))}
        </ScrollView>

        {/* Footer — Cancel + Apply */}
        <View style={{
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          paddingHorizontal: 16, paddingVertical: 16,
          borderTopWidth: 1, borderTopColor: c.gray20,
          backgroundColor: c.white,
        }}>
          <TouchableOpacity onPress={onClose} style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: '400', color: c.gray160, fontFamily: font, textDecorationLine: 'underline' }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onSelectTeam(pendingTeam)}
            style={{
              flex: 1, marginLeft: 16,
              backgroundColor: c.blue100, borderRadius: 1000,
              paddingVertical: 14, alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '700', color: c.white, fontFamily: font }}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// =============================================================================
// [AX] OUTCOME METRIC CARD — exact match from CurrentScreen.tsx (Figma 229:17676)
// =============================================================================

/** Dynamic arrow URI — generates colored up/down trend arrows */
const makeArrowUri = (direction: 'up' | 'down', color: string) => {
  const path = direction === 'up'
    ? 'M7.5 1.15C7.7 0.95 8.01 0.95 8.21 1.15L12.71 5.65L12 6.35L8.35 2.71V15H7.35V2.71L3.71 6.35L3 5.65L7.5 1.15Z'
    : 'M8.35 13.29L12 9.65L12.71 10.35L8.21 14.85C8.01 15.05 7.7 15.05 7.5 14.85L3 10.35L3.71 9.65L7.35 13.29V1H8.35V13.29Z';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="${path}" fill="${color}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

interface OutcomeMetric {
  value: string;
  valueUnit?: string;
  label: string;
  timescope: string;
  trendValue: string;
  trendUnit?: string;
  trendDirection: 'up' | 'down';
  trendSentiment: 'positive' | 'negative' | 'info';
}

const TREND_COLORS: Record<OutcomeMetric['trendSentiment'], string> = {
  positive: '#2a8703',
  negative: '#ea1100',
  info: '#0053e2',
};

const OutcomeMetricItem: React.FC<{ metric: OutcomeMetric }> = ({ metric }) => {
  const trendColor = TREND_COLORS[metric.trendSentiment];
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 12, lineHeight: 16, color: '#515357', fontFamily: font }}>{metric.timescope}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', lineHeight: 32, color: c.gray160, fontFamily: font }}>{metric.value}</Text>
        {metric.valueUnit ? <Text style={{ fontSize: 24, fontWeight: '400', lineHeight: 32, color: c.gray160, fontFamily: font }}>{metric.valueUnit}</Text> : null}
      </View>
      <Text style={{ fontSize: 14, lineHeight: 20, color: '#515357', fontFamily: font }}>{metric.label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingTop: 4 }}>
        <Image source={{ uri: makeArrowUri(metric.trendDirection, trendColor) }} style={{ width: 16, height: 16 }} />
        <Text style={{ fontSize: 12, lineHeight: 16, color: trendColor, fontFamily: font }}>{metric.trendValue}</Text>
        {metric.trendUnit ? <Text style={{ fontSize: 12, lineHeight: 16, color: trendColor, fontFamily: font }}>{metric.trendUnit}</Text> : null}
      </View>
    </View>
  );
};

const OutcomeMetricCard: React.FC<{
  title: string;
  metrics: OutcomeMetric[];
  buttonLabel?: string;
  onButtonPress?: () => void;
}> = ({ title, metrics, buttonLabel, onButtonPress }) => (
  <View style={{ backgroundColor: c.white, borderRadius: 8, padding: 16, gap: 16 }}>
    <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: font }}>{title}</Text>
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {metrics.map((m, i) => (
        <React.Fragment key={i}>
          {i > 0 && <View style={{ width: 1, backgroundColor: c.gray20, alignSelf: 'stretch' }} />}
          <OutcomeMetricItem metric={m} />
        </React.Fragment>
      ))}
    </View>
    {buttonLabel ? (
      <TouchableOpacity onPress={onButtonPress} style={{ backgroundColor: c.blue100, borderRadius: 1000, paddingVertical: 12, alignItems: 'center' }}>
        <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.white, fontFamily: font }}>{buttonLabel}</Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

// =============================================================================
// [AX] ASSISTANT BUTTON (Squiggly) — exact match from CurrentScreen.tsx
// =============================================================================

const SQUIGGLY_ENABLED_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56.63 56" fill="none"><path d="M55.9 28.25l-2.27 4.85.47 5.33c.29 3.22-1.47 6.28-4.41 7.64l-4.86 2.26-3.06 4.39a7.44 7.44 0 01-3.66 3.42 7.5 7.5 0 01-5.17.2l-.08-.02-5.09-1.37-5.17 1.4c-3.12.84-6.44-.37-8.29-3.02l-3.07-4.39-4.86-2.26c-2.79-1.29-4.52-4.12-4.44-7.16v-.13c0-.11.01-.23.02-.34l.48-5.33-2.27-4.85A7.51 7.51 0 010 24.99c0-2 .78-3.96 2.26-5.44l3.79-3.78L7.43 10.6c.83-3.13 3.53-5.4 6.76-5.67l1.87-.16 3.47-.3.02-.01 4.36-3.07a7.47 7.47 0 015.23-1.35l.04.01a7.47 7.47 0 013.58 1.35l4.38 3.08 5.33.46c3.23.28 5.93 2.55 6.76 5.67l1.38 5.18 3.8 3.78a7.51 7.51 0 011.53 8.69z" fill="#4DBCF5"/><svg x="28.31" y="4.46" width="28.32" height="51.52" viewBox="0 0 28.32 51.52"><path d="M27.59 23.77l-2.27 4.85.47 5.33c.29 3.22-1.47 6.28-4.41 7.64l-4.86 2.26-3.06 4.39a7.44 7.44 0 01-3.66 3.42 7.5 7.5 0 01-5.17.2l-.08-.02L.003 49.87C12.71 51.79 13.83 40.59 13.83 40.59c2.75-.21 6.44-1.46 7.85-5.19 1.6-4.23-.82-7.07-.82-7.07 1.21-1.67 3.93-4.26 3-9.33-.93-5.12-5.87-6.84-5.87-6.84.82-10.09-9.2-12.16-9.2-12.16l5.33.46c3.23.28 5.93 2.55 6.76 5.67l1.38 5.17 3.8 3.78a7.51 7.51 0 011.53 8.69z" fill="#078ED2"/></svg><svg x="11.38" y="14.66" width="33.86" height="26.69" viewBox="0 0 33.863 26.6923"><path d="M33.32 18.21c-.63-1.65-1.64-3.21-2.51-3l-.53.14c-.31.61-.15 1.78.42 3.12l.39.86c-2.88 1.99-7.21 4.92-13.86 5.1-6.74.18-12.19-3.42-14.35-5.1l.35-.78c.57-1.34.76-2.56.47-3.19-.09-.21-.24-.35-.43-.42-1.02-.34-1.99 1.35-2.62 2.83-.63 1.46-.82 2.64-.53 3.24.11.22.27.36.49.42l.19.02c.5 0 1.06-.48 1.62-1.37 2.16 2.14 7.3 6.27 14.79 6.27h.01c6.99 0 12.14-4.24 14.25-6.34.48.8 1.02 1.41 1.56 1.41l.21-.02c.2-.06.36-.2.47-.41.28-.57.13-1.71-.41-3.13zM23.71 10.24h.01c.53-.01.99-.55 1.33-1.58.3-.95.47-2.21.45-3.56-.02-2.47-.69-5.1-1.88-5.1h-.01c-.23 0-.45.11-.66.32-.7.72-1.15 2.6-1.12 4.8.03 3.32.99 5.11 1.88 5.11zm-13.5.03c.9 0 1.86-1.8 1.87-5.14 0-2.17-.47-4.11-1.18-4.82-.21-.21-.43-.31-.66-.31-.9 0-1.86 1.8-1.87 5.14 0 2.17.47 4.11 1.18 4.82.21.21.43.31.66.31z" fill="#001F64"/></svg></svg>`;
const squigglyEnabledUri = `data:image/svg+xml,${encodeURIComponent(SQUIGGLY_ENABLED_SVG)}`;

const AssistantButton: React.FC<{ onPress?: () => void; size?: number }> = ({ onPress, size = 56 }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={{ width: size, height: size }}>
    <Image source={{ uri: squigglyEnabledUri }} style={{ width: size, height: size }} />
  </TouchableOpacity>
);

// =============================================================================
// [AX] INSIGHT — exact match from CurrentScreen.tsx
// =============================================================================

const Insight: React.FC<{ message: string; variant: 'intelligence-informed' | 'non-intelligent'; buttonTitle?: string; onButtonPress?: () => void }> = ({ message, variant, buttonTitle, onButtonPress }) => {
  const isAI = variant === 'intelligence-informed';
  return (
    <View style={{ padding: 12, borderRadius: 8, backgroundColor: isAI ? '#e9f1fe' : '#f1f1f2', gap: 16 }}>
      <View style={{ flexDirection: 'row', gap: 4, alignItems: 'flex-start' }}>
        <View style={{ width: 16, height: 16, marginTop: 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
          <Image source={{ uri: sidekickLogoUri }} style={{ width: 16, height: 16 }} resizeMode="contain" />
        </View>
        <Text style={{ flex: 1, fontSize: 14, lineHeight: 20, color: c.gray160, fontFamily: font }} numberOfLines={2}>{message}</Text>
      </View>
      {buttonTitle ? (
        <TouchableOpacity onPress={onButtonPress} style={{ paddingVertical: 10, borderRadius: 1000, borderWidth: 1, borderColor: c.gray20, backgroundColor: c.white, alignItems: 'center' }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: c.gray160, fontFamily: font }}>{buttonTitle}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

// =============================================================================
// [AX] ACTION LIST ITEM — exact match from CurrentScreen.tsx
// =============================================================================

const ActionListItem: React.FC<{
  title: string;
  actionType?: string;
  description?: string;
  eyebrowText?: string;
  showDivider?: boolean;
  isLoading?: boolean;
  statusTag?: React.ReactNode;
  insight?: React.ReactNode;
  alert?: React.ReactNode;
  disabled?: boolean;
  sidekickAssigned?: boolean;
  attributes?: React.ReactNode[];
  buttonGroup?: React.ReactNode;
}> = ({ title, actionType, description, eyebrowText, showDivider, isLoading, statusTag, insight, alert, disabled, sidekickAssigned, attributes, buttonGroup }) => {
  if (isLoading) {
    return (
      <View style={{ paddingHorizontal: sp._200, paddingVertical: sp._200 }}>
        <View style={{ height: 16, width: '60%', backgroundColor: c.gray20, borderRadius: 4, marginBottom: sp._100 }} />
        <View style={{ height: 12, width: '40%', backgroundColor: c.gray10, borderRadius: 4 }} />
      </View>
    );
  }
  return (
    <View style={{ paddingHorizontal: sp._200 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingVertical: sp._200 }}>
        <View style={{ flex: 1 }}>
          {eyebrowText ? <Text style={{ fontSize: 12, lineHeight: 16, color: '#515357', marginBottom: sp._50, fontFamily: font }}>{eyebrowText}</Text> : null}
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: sp._100 }}>
            {sidekickAssigned ? (
              <View style={{ paddingTop: sp._50 }}>
                <Image source={{ uri: sidekickUri }} style={{ width: 16, height: 16 }} />
              </View>
            ) : null}
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: disabled ? c.gray40 : sidekickAssigned ? c.blue100 : c.gray160, fontFamily: font }}>{title}</Text>
            </View>
            {statusTag}
          </View>
          {description ? <Text style={{ fontSize: 14, color: c.gray120, marginTop: 2, fontFamily: font }}>{description}</Text> : null}
          {attributes && attributes.length > 0 ? (
            <View style={{ marginTop: sp._100, gap: sp._50, paddingBottom: sp._50 }}>
              {attributes.map((attr, i) => <View key={i}>{attr}</View>)}
            </View>
          ) : null}
          {alert ? <View style={{ marginTop: sp._150 }}>{alert}</View> : null}
          {buttonGroup ? <View style={{ marginTop: sp._150 }}>{buttonGroup}</View> : null}
        </View>
        {actionType === 'chevron' ? (
          <View style={{ paddingLeft: sp._200, paddingTop: sp._50 }}>
            <Image source={{ uri: chevronRightUri }} style={{ width: 24, height: 24 }} />
          </View>
        ) : null}
      </View>
      {insight ? <View style={{ paddingBottom: sp._150 }}>{insight}</View> : null}
      {showDivider ? <View style={{ height: 1, backgroundColor: c.gray20 }} /> : null}
    </View>
  );
};

// =============================================================================
// [AX] LdButton — secondary pill button (exact match from CurrentScreen.tsx)
// =============================================================================

const LdButton: React.FC<{ children: string; variant?: 'primary' | 'secondary' | 'tertiary'; size?: 'small' | 'medium' | 'large'; isFullWidth?: boolean; onPress?: () => void }> = ({
  children, variant = 'primary', isFullWidth, onPress,
}) => {
  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingVertical: 10, paddingHorizontal: 24, borderRadius: 1000,
        backgroundColor: isPrimary ? c.blue100 : c.white,
        borderWidth: isSecondary ? 1 : 0,
        borderColor: c.gray40,
        alignItems: 'center',
        alignSelf: isFullWidth ? 'stretch' : 'flex-start',
      }}
    >
      <Text style={{ fontSize: 14, fontWeight: '700', color: isPrimary ? c.white : c.gray160, fontFamily: font }}>{children}</Text>
    </TouchableOpacity>
  );
};

// =============================================================================
// [AX] BOTTOM NAV — 3-TAB (exact match from CurrentScreen.tsx)
// =============================================================================

type AxBottomNavItem = { key: string; label: string; icon: React.ComponentType<IconProps> };

const BulletListIcon: React.FC<IconProps> = ({ color, size }) => <AxSvgIcon d="M151.273 842.667h-60.121v-60.121h60.121v60.121zM932.848 842.667h-721.455v-60.121h721.455v60.121zM151.273 542.061h-60.121v-60.121h60.121v60.121zM932.848 542.061h-721.455v-60.121h721.455v60.121zM151.273 241.455h-60.121v-60.121h60.121v60.121zM932.848 241.455h-721.455v-60.121h721.455v60.121z" color={color} size={size} />;
const AxCalendarIcon: React.FC<IconProps> = ({ color, size }) => <AxSvgIcon d="M160 832c0 17.673 14.327 32 32 32h640c17.673 0 32-14.327 32-32v-352h64v352c0 53.018-42.982 96-96 96h-640c-53.019 0-96-42.982-96-96v-352h64v352zM352 128h320v-64h64v64h160c17.673 0 32 14.327 32 32v224c0 17.673-14.327 32-32 32h-768c-17.673 0-32-14.327-32-32v-224c0-17.673 14.327-32 32-32h160v-64h64v64zM160 352h704v-160h-128v64h-64v-64h-320v64h-64v-64h-128v160z" color={color} size={size} />;
const YourTeamIcon: React.FC<IconProps> = ({ color, size }) => <AxSvgIcon d="M662.417 673.583c135.031 0.004 245.116 110.093 245.124 245.124h-60.791c-0.009-101.751-82.581-184.286-184.333-184.29-101.756 0-184.329 82.539-184.333 184.29h-60.793c0.007-135.031 110.090-245.124 245.126-245.124zM361.625 451.541c42.23 0.004 83.819 10.859 120.291 31.334l-30.084 52.501 0.67 0.623c-27.517-15.356-58.882-23.663-90.876-23.667-101.755 0-184.325 82.539-184.334 184.29h-60.791c0.009-135.031 110.090-245.082 245.125-245.082zM662.417 326.708c88.316 0.004 160.623 72.349 160.623 160.669-0.004 88.307-72.311 160.619-160.623 160.623-88.316 0-160.661-72.311-160.666-160.623 0-88.322 72.346-160.669 160.666-160.669zM662.417 386.875c-55.676 0-100.493 44.161-100.501 99.832 0 55.68 45.461 100.501 100.501 100.501 55.036-0.004 99.831-45.461 99.831-100.501-0.004-55.031-44.8-99.828-99.831-99.832zM361.625 105.292c88.312 0.009 160.623 72.312 160.623 160.625 0 88.315-72.311 160.617-160.623 160.625-88.32 0-160.667-72.305-160.667-160.625 0.003-88.318 72.348-160.625 160.667-160.625zM361.625 165.458c-55.039 0-99.873 44.78-99.875 100.458 0 55.68 44.835 100.5 99.875 100.5 55.033-0.009 99.832-44.825 99.832-100.5 0-55.673-44.8-100.45-99.832-100.458z" color={color} size={size} />;

const AxBottomNav: React.FC<{ items?: AxBottomNavItem[]; activeItem?: string; fab?: boolean; onTabPress?: (key: string) => void }> = ({ items, activeItem = '', fab = true, onTabPress }) => {
  const activeColor = '#0053E2';
  const inactiveColor = '#74767C';
  const hasNav = items && items.length > 0;
  return (
    <View style={{ position: 'relative' as const }}>
      {fab ? (
        <View style={{ position: 'absolute' as const, right: 16, top: -(56 + 16), zIndex: 10 }}>
          <AssistantButton onPress={() => {}} size={56} />
        </View>
      ) : null}
      {hasNav ? (
        <View style={{ backgroundColor: '#FFFFFF', boxShadow: '0 -4px 16px rgba(0,0,0,0.08)' } as any}>
          <View style={{ flexDirection: 'row', paddingTop: 12, paddingBottom: 8 }}>
            {items.map(item => {
              const active = item.key === activeItem;
              const Icon = item.icon;
              return (
                <TouchableOpacity key={item.key} onPress={() => onTabPress?.(item.key)} activeOpacity={0.7} style={{ flex: 1, minWidth: 48, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  <Icon color={active ? activeColor : inactiveColor} size={24} />
                  <Text style={{ fontSize: 12, lineHeight: 16, color: active ? activeColor : inactiveColor, fontWeight: active ? '700' : '400', fontFamily: font }}>{item.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={{ height: 34, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 8 }}>
            <View style={{ width: 134, height: 5, borderRadius: 100, backgroundColor: '#2E2F32' }} />
          </View>
        </View>
      ) : null}
    </View>
  );
};

// =============================================================================
// [LD 3.5] ALERT — copied verbatim from CurrentScreen.tsx (Rule 14)
// Production: Alert from @walmart/gtp-shared-components-3
// =============================================================================

const INFO_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15ZM8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8C14 11.3137 11.3137 14 8 14Z" fill="#0053E2"/><path d="M7.25 7H8.75V12H7.25V7Z" fill="#0053E2"/><path d="M8 6C8.55228 6 9 5.55228 9 5C9 4.44772 8.55228 4 8 4C7.44772 4 7 4.44772 7 5C7 5.55228 7.44772 6 8 6Z" fill="#0053E2"/></svg>`;
const infoIconUri = `data:image/svg+xml,${encodeURIComponent(INFO_ICON_SVG)}`;

const LdAlert: React.FC<{ variant?: 'info' | 'error' | 'warning' | 'success'; children: React.ReactNode; actionButtonLabel?: string }> = ({
  variant = 'info', children, actionButtonLabel,
}) => {
  const bgMap: Record<string, string> = { info: '#e6f1fc', error: '#fde8e8', warning: '#fff3cd', success: '#e8f5e9' };
  const borderMap: Record<string, string> = { info: '#0053e2', error: '#de1c24', warning: '#ffc21f', success: '#1c6e1c' };
  const textMap: Record<string, string> = { info: '#004ab5', error: '#b91c1c', warning: '#92400e', success: '#166534' };
  return (
    <View style={{
      backgroundColor: bgMap[variant],
      borderWidth: 1,
      borderLeftWidth: 4,
      borderColor: borderMap[variant],
      borderRadius: 8,
      paddingHorizontal: 11,
      paddingLeft: 8,
      paddingVertical: 10,
      flexDirection: 'row',
      alignItems: 'flex-start',
    }}>
      <View style={{ marginRight: sp._100, marginTop: 2 }}>
        <Image source={{ uri: infoIconUri }} style={{ width: 16, height: 16 }} />
      </View>
      <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'flex-start' }}>
        <Text style={{ fontSize: 14, lineHeight: 20, color: textMap[variant], fontFamily: font, marginRight: sp._50, maxWidth: '95%' } as any}>{children}</Text>
        {actionButtonLabel ? (
          <TouchableOpacity>
            <Text style={{ fontSize: 14, lineHeight: 20, color: textMap[variant], fontFamily: font, textDecorationLine: 'underline' }}>{actionButtonLabel}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

// =============================================================================
// "FOR YOU" SCREEN COMPOSITION — Recipe level (matches MWHomeScenario)
// =============================================================================

// ── SVG icons for attribute rows ──────────────────────────────────────────────
const LOC_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1C5.79 1 4 2.79 4 5c0 3.25 4 9 4 9s4-5.75 4-9c0-2.21-1.79-4-4-4zm0 5.5C7.17 6.5 6.5 5.83 6.5 5S7.17 3.5 8 3.5 9.5 4.17 9.5 5 8.83 6.5 8 6.5z" fill="#74767c"/></svg>`;
const CLK_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1C4.134 1 1 4.134 1 8s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7zm.5 7.5V4H7.5v5H11V8H8.5z" fill="#74767c"/></svg>`;
const USR_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2C6.343 2 5 3.343 5 5s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm0 7c-3.315 0-6 1.343-6 3v1h12v-1c0-1.657-2.685-3-6-3z" fill="#74767c"/></svg>`;
const STAR_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/></svg>`;
const locIconUri = `data:image/svg+xml,${encodeURIComponent(LOC_ICON_SVG)}`;
const clkIconUri = `data:image/svg+xml,${encodeURIComponent(CLK_ICON_SVG)}`;
const usrIconUri = `data:image/svg+xml,${encodeURIComponent(USR_ICON_SVG)}`;

const StarFillIcon: React.FC<IconProps> = ({ color = '#0053E2', size = 24 }) => (
  <Image source={{ uri: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="${color}"/></svg>`)}` }} style={{ width: size, height: size }} />
);

// ── Local helpers ─────────────────────────────────────────────────────────────
const FyAttr: React.FC<{ iconUri: string; text: string }> = ({ iconUri, text }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
    <Image source={{ uri: iconUri }} style={{ width: 16, height: 16 }} />
    <Text style={{ fontSize: 14, color: c.gray160, fontFamily: font }}>{text}</Text>
  </View>
);

const FyTag: React.FC<{ color: 'brand' | 'warning' | 'negative'; children: string }> = ({ color, children }) => {
  const bg = color === 'brand' ? '#e9f1fe' : color === 'warning' ? '#fff3cd' : '#fde8e8';
  const fg = color === 'brand' ? '#0053e2' : color === 'warning' ? '#92400e' : '#b91c1c';
  return (
    <View style={{ backgroundColor: bg, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, alignSelf: 'flex-start' }}>
      <Text style={{ fontSize: 12, fontWeight: '700', color: fg, fontFamily: font }}>{children}</Text>
    </View>
  );
};

const FyCard: React.FC<{ title: string; body: string; action: string }> = ({ title, body, action }) => (
  <View style={{ borderWidth: 1, borderColor: c.gray20, borderRadius: 12, padding: sp._200, marginHorizontal: sp._200, marginBottom: sp._200 }}>
    <Text style={{ fontSize: 16, fontWeight: '700', color: c.gray160, fontFamily: font, marginBottom: sp._50 }}>{title}</Text>
    <Text style={{ fontSize: 14, color: c.gray100, fontFamily: font, lineHeight: 20, marginBottom: sp._100 }}>{body}</Text>
    <TouchableOpacity>
      <Text style={{ fontSize: 14, color: c.gray160, fontFamily: font, textDecorationLine: 'underline' }}>{action}</Text>
    </TouchableOpacity>
  </View>
);

const ForYouScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState('foryou');

  return (
    <View style={{ width: 440, height: 932, backgroundColor: c.white, borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
      {/* ── [AX] App Header — LOCKED ── */}
      <AxAppHeader
        headerTitle="For You"
        variant="screen"
        bannerOnClose={() => {}}
        AssociateAvatar={<AssociateAvatar associateName="Chris Kim" isClockedIn size="small" />}
      />

      {/* ── Scrollable Content ── */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>

        {/* ── [AX] Clocking Widget — LOCKED ── */}
        <ClockingWidget
          clockState="clocked-in"
          role="Food & Consumables TL"
          schedule="Today, 7:30am – 4:00pm"
          mealBreak="12:00pm – 12:30pm"
          storeNumber="Store #972"
          wmWeek="WM WK 9"
        />

        {/* ── Your actions widget ── */}
        <View style={{ backgroundColor: c.white }}>
          {/* Section header */}
          <View style={{ paddingHorizontal: sp._200, paddingTop: sp._300, paddingBottom: sp._50 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
                <Text style={{ fontSize: 22, fontWeight: '700', color: c.gray160, fontFamily: font }}>Your actions</Text>
                <Text style={{ fontSize: 16, fontWeight: '400', color: c.gray100, fontFamily: font }}> (7)</Text>
              </View>
              <Text style={{ fontSize: 15, fontWeight: '400', color: c.gray160, fontFamily: font, textDecorationLine: 'underline' }}>View all</Text>
            </View>
            <Text style={{ fontSize: 16, color: c.gray160, fontFamily: font, marginTop: sp._150 }}>
              Your personalized actions, ordered by impact.
            </Text>
          </View>
          <View style={{ paddingHorizontal: sp._200, paddingBottom: sp._100 }}>
            <PrefabInsight message="Actions assigned for maximum customer value." variant="intelligence-informed" />
          </View>
          {/* Divider */}
          <View style={{ height: 1, backgroundColor: c.gray20 }} />

          {/* Item 1 — Refrigeration alarms */}
          <PrefabActionListItem
            eyebrowText="Refrigeration alarms"
            title="High Temperature Alarm in Produce A2-2"
            statusTag={<PrefabTag color="brand">Active alarm</PrefabTag>}
            actionType="chevron"
            attributes={[
              <PrefabAttribute icon={<LdLocationIcon />} text="Aisle A2-2" />,
              <PrefabAttribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<PrefabLdButton variant="secondary" size="medium" isFullWidth>Get started</PrefabLdButton>}
            showDivider
          />
          {/* Item 2 — Stock Fresh */}
          <PrefabActionListItem
            eyebrowText="Stock Fresh"
            title="Stock D80 Service Deli"
            actionType="chevron"
            attributes={[
              <PrefabAttribute icon={<LdClockIcon16 />} text="25h (1,190 cases)" />,
              <PrefabAttribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<PrefabLdButton variant="secondary" size="medium" isFullWidth>Get started</PrefabLdButton>}
            showDivider
          />
          {/* Item 3 — Stock Grocery */}
          <PrefabActionListItem
            eyebrowText="Stock Grocery"
            title="Stock Aisle A5"
            actionType="chevron"
            attributes={[
              <PrefabAttribute icon={<LdClockIcon16 />} text="25h (1,190 cases)" />,
              <PrefabAttribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<PrefabLdButton variant="secondary" size="medium" isFullWidth>Get started</PrefabLdButton>}
            showDivider
          />
          {/* Item 4 — Stock Grocery */}
          <PrefabActionListItem
            eyebrowText="Stock Grocery"
            title="Stock Aisle A5"
            actionType="chevron"
            attributes={[
              <PrefabAttribute icon={<LdClockIcon16 />} text="25h (1,190 cases)" />,
              <PrefabAttribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<PrefabLdButton variant="secondary" size="medium" isFullWidth>Get started</PrefabLdButton>}
            showDivider
          />
          {/* Item 5 — Notes / Fix DSL labels */}
          <PrefabActionListItem
            eyebrowText="Notes"
            title="Fix DSL labels in A24"
            statusTag={<PrefabTag color="warning">Due today</PrefabTag>}
            actionType="chevron"
            attributes={[
              <PrefabAttribute icon={<LdClockIcon16 />} text="Daily tour" />,
              <PrefabAttribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<PrefabLdButton variant="secondary" size="medium" isFullWidth>Get started</PrefabLdButton>}
            showDivider
          />
          {/* Item 6 — Notes / Clean bins */}
          <PrefabActionListItem
            eyebrowText="Notes"
            title="Clean underneath produce bins"
            statusTag={<PrefabTag color="warning">Due today</PrefabTag>}
            actionType="chevron"
            attributes={[
              <PrefabAttribute icon={<LdClockIcon16 />} text="Daily tour" />,
              <PrefabAttribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<PrefabLdButton variant="secondary" size="medium" isFullWidth>Get started</PrefabLdButton>}
            showDivider
          />
          {/* Item 7 — Learnings */}
          <PrefabActionListItem
            eyebrowText="Learnings"
            title="Hazardous waste foundations"
            statusTag={<PrefabTag color="negative">Overdue</PrefabTag>}
            actionType="chevron"
            attributes={[
              <PrefabAttribute icon={<LdClockIcon16 />} text="Store essentials" />,
              <PrefabAttribute icon={<LdUserIcon16 />} text="Me, Jordan Taylor" />,
            ]}
            buttonGroup={<PrefabLdButton variant="secondary" size="medium" isFullWidth>Get started</PrefabLdButton>}
          />
        </View>

        <View style={{ height: sp._200 }} />

        {/* ── Things to know widget ── */}
        <View style={{ backgroundColor: c.white }}>
          <View style={{ paddingHorizontal: sp._200, paddingTop: sp._300, paddingBottom: sp._100 }}>
            <Text style={{ fontSize: 22, fontWeight: '700', color: c.gray160, fontFamily: font }}>Things to know</Text>
          </View>
          <FyCard title="Planogram changes effective Monday" body="New shelf layouts for Grocery aisles A1–A8. Review the updated planogram in Store Hub before your shift." action="Learn more" />
          <FyCard title="Great work this week, Chris!" body="You completed 12 of 12 assigned actions — 100% completion rate. Keep it up!" action="View details" />
          <FyCard title="Store #972 Q1 results are in" body="Your store ranked in the top 10% for customer satisfaction in the region. Team huddle Friday at 7am." action="Learn more" />
        </View>

        <View style={{ height: sp._200 }} />
      </ScrollView>

      {/* ── [AX] Bottom Nav — 3-Tab — real component ── */}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <AxBottomNav
          items={[
            { key: 'foryou', label: 'For You', icon: BulletListIcon },
            { key: 'plan', label: "Today's Plan", icon: AxCalendarIcon },
            { key: 'team', label: 'My Team', icon: YourTeamIcon },
          ]}
          activeItem={activeTab}
          onTabPress={setActiveTab}
          fab
        />
      </View>
    </View>
  );
};

// =============================================================================
// "TODAY'S PLAN" SCREEN COMPOSITION — TL+ / Total Store
// =============================================================================

/** Progress bar helper — [LD 3.5] ProgressIndicator adapted */
const ProgressBar: React.FC<{ value: number; max: number; color?: string }> = ({ value, max, color = c.blue100 }) => {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <View style={{ height: 6, borderRadius: 3, backgroundColor: c.gray10, overflow: 'hidden' }}>
      <View style={{ height: 6, borderRadius: 3, backgroundColor: color, width: `${pct}%` } as any} />
    </View>
  );
};

// =============================================================================
// [AX] GOAL ILLUSTRATION — real SVGs from goalIllustrationData.ts
// Maps illustrationType keys to GOAL_ILLUSTRATION_SVGS library names.
// Production: GoalIllustration from @walmart/ax-components
// =============================================================================

/** Maps the short illustrationType keys used in GoalListItem to the canonical
 *  GOAL_NAMES keys in goalIllustrationData.ts */
const ILLUSTRATION_TYPE_TO_GOAL_NAME: Record<string, string> = {
  refrigeration: 'Alarm',
  'stock-pallets': 'Stock pallets',
  'stock-fresh': 'Stock fresh',
  'stock-grocery': 'Stock grocery',
  'stock-frozen': 'Stock frozen dairy and deli',
  'stock-consumables': 'Stock consumables',
  'stock-gm': 'Stock general merch',
  'stock-fashion': 'Stock apparel',
  'label-bin': 'Label and bin overstock',
  zoning: 'Zoning',
  topstock: 'TopStock',
  vizpick: 'VizPick',
  'vizpick-backroom': 'VizPick backroom',
  notes: 'Notes',
  pinpoint: 'Pinpoint',
  gif: 'GIF Picks',
  'gif-orders': 'GIF Orders',
  'gif-picks': 'GIF Picks',
  deli: 'Deli',
  bakery: 'Bakery',
  truck: 'Truck',
  price: 'Price Changes',
  'scan-outs': 'Scan Outs',
  'out-scans': 'Scan Outs',
  modulars: 'Modulars',
  'tire-battery': 'Tire & Battery',
  'stock-picks': 'Stock Picks',
};

const GoalIllustration: React.FC<{ type: string; size?: number }> = ({ type, size = 40 }) => {
  const goalName = ILLUSTRATION_TYPE_TO_GOAL_NAME[type] || 'Placeholder';
  const uri = GOAL_ILLUSTRATION_SVGS[goalName] || GOAL_ILLUSTRATION_SVGS['Placeholder'] || '';
  return (
    <Image
      source={{ uri }}
      style={{ width: size, height: size, borderRadius: size / 2 }}
      resizeMode="cover"
    />
  );
};

// =============================================================================
// [AX] SEGMENTED CONTROL GROUP
// Production: AxSegmentedControl from @walmart/ax-components
// Copied verbatim from CurrentScreen.tsx (library-first, Rule 14)
// =============================================================================

// AX Segmented Control Group — bordered button-group style
const AxSegmentedControl: React.FC<{
  segments: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
}> = ({ segments, selectedIndex, onChange }) => {
  const count = segments.length;
  return (
    <View style={{ flexDirection: 'row' }} accessibilityRole="radiogroup">
      {segments.map((label, i) => {
        const isSelected = selectedIndex === i;
        const isFirst = i === 0;
        const isLast = i === count - 1;
        return (
          <TouchableOpacity
            key={i}
            onPress={() => onChange(i)}
            activeOpacity={0.7}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            style={{
              flex: 1,
              backgroundColor: c.white,
              borderWidth: isSelected ? 2 : 1,  // activated: 2px, default: 1px
              borderColor: c.gray160,            // ld-semantic-color-input-border
              paddingVertical: 12,               // ld-primitive-scale-space-150
              paddingHorizontal: 16,             // ld-primitive-scale-space-200
              minHeight: 44,
              minWidth: 44,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: isLast ? 0 : -0.5,   // overlap borders
              borderTopLeftRadius: isFirst ? 8 : 0,
              borderBottomLeftRadius: isFirst ? 8 : 0,
              borderTopRightRadius: isLast ? 8 : 0,
              borderBottomRightRadius: isLast ? 8 : 0,
              zIndex: isSelected ? 1 : 0,        // selected on top for border overlap
            }}
          >
            <Text style={{
              fontSize: 14,                     // body/small size
              lineHeight: 20,                   // body/small lineHeight
              fontWeight: isSelected ? '700' : '400',  // bold when activated
              color: c.gray160,                 // ld-semantic-color-input-text-onfill
              textAlign: 'center',
              fontFamily: 'EverydaySans, system-ui, sans-serif',
            }}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

// =============================================================================
// [AX] GOAL LIST ITEM — Figma [AX] List / Goal
// Production: GoalListItem from @walmart/ax-components
// =============================================================================

interface GoalListItemData {
  title: string;
  illustrationType: string;
  /** Progress as fraction: "50% complete" or "3 of 5" or "12 to do" */
  progressLabel: string;
  /** 0-100 for progress bar; undefined = no bar (e.g. additional work items) */
  progressPercent?: number;
  /** Optional time info: "3h 45m complete", "Updated 1m ago" */
  timeInfo?: string;
  /** Optional insight message */
  insightMessage?: string;
  showDivider?: boolean;
}

const GoalListItem: React.FC<GoalListItemData> = ({
  title, illustrationType, progressLabel, progressPercent, timeInfo, insightMessage, showDivider = true,
}) => (
  <View>
    <View style={{ flexDirection: 'row', gap: sp._150, alignItems: 'flex-start', paddingVertical: sp._200 }}>
      {/* [AX] Goal Illustration — placeholder */}
      <GoalIllustration type={illustrationType} size={40} />

      {/* Content */}
      <View style={{ flex: 1, gap: sp._150, minWidth: 1 }}>
        {/* Title row + chevron */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp._100 }}>
          <Text style={{ flex: 1, fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: font }} numberOfLines={1}>{title}</Text>
          <Image source={{ uri: chevronRightUri }} style={{ width: 24, height: 24 }} />
        </View>

        {/* Progress section */}
        <View style={{ gap: sp._50 }}>
          {progressPercent !== undefined ? (
            <ProgressBar value={progressPercent} max={100} color={progressPercent >= 100 ? c.green100 : c.blue100} />
          ) : null}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp._50 }}>
            <Text style={{ fontSize: 16, fontWeight: '400', lineHeight: 24, color: c.gray160, fontFamily: font }}>{progressLabel}</Text>
            {timeInfo ? (
              <>
                <Text style={{ fontSize: 14, color: c.gray100, fontFamily: font }}> · </Text>
                <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: font }}>{timeInfo}</Text>
              </>
            ) : null}
          </View>
        </View>

        {/* Optional insight */}
        {insightMessage ? (
          <Insight message={insightMessage} variant="intelligence-informed" />
        ) : null}
      </View>
    </View>
    {showDivider ? <View style={{ height: 1, backgroundColor: c.gray20 }} /> : null}
  </View>
);

// =============================================================================
// [AX] TODAY'S FREIGHT — exact copy from CurrentScreen.tsx (Figma 202:361760)
// Widget Header + Truck Goal Illustration + AttributeLarge rows + Alert + Button
// Production: TodaysFreight from @walmart/ax-components
// =============================================================================

// Truck icon (blue, 24px) — from LD 3.5 icon set for freight attributes
const FREIGHT_TRUCK_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 21 15" fill="none"><path d="M12 0C12.828 0 13.5 0.672 13.5 1.5V2.25H14.628C15.097 2.25 15.539 2.469 15.822 2.842L18.223 6H19.5C20.328 6 21 6.672 21 7.5V11.25C21 12.078 20.328 12.75 19.5 12.75H17.905C17.572 14.044 16.398 15 15 15C13.602 15 12.428 14.044 12.095 12.75H8.905C8.572 14.044 7.398 15 6 15C4.602 15 3.428 14.044 3.095 12.75H1.5C0.672 12.75 0 12.078 0 11.25V1.5C0 0.672 0.672 0 1.5 0H12ZM6 10.5C5.172 10.5 4.5 11.172 4.5 12C4.5 12.828 5.172 13.5 6 13.5C6.828 13.5 7.5 12.828 7.5 12C7.5 11.172 6.828 10.5 6 10.5ZM15 10.5C14.172 10.5 13.5 11.172 13.5 12C13.5 12.828 14.172 13.5 15 13.5C15.828 13.5 16.5 12.828 16.5 12C16.5 11.172 15.828 10.5 15 10.5ZM1.5 11.25H3.095C3.428 9.956 4.602 9 6 9C7.398 9 8.572 9.956 8.905 11.25H12.095C12.428 9.956 13.602 9 15 9C16.398 9 17.572 9.956 17.905 11.25H19.5V7.5H18.223C17.754 7.5 17.312 7.28 17.028 6.907L14.628 3.75H13.5V7.5H12V1.5H1.5V11.25Z" fill="#0053E2"/></svg>`;
const freightTruckIconUri = `data:image/svg+xml,${encodeURIComponent(FREIGHT_TRUCK_ICON_SVG)}`;

// Warning alert icon (16px) — for freight alert banner
const FREIGHT_ALERT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 14 13" fill="none"><path d="M6.144 0.512C6.517-0.171 7.482-0.171 7.855 0.512L13.875 11.521C14.237 12.184 13.766 13 13.019 13H0.98C0.234 13-0.238 12.184 0.125 11.521L6.144 0.512ZM0.98 12.004H13.019L7 0.995L0.98 12.004ZM6.999 9.059C7.205 9.059 7.378 9.125 7.519 9.258C7.666 9.39 7.74 9.562 7.74 9.773C7.74 9.997 7.666 10.172 7.519 10.299C7.378 10.419 7.205 10.479 6.999 10.479C6.787 10.479 6.61 10.419 6.469 10.299C6.327 10.172 6.257 9.997 6.257 9.773C6.257 9.562 6.327 9.39 6.469 9.258C6.61 9.125 6.787 9.059 6.999 9.059ZM7.475 8.462H6.531L6.319 4.633H7.678L7.475 8.462Z" fill="#995213"/></svg>`;
const freightAlertUri = `data:image/svg+xml,${encodeURIComponent(FREIGHT_ALERT_SVG)}`;

// Truck goal illustration (80×80 circle) — from goalIllustrationData.ts library
const truckGoalUri = GOAL_ILLUSTRATION_SVGS['Truck'] || '';

interface FreightAttribute {
  boldValue: string;
  description: string;
}

interface TodaysFreightProps {
  /** Attribute rows: each has a bold value + description */
  attributes: FreightAttribute[];
  /** Optional alert message (warning style) */
  alertMessage?: string;
  /** Button label */
  buttonLabel?: string;
  /** Button press handler */
  onButtonPress?: () => void;
}

const TodaysFreight: React.FC<TodaysFreightProps> = ({ attributes, alertMessage, buttonLabel = "View today's freight", onButtonPress }) => (
  <View style={{
    backgroundColor: c.white,
    paddingHorizontal: 16,                      // ld-primitive-scale-space-200
    paddingVertical: 24,                        // ld-primitive-scale-space-300
  }}>
    <View style={{ gap: 16 }}>
      {/* Header row: title/subtitle + truck illustration */}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {/* Content container: Widget Header + Attributes */}
        <View style={{ flex: 1, gap: 8 }}>
          {/* [AX] Widget Header */}
          <View style={{ gap: 4 }}>
            <Text style={{
              fontSize: 24,                     // heading/large size
              fontWeight: '700',                // heading/large weight
              lineHeight: 32,                   // heading/large lineHeight
              color: c.gray160,
              fontFamily: font,
            }}>Today's freight</Text>
            <Text style={{
              fontSize: 16,                     // body/medium size
              lineHeight: 24,                   // body/medium lineHeight
              color: c.gray160,
              fontFamily: font,
            }}>See trucks arriving in your store.</Text>
          </View>

          {/* Tracking + attributes */}
          <View style={{ paddingTop: 8, gap: 4 }}>
            {attributes.map((attr, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                <Image source={{ uri: freightTruckIconUri }} style={{ width: 24, height: 24, flexShrink: 0 }} resizeMode="contain" />
                <View style={{ flex: 1, flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                  <Text style={{
                    fontSize: 16,               // body/medium size
                    fontWeight: '700',           // body/medium weight-alt (bold)
                    lineHeight: 24,
                    color: c.gray160,
                    fontFamily: font,
                  }}>{attr.boldValue}</Text>
                  <Text style={{
                    fontSize: 16,
                    lineHeight: 24,
                    color: c.gray160,
                    fontFamily: font,
                  }}>{attr.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Truck Goal Illustration — 80px rounded */}
        <Image
          source={{ uri: truckGoalUri }}
          style={{ width: 80, height: 80, borderRadius: 40, flexShrink: 0 }}
          resizeMode="cover"
        />
      </View>

      {/* Optional Alert (warning variant) */}
      {alertMessage ? (
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          backgroundColor: '#fff9e9',           // ld-semantic-color-fill-warning-subtle
          borderWidth: 1,
          borderColor: '#995213',               // ld-semantic-color-border-warning
          borderRadius: 4,                      // ld-primitive-scale-borderradius-50
          paddingHorizontal: 12,
          paddingVertical: 8,
          overflow: 'hidden',
        }}>
          {/* Left accent tab */}
          <View style={{
            position: 'absolute',
            left: -1,
            top: -1,
            bottom: -1,
            width: 4,
            backgroundColor: '#995213',
            borderTopLeftRadius: 4,
            borderBottomLeftRadius: 4,
          } as any} />
          <Image source={{ uri: freightAlertUri }} style={{ width: 16, height: 16, flexShrink: 0 }} resizeMode="contain" />
          <Text style={{
            flex: 1,
            fontSize: 14,                       // body/small size
            lineHeight: 20,                     // body/small lineHeight
            color: '#662b0d',                   // ld-semantic-color-text-onfill-warning-subtle
            fontFamily: font,
          }}>{alertMessage}</Text>
        </View>
      ) : null}

      {/* Secondary Button — "View today's freight" */}
      <TouchableOpacity
        onPress={onButtonPress}
        style={{
          backgroundColor: c.white,
          borderWidth: 1,
          borderColor: c.gray160,               // ld-semantic-color-action-border-secondary
          borderRadius: 1000,                   // pill
          height: 40,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 24,
        }}
      >
        <Text style={{
          fontSize: 16,                         // body/medium size
          fontWeight: '700',                    // action weight
          lineHeight: 24,
          color: c.gray160,                     // ld-semantic-color-action-text-onfill-secondary
          fontFamily: font,
        }}>{buttonLabel}</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const TodaysPlanScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState('plan');
  const [teamSheetOpen, setTeamSheetOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState('Total store');
  const [selectedIllustrationKey, setSelectedIllustrationKey] = useState('Store');

  const resolveIllustrationKey = (teamName: string): string => {
    for (const cat of TS_TEAM_CATEGORIES) {
      const found = cat.teams.find(t => t.name === teamName);
      if (found) return found.illustrationKey;
    }
    return 'Store';
  };

  const handleSelectTeam = (teamName: string) => {
    setSelectedTeam(teamName);
    setSelectedIllustrationKey(resolveIllustrationKey(teamName));
    setTeamSheetOpen(false);
  };

  return (
    <View style={{ width: 440, height: 932, backgroundColor: c.white, borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
      {/* ── [AX] App Header ── */}
      <AxAppHeader
        headerTitle="Today's Plan"
        variant="screen"
        bannerOnClose={() => {}}
        AssociateAvatar={
          <AssociateAvatar associateName="Alex Rivera" isClockedIn size="small" />
        }
      />

      {/* ── Scrollable Content ── */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>

        {/* ── [AX] Team Switcher pill — Figma 202:361764 ── */}
        <TeamSwitcherPill
          teamName={selectedTeam}
          illustrationKey={selectedIllustrationKey}
          isOpen={teamSheetOpen}
          onPress={() => setTeamSheetOpen(!teamSheetOpen)}
        />

        {/* ── Today's summary — Figma 229:17672 ── */}
        <View style={{ backgroundColor: '#e9f1fe', paddingHorizontal: sp._200, paddingVertical: sp._300 as any, gap: sp._200 }}>
          {/* [AX] Widget Header — "Today's summary" */}
          <Text style={{ fontSize: 24, fontWeight: '700', lineHeight: 32, color: c.gray160, fontFamily: font }}>Today's summary</Text>

          {/* Store metrics card — Figma 229:17676 */}
          <OutcomeMetricCard
            title="Outcome metrics"
            metrics={[
              { value: '52.3', valueUnit: 'k', label: 'Your team sales', timescope: '23m ago', trendValue: '4.5', trendUnit: '%', trendDirection: 'up', trendSentiment: 'positive' },
              { value: '97.3', valueUnit: '%', label: 'FTPR', timescope: '7h ago', trendValue: '2.2', trendUnit: '%', trendDirection: 'up', trendSentiment: 'positive' },
              { value: '17', label: 'Nil picks', timescope: '22m ago', trendValue: '28', trendDirection: 'down', trendSentiment: 'positive' },
            ]}
            buttonLabel="View all outcomes"
          />

          {/* Team metrics card — Figma 229:17677 */}
          <View style={{ backgroundColor: c.white, borderRadius: 8, padding: sp._200, gap: sp._200, overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp._200 }}>
              <View style={{ flex: 1, gap: 4 }}>
                {/* [AX] Attribute Small — Facility icon + Store #100 */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Image source={{ uri: facilityIconUri }} style={{ width: 16, height: 16 }} />
                  <Text style={{ fontSize: 14, fontWeight: '400', lineHeight: 20, color: c.gray160, fontFamily: font }}>Store #100</Text>
                </View>
                {/* Body text */}
                <Text style={{ fontSize: 16, fontWeight: '400', lineHeight: 24, color: c.gray160, fontFamily: font }}>
                  Total Store sales are up 17.3% and this store is #2 in the market.
                </Text>
              </View>
              <Image source={{ uri: chevronRightUri }} style={{ width: 24, height: 24, flexShrink: 0 } as any} />
            </View>
          </View>
        </View>

        {/* ══════════════════════════════════════════════════════════════
            2. TODAY'S FREIGHT — uses [AX] TodaysFreight component
            (exact copy from CurrentScreen.tsx / Components page)
        ══════════════════════════════════════════════════════════════ */}
        <TodaysFreight
          attributes={[
            { boldValue: '3 of 5', description: 'warehouse trucks arrived' },
            { boldValue: '7 of 17', description: 'DSD trucks arrived' },
          ]}
        />

        {/* ══════════════════════════════════════════════════════════════
            3. TRACK PROGRESS — Figma 256:825668 + 256:825685
            [AX] Widget Header + [AX] Segmented Control Group +
            [AX] Section Header "Shift goals" + GoalListItems
        ══════════════════════════════════════════════════════════════ */}
        <View style={{ paddingHorizontal: sp._200, paddingVertical: sp._300, gap: sp._200 }}>
          {/* [AX] Widget Header — Figma 256:825668 */}
          <View style={{ gap: sp._50 }}>
            <Text style={{ fontSize: 24, fontWeight: '700', lineHeight: 32, color: c.gray160, fontFamily: font }}>Track progress</Text>
            <Text style={{ fontSize: 16, fontWeight: '400', lineHeight: 24, color: c.gray160, fontFamily: font }}>Review the progress of your team and adjust as needed based on your expertise.</Text>
          </View>

          {/* [AX] Segmented Control Group — Figma 202:367666 */}
          <AxSegmentedControl
            segments={['View by work', 'View by associates']}
            selectedIndex={0}
            onChange={() => {}}
          />

          {/* [AX] Section Header — "Shift goals" */}
          <View style={{ gap: sp._50 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: font }}>Shift goals</Text>
          </View>

          {/* [AX] GoalListItem entries — Figma 256:825685 */}
          <View>
            <GoalListItem
              title="Refrigeration alarms"
              illustrationType="refrigeration"
              progressLabel="1 active alarm"
            />
            <GoalListItem
              title="Stock pallets"
              illustrationType="stock-pallets"
              progressLabel="50% complete"
              progressPercent={50}
              timeInfo="3h 45m complete · 4h 15m left"
            />
            <GoalListItem
              title="Stock fresh"
              illustrationType="stock-fresh"
              progressLabel="In progress"
              progressPercent={35}
            />
            <GoalListItem
              title="Stock grocery"
              illustrationType="stock-grocery"
              progressLabel="In progress"
              progressPercent={40}
            />
            <GoalListItem
              title="Stock frozen, deli, dairy"
              illustrationType="stock-frozen"
              progressLabel="In progress"
              progressPercent={30}
            />
            <GoalListItem
              title="Stock consumables"
              illustrationType="stock-consumables"
              progressLabel="In progress"
              progressPercent={45}
            />
            <GoalListItem
              title="Stock general merchandise"
              illustrationType="stock-gm"
              progressLabel="In progress"
              progressPercent={55}
            />
            <GoalListItem
              title="Stock fashion"
              illustrationType="stock-fashion"
              progressLabel="In progress"
              progressPercent={20}
            />
            <GoalListItem
              title="Label and bin overstock"
              illustrationType="label-bin"
              progressLabel="In progress"
              progressPercent={60}
            />
            <GoalListItem
              title="Zoning"
              illustrationType="zoning"
              progressLabel="In progress"
              progressPercent={15}
            />
            <GoalListItem
              title="Topstock"
              illustrationType="topstock"
              progressLabel="25% complete"
              progressPercent={25}
              timeInfo="30 left"
            />
            <GoalListItem
              title="VizPick"
              illustrationType="vizpick"
              progressLabel="40% complete"
              progressPercent={40}
              timeInfo="14 left"
            />
            <GoalListItem
              title="Notes due today"
              illustrationType="notes"
              progressLabel="71% complete"
              progressPercent={71}
              timeInfo="3 left"
            />
            <GoalListItem
              title="Pinpoint"
              illustrationType="pinpoint"
              progressLabel="78% complete"
              progressPercent={78}
              timeInfo="7 left · Updated 1m ago"
            />
            <GoalListItem
              title="GIF Orders"
              illustrationType="gif-orders"
              progressLabel="25 dispensed"
              timeInfo="8am – 11am · 1h"
            />
            <GoalListItem
              title="GIF Picks"
              illustrationType="gif-picks"
              progressLabel="105 left"
            />
            <GoalListItem
              title="Deli production"
              illustrationType="deli"
              progressLabel="9am — 12pm"
              timeInfo="32m"
            />
            <GoalListItem
              title="Bakery production"
              illustrationType="bakery"
              progressLabel="20% complete"
              progressPercent={20}
              timeInfo="56 left · 5m"
            />
            <GoalListItem
              title="Bakery break-out"
              illustrationType="bakery"
              progressLabel="In progress"
              showDivider={false}
            />
          </View>
        </View>

        {/* ══════════════════════════════════════════════════════════════
            4. ADDITIONAL WORK — Figma 256:825686
            [AX] Section Header + GoalListItems (no progress bars)
        ══════════════════════════════════════════════════════════════ */}
        <View style={{ paddingHorizontal: sp._200, paddingVertical: sp._300, gap: sp._200 }}>
          {/* [AX] Section Header — "Additional work (9)" */}
          <View style={{ gap: sp._50 }}>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: sp._50 }}>
              <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: font }}>Additional work</Text>
              <Text style={{ fontSize: 18, fontWeight: '400', lineHeight: 24, color: c.gray160, fontFamily: font }}>(9)</Text>
            </View>
            <Text style={{ fontSize: 16, fontWeight: '400', lineHeight: 24, color: c.gray160, fontFamily: font }}>Use your expertise to decide when to do this work and communicate to your team.</Text>
          </View>

          {/* [AX] GoalListItem entries — Figma 256:825686 */}
          <View>
            <GoalListItem
              title="Daily tour notes"
              illustrationType="notes"
              progressLabel="12 to do"
            />
            <GoalListItem
              title="4x4 tour notes"
              illustrationType="notes"
              progressLabel="47 to do"
            />
            <GoalListItem
              title="Market tour notes"
              illustrationType="notes"
              progressLabel="3 to do"
            />
            <GoalListItem
              title="Facility notes"
              illustrationType="notes"
              progressLabel="1 to do"
            />
            <GoalListItem
              title="Price changes"
              illustrationType="price"
              progressLabel="Today"
              timeInfo="Updated 30m ago"
            />
            <GoalListItem
              title="Out scans"
              illustrationType="out-scans"
              progressLabel="WTD"
              timeInfo="5m"
            />
            <GoalListItem
              title="Set modulars"
              illustrationType="modulars"
              progressLabel="52 late"
              timeInfo="7m"
            />
            <GoalListItem
              title="Compliance tour notes"
              illustrationType="compliance"
              progressLabel="To do"
            />
            <GoalListItem
              title="Inventory tour notes"
              illustrationType="inventory"
              progressLabel="To do"
              showDivider={false}
            />
          </View>
        </View>

      </ScrollView>

      {/* ── [AX] Bottom Nav — 3-Tab (includes Squiggly FAB via fab={true} default) ── */}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 50 } as any}>
        <AxBottomNav
          items={[
            { key: 'foryou', label: 'For You', icon: BulletListIcon },
            { key: 'plan', label: "Today's Plan", icon: AxCalendarIcon },
            { key: 'team', label: 'My Team', icon: YourTeamIcon },
          ]}
          activeItem={activeTab}
          onTabPress={setActiveTab}
        />
      </View>

      {/* ── [AX] Team Switcher Bottom Sheet — rendered at root for proper z-index ── */}
      {teamSheetOpen ? (
        <TeamSwitcherSheet
          currentTeam={selectedTeam}
          onSelectTeam={handleSelectTeam}
          onClose={() => setTeamSheetOpen(false)}
        />
      ) : null}
    </View>
  );
};

// =============================================================================
// "YOUR TEAM" SCREEN COMPOSITION
// Components: [AX] App Header, [AX] AssociateAvatar, [AX] Team Switcher,
//   [AX] Widget Header, [AX] Metric Group (OutcomeMetricCard), [LD 3.5] Alert,
//   [AX] Bottom Nav
// =============================================================================

/** Chevron-right icon button — trailing action on widget headers */
const WidgetChevronButton: React.FC<{ onPress?: () => void }> = ({ onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
    <Image source={{ uri: chevronRightUri }} style={{ width: 24, height: 24 }} />
  </TouchableOpacity>
);

/** Widget Header — title + optional trailing chevron button + divider
 *  Matches [AX] Widget Header pattern from Figma */
const WidgetHeader: React.FC<{ title: string; onPress?: () => void; showDivider?: boolean }> = ({ title, onPress, showDivider = true }) => (
  <View>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: font, flex: 1 }}>{title}</Text>
      {onPress ? <WidgetChevronButton onPress={onPress} /> : null}
    </View>
    {showDivider ? <View style={{ height: 1, backgroundColor: c.gray20, marginTop: sp._100 }} /> : null}
  </View>
);

/** Metric Group — row of OutcomeMetricItems with dividers (reuses OutcomeMetricItem) */
const MetricGroup: React.FC<{ metrics: OutcomeMetric[] }> = ({ metrics }) => (
  <View style={{ flexDirection: 'row', gap: 8 }}>
    {metrics.map((m, i) => (
      <React.Fragment key={i}>
        {i > 0 && <View style={{ width: 1, backgroundColor: c.gray20, alignSelf: 'stretch' }} />}
        <OutcomeMetricItem metric={m} />
      </React.Fragment>
    ))}
  </View>
);

/** Widget card — white card container for each section */
const WidgetCard: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <View style={{ backgroundColor: c.white, paddingHorizontal: sp._200, paddingVertical: sp._200, gap: sp._200 }}>
    {children}
  </View>
);

const YourTeamScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState('team');
  const [teamSheetOpen, setTeamSheetOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState('Total store');
  const [selectedIllustrationKey, setSelectedIllustrationKey] = useState('Store');

  const resolveIllustrationKey = (teamName: string): string => {
    for (const cat of TS_TEAM_CATEGORIES) {
      const found = cat.teams.find(t => t.name === teamName);
      if (found) return found.illustrationKey;
    }
    return 'Store';
  };

  const handleSelectTeam = (teamName: string) => {
    setSelectedTeam(teamName);
    setSelectedIllustrationKey(resolveIllustrationKey(teamName));
    setTeamSheetOpen(false);
  };

  return (
    <View style={{ width: 440, height: 932, backgroundColor: c.white, borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
      {/* ── [AX] App Header ── */}
      <AxAppHeader
        headerTitle="Your team"
        variant="screen"
        bannerOnClose={() => {}}
        AssociateAvatar={
          <AssociateAvatar associateName="Alex Carter" isClockedIn size="small" />
        }
      />

      {/* ── [AX] Team Switcher Pill ── */}
      <TeamSwitcherPill
        teamName={selectedTeam}
        illustrationKey={selectedIllustrationKey}
        isOpen={teamSheetOpen}
        onPress={() => setTeamSheetOpen(!teamSheetOpen)}
      />

      {/* ── Scrollable Content (gray5 background like Figma) ── */}
      <ScrollView
        style={{ flex: 1, backgroundColor: '#f8f8f8' }}
        contentContainerStyle={{ paddingBottom: 100, gap: sp._100 }}
        showsVerticalScrollIndicator={false}
      >

        {/* ══════════════════════════════════════════════════════════════
            1. CELEBRATIONS — Figma ↳ Celebrations
            [AX] Widget Header + count + associate avatar group
        ══════════════════════════════════════════════════════════════ */}
        <WidgetCard>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: sp._100 }}>
              <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: font }}>Celebrations</Text>
              <View style={{ backgroundColor: c.blue10, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 }}>
                <Text style={{ fontSize: 14, fontWeight: '700', color: c.blue100, fontFamily: font }}>14</Text>
              </View>
            </View>
            <WidgetChevronButton onPress={() => {}} />
          </View>
          <View style={{ height: 1, backgroundColor: c.gray20 }} />

          {/* Birthdays sub-section */}
          <View style={{ gap: sp._150 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: font }}>Birthdays</Text>
            {/* [AX] AssociateAvatar group — horizontal row */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp._100 }}>
              <AssociateAvatar associateName="Holly Smith" isClockedIn size="small" />
              <AssociateAvatar associateName="Jake Roberts" isClockedIn={false} size="small" />
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: c.gray20 }} />

          {/* Anniversaries sub-section */}
          <View style={{ gap: sp._150 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: font }}>Anniversaries</Text>
          </View>
        </WidgetCard>

        {/* ══════════════════════════════════════════════════════════════
            2. ROSTER METRICS — Figma ↳ Roster Metrics
            [AX] Widget Header + [AX] Metric Group (3 metrics)
        ══════════════════════════════════════════════════════════════ */}
        <WidgetCard>
          <WidgetHeader title="Roster" onPress={() => {}} />
          <MetricGroup metrics={[
            { value: '85', label: 'Filled', timescope: 'This week', trendValue: '2%', trendDirection: 'up', trendSentiment: 'positive' },
            { value: '12', label: 'Open', timescope: 'This week', trendValue: '1', trendDirection: 'down', trendSentiment: 'positive' },
            { value: '3', label: 'Pending', timescope: 'This week', trendValue: '1', trendDirection: 'up', trendSentiment: 'negative' },
          ]} />
        </WidgetCard>

        {/* ══════════════════════════════════════════════════════════════
            3. SCHEDULING — Figma ↳ Scheduling/Default
            [AX] Widget Header + [AX] Metric Group (2 metrics)
        ══════════════════════════════════════════════════════════════ */}
        <WidgetCard>
          <WidgetHeader title="Scheduling" onPress={() => {}} />
          <MetricGroup metrics={[
            { value: '92', valueUnit: '%', label: 'Coverage', timescope: 'This week', trendValue: '3%', trendDirection: 'up', trendSentiment: 'positive' },
            { value: '4', label: 'Gaps', timescope: 'This week', trendValue: '2', trendDirection: 'down', trendSentiment: 'positive' },
          ]} />
        </WidgetCard>

        {/* ══════════════════════════════════════════════════════════════
            4. TIME OFF REQUESTS — Figma ↳ Time off requests/Default
            [AX] Widget Header + [AX] Metric Group (2 metrics)
        ══════════════════════════════════════════════════════════════ */}
        <WidgetCard>
          <WidgetHeader title="Time off requests" onPress={() => {}} />
          <MetricGroup metrics={[
            { value: '6', label: 'Pending', timescope: 'This week', trendValue: '2', trendDirection: 'up', trendSentiment: 'negative' },
            { value: '18', label: 'Approved', timescope: 'This week', trendValue: '5', trendDirection: 'up', trendSentiment: 'info' },
          ]} />
        </WidgetCard>

        {/* ══════════════════════════════════════════════════════════════
            5. LEARNING — Figma ↳ Learning/Default
            [AX] Widget Header + [AX] Metric Group (2 metrics) + [LD 3.5] Alert
        ══════════════════════════════════════════════════════════════ */}
        <WidgetCard>
          <WidgetHeader title="Learning" onPress={() => {}} />
          <MetricGroup metrics={[
            { value: '8', label: 'Overdue', timescope: 'This week', trendValue: '3', trendDirection: 'up', trendSentiment: 'negative' },
            { value: '24', label: 'Completed', timescope: 'This week', trendValue: '6', trendDirection: 'up', trendSentiment: 'positive' },
          ]} />
          <LdAlert variant="error">8 associates have overdue learning assignments due this week.</LdAlert>
        </WidgetCard>

        {/* ══════════════════════════════════════════════════════════════
            6. ASSOCIATE FEEDBACK — Figma ↳ Associate Insight
            [AX] Widget Header + description + [LD 3.5] Alert
        ══════════════════════════════════════════════════════════════ */}
        <WidgetCard>
          <WidgetHeader title="Associate feedback" onPress={() => {}} />
          <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray120, fontFamily: font }}>
            Review and respond to associate feedback to improve team engagement.
          </Text>
          <LdAlert variant="info">You have new associate feedback to review. Tap to view details.</LdAlert>
        </WidgetCard>

      </ScrollView>

      {/* ── [AX] Bottom Nav — 3-Tab ── */}
      <View style={{ position: 'absolute' as const, bottom: 0, left: 0, right: 0 }}>
        <AxBottomNav
          items={[
            { key: 'foryou', label: 'For You', icon: BulletListIcon },
            { key: 'plan', label: "Today's plan", icon: AxCalendarIcon },
            { key: 'team', label: 'Your team', icon: YourTeamIcon },
          ]}
          activeItem={activeTab}
          onTabPress={setActiveTab}
        />
      </View>

      {/* ── [AX] Team Switcher Bottom Sheet ── */}
      {teamSheetOpen ? (
        <TeamSwitcherSheet
          currentTeam={selectedTeam}
          onSelectTeam={handleSelectTeam}
          onClose={() => setTeamSheetOpen(false)}
        />
      ) : null}
    </View>
  );
};

// =============================================================================
// SCREENS SHOWCASE — Desktop wrapper that shows phone-framed screens
// =============================================================================

interface ScreensShowcaseProps {
  searchQuery?: string;
}

interface ScreenEntry {
  id: string;
  title: string;
  description: string;
  figmaNode?: string;
  component: React.ReactNode;
}

const SCREEN_ENTRIES: ScreenEntry[] = [
  {
    id: 'for-you',
    title: 'For You',
    description: 'The primary landing screen for MyWalmart associates. Combines the blue app header, clocking widget with illustration, AI-powered action list with Sidekick assignments, floating Squiggly FAB, and 3-tab bottom navigation. This is the screen associates see after clocking in.',
    figmaNode: '1:30366',
    component: <ForYouScreen />,
  },
  {
    id: 'todays-plan',
    title: "Today's Plan",
    description: 'The store-level planning view for Team Leads and above. Four sections: (1) Today\'s Summary with outcome metrics and store insights, (2) Today\'s Freight showing warehouse/DSD truck arrivals, (3) Track Progress with segmented "View by work/associates" and 19 shift goal items with progress indicators, (4) Additional Work with 9 discretionary tasks. This is the operational command center TLs use throughout their shift.',
    figmaNode: '204:35395',
    component: <TodaysPlanScreen />,
  },
  {
    id: 'your-team',
    title: 'Your Team',
    description: 'The team management view for Team Leads and above. Six widget sections on a gray-subtle background: (1) Celebrations with birthday/anniversary avatar groups and count badge, (2) Roster metrics (filled, open, pending), (3) Scheduling metrics (coverage, gaps), (4) Time off requests (pending, approved), (5) Learning metrics with overdue alert, (6) Associate feedback with action alert. Each widget has a chevron trailing action for drill-down.',
    figmaNode: '257:833475',
    component: <YourTeamScreen />,
  },
  {
    id: 'step',
    title: 'Step',
    description: 'Default build template for step/flow screens. Combines the AX App Header with sub-screen back navigation and a pinned button group footer (primary + secondary actions). Use this as the starting point for any guided task or multi-step flow.',
    figmaNode: '',
    component: (
      <View style={{ width: 440, height: 932, overflow: 'hidden', borderRadius: 40 }}>
        <StepScenario />
      </View>
    ),
  },
];

// Per-screen component recipes
const SCREEN_COMPONENTS: Record<string, { lib: string; name: string; desc: string }[]> = {
  'for-you': [
    { lib: 'AX', name: 'App Header', desc: 'Blue topnav with menu, title, chat, avatar' },
    { lib: 'AX', name: 'Clocking Widget', desc: 'Status, schedule, action buttons, illustration' },
    { lib: 'AX', name: 'Insight (AI)', desc: 'Sidekick-powered intelligence bar' },
    { lib: 'AX', name: 'ActionListItem', desc: 'Task rows with chevron, eyebrow, sidekick assignment' },
    { lib: 'AX', name: 'Bottom Nav (3-tab)', desc: 'For You, Today\'s Plan, Your Team tabs' },
    { lib: 'AX', name: 'Squiggly FAB', desc: 'Floating assistant button' },
    { lib: 'AX', name: 'AssociateAvatar', desc: 'Initials with clock-in status dot' },
    { lib: 'LD', name: 'Button (secondary)', desc: 'Pill buttons for clock actions' },
    { lib: 'LD', name: 'Tag', desc: 'Status labels on action items' },
    { lib: 'LD', name: 'Divider', desc: 'Section separators' },
  ],
  'todays-plan': [
    { lib: 'AX', name: 'App Header', desc: 'Blue topnav with menu, title, chat, avatar' },
    { lib: 'AX', name: 'Team Switcher', desc: 'Navy pill on blue bg — team image + name + chevron' },
    { lib: 'AX', name: 'Outcome Metric Card', desc: '3-column metrics with trend arrows + CTA button' },
    { lib: 'AX', name: 'Widget Header', desc: 'Section title + description (Today\'s freight, Track progress)' },
    { lib: 'AX', name: 'Goal Illustration', desc: 'Circular 40px icons — Truck, Refrigeration, Stock, Notes, etc.' },
    { lib: 'AX', name: 'GoalListItem', desc: 'Goal rows with illustration, progress bar, chevron' },
    { lib: 'AX', name: 'Section Header', desc: 'Shift goals, Additional work — title + count + description' },
    { lib: 'AX', name: 'Bottom Nav (3-tab)', desc: 'For You, Today\'s Plan, Your Team tabs' },
    { lib: 'AX', name: 'AssociateAvatar', desc: 'Initials with clock-in status dot' },
    { lib: 'AX', name: 'Segmented Control Group', desc: '"View by work" / "View by associates" bordered toggle (Figma 202:367666)' },
    { lib: 'LD', name: 'ProgressIndicator', desc: 'Linear progress bars on goal items' },
    { lib: 'LD', name: 'Button (secondary)', desc: '"View today\'s freight" full-width CTA' },
    { lib: 'LD', name: 'Divider', desc: 'Section separators between goal items' },
  ],
  'your-team': [
    { lib: 'AX', name: 'App Header', desc: 'Blue topnav with menu, title, chat, avatar' },
    { lib: 'AX', name: 'Team Switcher', desc: 'Navy pill on blue bg — team image + name + chevron' },
    { lib: 'AX', name: 'AssociateAvatar', desc: 'Birthday/anniversary avatar group with clock-in dots' },
    { lib: 'AX', name: 'Widget Header', desc: 'Section title + trailing chevron button (Celebrations, Roster, etc.)' },
    { lib: 'AX', name: 'Metric Group', desc: '2–3 column metrics with trend arrows and timeframe' },
    { lib: 'AX', name: 'Bottom Nav (3-tab)', desc: 'For You, Today\'s Plan, Your Team tabs' },
    { lib: 'AX', name: 'Squiggly FAB', desc: 'Floating assistant button' },
    { lib: 'LD', name: 'Alert', desc: 'Info/error alerts for overdue learning and associate feedback' },
    { lib: 'LD', name: 'Divider', desc: 'Section separators within widgets' },
  ],
  'step': [
    { lib: 'AX', name: 'App Header (sub-screen)', desc: 'Blue topnav with back arrow for drill-down flows' },
    { lib: 'LD', name: 'Button (primary)', desc: 'Full-flex blue CTA — Continue action' },
    { lib: 'LD', name: 'Button (secondary)', desc: 'Full-flex bordered — Back action' },
  ],
};

// Per-screen token palettes
const SCREEN_TOKENS: Record<string, { name: string; hex: string }[]> = {
  'for-you': [
    { name: 'Blue 100', hex: '#0053E2' },
    { name: 'Navy', hex: '#001E60' },
    { name: 'Green Dot', hex: '#6DD400' },
    { name: 'Gray 160', hex: '#2E2F32' },
    { name: 'Gray 100', hex: '#74767C' },
    { name: 'Blue 10', hex: '#E9F1FE' },
    { name: 'White', hex: '#FFFFFF' },
  ],
  'todays-plan': [
    { name: 'Navy', hex: '#001E60' },
    { name: 'Blue 100', hex: '#0053E2' },
    { name: 'Cyan 100', hex: '#4DBCF5' },
    { name: 'Green 100', hex: '#2A8703' },
    { name: 'Red 100', hex: '#EA1100' },
    { name: 'Orange 800', hex: '#E65100' },
    { name: 'Gray 160', hex: '#2E2F32' },
    { name: 'Gray 100', hex: '#74767C' },
    { name: 'Gray 5', hex: '#F8F8F8' },
    { name: 'White', hex: '#FFFFFF' },
  ],
  'your-team': [
    { name: 'Navy', hex: '#001E60' },
    { name: 'Blue 100', hex: '#0053E2' },
    { name: 'Blue 10', hex: '#E9F1FE' },
    { name: 'Green 100', hex: '#2A8703' },
    { name: 'Red 100', hex: '#EA1100' },
    { name: 'Gray 160', hex: '#2E2F32' },
    { name: 'Gray 120', hex: '#46474A' },
    { name: 'Gray 100', hex: '#74767C' },
    { name: 'Gray 5', hex: '#F8F8F8' },
    { name: 'White', hex: '#FFFFFF' },
  ],
  'step': [
    { name: 'Blue 100', hex: '#0053E2' },
    { name: 'Gray 160', hex: '#2E2F32' },
    { name: 'Gray 30', hex: '#E3E4E5' },
    { name: 'White', hex: '#FFFFFF' },
  ],
};

export const ScreensShowcase: React.FC<ScreensShowcaseProps> = ({ searchQuery = '' }) => {
  const filtered = searchQuery
    ? SCREEN_ENTRIES.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase()))
    : SCREEN_ENTRIES;

  return (
    <View style={{ flex: 1 }}>
      {/* Page Header */}
      <View style={{ paddingHorizontal: 48, paddingTop: 48, paddingBottom: 24 }}>
        <Text style={{ fontSize: 38, fontWeight: '700', color: c.gray160, lineHeight: 46, fontFamily: font }}>Blueprint</Text>
        <Text style={{ fontSize: 16, color: c.gray120, marginTop: 8, maxWidth: 700, lineHeight: 26, fontFamily: font }}>
          Full composed screens showing how AX components, LD primitives, icons, colors, and illustrations come together into real app experiences.
        </Text>
      </View>

      {/* Screen Cards */}
      {filtered.map((screen, idx) => (
        <View key={screen.id} nativeID={screen.id}>
          {/* Section divider per recipe */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginHorizontal: 48, marginTop: idx === 0 ? 48 : 64, marginBottom: 24 } as any}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: c.gray160, fontFamily: font }}>
              {screen.title}
            </Text>
            <View style={{ backgroundColor: c.blue10, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2 }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: c.blue100, fontFamily: font }}>1</Text>
            </View>
            <View style={{ flex: 1, height: 1, backgroundColor: c.gray20 }} />
          </View>

          <View style={{ maxWidth: 1400 } as any}>
            {/* Phone + Description side by side */}
            <View style={{ flexDirection: 'row', gap: 48, alignItems: 'flex-start', paddingHorizontal: 48 }}>
              {/* Phone Frame */}
              <View style={{
                flexShrink: 0,
                borderRadius: 44,
                padding: 8,
                backgroundColor: '#1a1a1a',
                boxShadow: '0 25px 80px rgba(0,0,0,0.12)',
              } as any}>
                {screen.component}
              </View>

              {/* Description panel */}
              <View style={{ flex: 1, paddingTop: 16 }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: c.gray160, fontFamily: font, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>
                  Summary
                </Text>
                <Text style={{ fontSize: 16, color: c.gray120, lineHeight: 26, fontFamily: font, marginBottom: 24, maxWidth: 700 }}>
                  {screen.description}
                </Text>

                {/* Patterns breakdown */}
                <Text style={{ fontSize: 13, fontWeight: '700', color: c.gray160, fontFamily: font, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>
                  Patterns
                </Text>
                <View style={{ gap: 6 }}>
                  {(SCREEN_COMPONENTS[screen.id] || []).map((item, i) => (
                    <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <View style={{
                        width: 28, height: 18, borderRadius: 3,
                        backgroundColor: item.lib === 'AX' ? c.blue100 : c.green100,
                        alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Text style={{ fontSize: 9, fontWeight: '700', color: c.white, fontFamily: font }}>{item.lib}</Text>
                      </View>
                      <Text style={{ fontSize: 13, fontWeight: '600', color: c.gray140, fontFamily: font }}>{item.name}</Text>
                      <Text style={{ fontSize: 12, color: c.gray100, fontFamily: font }}>— {item.desc}</Text>
                    </View>
                  ))}
                </View>

                {/* Color tokens used */}
                <Text style={{ fontSize: 13, fontWeight: '700', color: c.gray160, fontFamily: font, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 24, marginBottom: 12 }}>
                  Key Tokens
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {(SCREEN_TOKENS[screen.id] || []).map(tok => (
                    <View key={tok.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: c.gray5, borderRadius: 6, padding: '4px 10px' } as any}>
                      <View style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: tok.hex, borderWidth: 1, borderColor: 'rgba(0,0,0,0.08)' }} />
                      <Text style={{ fontSize: 12, color: c.gray140, fontFamily: font }}>{tok.name}</Text>
                      <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace' }}>{tok.hex}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>
        </View>
      ))}

      {/* Footer spacer */}
      <View style={{ height: 80 }} />
    </View>
  );
};

export const SCREEN_COUNT = SCREEN_ENTRIES.length;
