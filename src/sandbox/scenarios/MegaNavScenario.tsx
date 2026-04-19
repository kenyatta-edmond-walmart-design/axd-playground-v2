/**
 * MegaNav Scenario — Standalone MegaNav overlay for Sandbox preview
 * ─────────────────────────────────────────────────────────────────────
 * Migrated from preview-app/src/screens/MegaNav.tsx
 * Rewired from @shared → 3205 bridge tokens
 */

import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// ── Tokens ───────────────────────────────────────────────────────────
const NAVY    = '#002D58';
const BLUE    = '#0071DC';
const TEXT    = '#2E2F32';
const GRAY_BG = '#F8F8F8';
const DIVIDER = '#E3E4E5';
const WHITE   = '#FFFFFF';
const GREEN   = '#6DD400';

// ── Types ────────────────────────────────────────────────────────────
type Category = 'me' | 'inventory' | 'checkout' | 'facility';

export interface MegaNavProps {
  visible: boolean;
  onClose: () => void;
  onNavigate?: (screen: string) => void;
}

// ── Data ─────────────────────────────────────────────────────────────
const LEFT_NAV: { key: Category; label: string; emoji: string }[] = [
  { key: 'me',        label: 'Me',                  emoji: '👤' },
  { key: 'inventory', label: 'Inventory',            emoji: '📦' },
  { key: 'checkout',  label: 'Checkout &\nreturns',  emoji: '🧾' },
  { key: 'facility',  label: 'Facility\nmanagement', emoji: '🏪' },
];

const MENUS: Record<Category, { label: string; external?: boolean }[]> = {
  me: [
    { label: 'My schedule' }, { label: 'My pay' }, { label: 'My benefits' },
    { label: 'My time off' }, { label: 'My team' }, { label: 'Training' },
  ],
  inventory: [
    { label: 'Aisle locations' }, { label: 'Features' }, { label: 'Item information' },
    { label: 'Manager approvals' }, { label: 'Modulars' }, { label: 'Pinpoint' },
    { label: 'Price changes' }, { label: 'Receiving' }, { label: 'RFID scanning' },
    { label: 'Shelf availability' }, { label: 'Topstock' }, { label: 'VizPick' },
  ],
  checkout: [
    { label: 'Register management' }, { label: 'Returns' },
    { label: 'Self checkout' }, { label: 'Team lift' },
  ],
  facility: [
    { label: 'Asset protection' }, { label: 'Cleaning & maintenance' },
    { label: 'Energy & utilities' }, { label: 'Safety' },
  ],
};

const TITLES: Record<Category, string> = {
  me: 'Me', inventory: 'Inventory',
  checkout: 'Checkout & returns', facility: 'Facility management',
};

// ── QuickAction ──────────────────────────────────────────────────────
const QuickAction: React.FC<{ emoji: string; label: string }> = ({ emoji, label }) => (
  <TouchableOpacity style={qa.item} activeOpacity={0.75}>
    <Text style={qa.emoji}>{emoji}</Text>
    <Text style={qa.label}>{label}</Text>
  </TouchableOpacity>
);
const qa = StyleSheet.create({
  item:  { alignItems: 'center', gap: 6, width: 72 },
  emoji: { fontSize: 22, color: WHITE },
  label: { fontSize: 11, color: WHITE, textAlign: 'center' },
});

// ── MegaNav ──────────────────────────────────────────────────────────
export const MegaNav: React.FC<MegaNavProps> = ({ visible, onClose, onNavigate }) => {
  const [category, setCategory] = useState<Category>('inventory');

  const drawerStyle = {
    position: 'absolute' as const,
    top: 0, left: 0, bottom: 0, width: 'calc(100% - 42px)',
    backgroundColor: WHITE,
    flexDirection: 'column' as const,
    transform: visible ? 'translateX(0%)' : 'translateX(-100%)',
    transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: 501,
    display: 'flex' as const,
    overflow: 'hidden' as const,
  };

  const overlayStyle = {
    position: 'absolute' as const,
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.22s ease',
    zIndex: 500,
    pointerEvents: visible ? 'auto' as const : 'none' as const,
  };

  return (
    <View style={s.container} pointerEvents={visible ? 'box-none' : 'none'}>
      {/* @ts-ignore — web-only transition */}
      <div style={overlayStyle} onClick={onClose} />
      {/* @ts-ignore — web-only transition */}
      <div style={drawerStyle}>
        {/* Quick Actions (navy bar) */}
        <View style={s.quickBar}>
          <View style={s.clockRow}>
            <View style={s.clockDot} />
            <Text style={s.clockLink}>Time clock</Text>
          </View>
          <View style={s.quickRow}>
            <QuickAction emoji="🔍" label="Ask Sam" />
            <View style={s.qDivider} />
            <QuickAction emoji="▦" label="Scan item" />
            <View style={s.qDivider} />
            <QuickAction emoji="📝" label="Notes" />
          </View>
        </View>

        {/* Two-column body */}
        <View style={s.body}>
          {/* Left — category icons */}
          <View style={s.leftCol}>
            <View style={s.leftItems}>
              {LEFT_NAV.map(item => {
                const active = item.key === category;
                return (
                  <TouchableOpacity key={item.key} style={s.leftItem} onPress={() => setCategory(item.key)} activeOpacity={0.75}>
                    <View style={[s.iconBox, active && s.iconBoxActive]}>
                      <Text style={s.iconEmoji}>{item.emoji}</Text>
                    </View>
                    <Text style={[s.iconLabel, active && s.iconLabelActive]} numberOfLines={2}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              <View style={s.hDivider} />
              <TouchableOpacity style={s.gifRow} activeOpacity={0.7}>
                <Text style={s.gifText}>GIF</Text>
                <Text style={s.extIcon}>↗</Text>
              </TouchableOpacity>
              <View style={s.hDivider} />
            </View>
            <TouchableOpacity style={s.signOut} activeOpacity={0.8}>
              <Text style={s.signOutText}>Sign out</Text>
            </TouchableOpacity>
          </View>

          <View style={s.vDivider} />

          {/* Right — menu items */}
          <ScrollView style={s.right} contentContainerStyle={s.rightContent} showsVerticalScrollIndicator={false}>
            <Text style={s.pageTitle}>{TITLES[category]}</Text>
            {MENUS[category].map((item, i) => (
              <TouchableOpacity key={i} style={s.menuItem} activeOpacity={0.7} onPress={() => {
                if (onNavigate) {
                  const slug = item.label.toLowerCase().replace(/\s+/g, '-');
                  onClose();
                  onNavigate(slug);
                }
              }}>
                <Text style={s.menuText}>{item.label}</Text>
                {item.external && <Text style={s.extBlue}>↗</Text>}
              </TouchableOpacity>
            ))}
            <View style={s.footDivider} />
            {[
              { label: 'Give app feedback' },
              { label: 'Share an idea or concern', external: true },
              { label: 'Settings' },
              { label: "What's new" },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={s.menuItem} activeOpacity={0.7}>
                <Text style={s.menuText}>{item.label}</Text>
                {item.external && <Text style={s.extBlue}>↗</Text>}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </div>
    </View>
  );
};

// ── MegaNavScenario — standalone wrapper for Sandbox preview ─────────
// Shows the MegaNav in a toggle-able state with a minimal background.
export const MegaNavScenario: React.FC<{ onNavigate?: (screen: string) => void }> = ({ onNavigate }) => {
  const [open, setOpen] = React.useState(true);
  return (
    <View style={{ flex: 1, backgroundColor: '#F8F8F8', position: 'relative' }}>
      {/* Minimal app background */}
      <View style={{ height: 72, backgroundColor: '#0053E2' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <TouchableOpacity
          style={{ backgroundColor: '#0053E2', borderRadius: 24, paddingHorizontal: 24, paddingVertical: 12 }}
          onPress={() => setOpen(true)}
          activeOpacity={0.8}
        >
          <Text style={{ color: '#ffffff', fontWeight: '700', fontSize: 15 }}>Open MegaNav ☰</Text>
        </TouchableOpacity>
      </View>
      <MegaNav visible={open} onClose={() => setOpen(false)} onNavigate={onNavigate} />
    </View>
  );
};

// ── Styles ───────────────────────────────────────────────────────────
const s = StyleSheet.create({
  container:      { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 499 },
  quickBar:       { backgroundColor: NAVY, paddingHorizontal: 16, paddingTop: 20, paddingBottom: 20, gap: 16 },
  clockRow:       { flexDirection: 'row', alignItems: 'center', gap: 8 },
  clockDot:       { width: 10, height: 10, borderRadius: 5, backgroundColor: GREEN },
  clockLink:      { color: WHITE, fontSize: 14, textDecorationLine: 'underline' },
  quickRow:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 8 },
  qDivider:       { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.2)' },
  body:           { flex: 1, flexDirection: 'row' },
  leftCol:        { width: 96, paddingVertical: 16, paddingHorizontal: 12, justifyContent: 'space-between', alignItems: 'center' },
  leftItems:      { alignItems: 'center', gap: 14, width: '100%' },
  leftItem:       { alignItems: 'center', gap: 4, width: 68 },
  iconBox:        { width: 68, height: 68, borderRadius: 10, backgroundColor: GRAY_BG, justifyContent: 'center', alignItems: 'center' },
  iconBoxActive:  { backgroundColor: BLUE },
  iconEmoji:      { fontSize: 24 },
  iconLabel:      { fontSize: 10, color: TEXT, textAlign: 'center', lineHeight: 13 },
  iconLabelActive:{ color: BLUE, fontWeight: '700' },
  hDivider:       { height: 1, backgroundColor: DIVIDER, alignSelf: 'stretch' },
  gifRow:         { flexDirection: 'row', alignItems: 'center', gap: 4 },
  gifText:        { fontSize: 14, color: TEXT },
  extIcon:        { fontSize: 12, color: TEXT },
  extBlue:        { fontSize: 12, color: BLUE },
  signOut:        { borderWidth: 1, borderColor: TEXT, borderRadius: 20, paddingVertical: 7, paddingHorizontal: 16 },
  signOutText:    { fontSize: 13, color: TEXT },
  vDivider:       { width: 1, backgroundColor: DIVIDER },
  right:          { flex: 1 },
  rightContent:   { padding: 16 },
  pageTitle:      { fontSize: 15, fontWeight: '700', color: TEXT, marginBottom: 4 },
  menuItem:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 },
  menuText:       { fontSize: 14, color: TEXT, flex: 1 },
  footDivider:    { height: 1, backgroundColor: DIVIDER, marginVertical: 6 },
});
