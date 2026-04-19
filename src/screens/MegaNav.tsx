/**
 * MegaNav — Slide-in navigation drawer (AX)
 *
 * Uses CSS transitions + raw HTML divs for the overlay/drawer to avoid
 * React Native Web stacking-context issues. Inner content uses RN components.
 */

import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  LdSearchIcon, LdBarcodeIcon, LdNoteIcon, LdBoxIcon,
  LdReceiptIcon, LdFacilityIcon, LdLinkExternalIcon,
  AxAssociateIcon, LdLinkButton,
} from '../components';

// ─── Design tokens ───────────────────────────────────────────────────────────
const F = {
  navy:    '#002D58',
  blue:    '#0071DC',
  gray140: '#2E2F32',
  gray10:  '#F8F8F8',
  divider: '#E3E4E5',
  white:   '#FFFFFF',
  green:   '#6DD400',
};

// ─── Types ───────────────────────────────────────────────────────────────────
type IconComponent = React.FC<{ color?: string; size?: number }>;
type NavCategory = 'me' | 'inventory' | 'checkout' | 'facility';

export interface MegaNavProps {
  visible: boolean;
  onClose: () => void;
  onNavigate?: (screen: string) => void;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const LEFT_NAV: { key: NavCategory; label: string; Icon: IconComponent }[] = [
  { key: 'me',        label: 'Me',                  Icon: AxAssociateIcon },
  { key: 'inventory', label: 'Inventory',            Icon: LdBoxIcon },
  { key: 'checkout',  label: 'Checkout &\nreturns',  Icon: LdReceiptIcon },
  { key: 'facility',  label: 'Facility\nmanagement', Icon: LdFacilityIcon },
];

const RIGHT_MENUS: Record<NavCategory, { label: string; external?: boolean }[]> = {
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

const RIGHT_TITLES: Record<NavCategory, string> = {
  me: 'Me', inventory: 'Inventory',
  checkout: 'Checkout & returns', facility: 'Facility management',
};

// ─── QuickAction ─────────────────────────────────────────────────────────────
const QuickAction: React.FC<{ Icon: IconComponent; label: string }> = ({ Icon, label }) => (
  <TouchableOpacity style={qa.item} activeOpacity={0.75}>
    <Icon color={F.white} size={20} />
    <Text style={qa.label}>{label}</Text>
  </TouchableOpacity>
);
const qa = StyleSheet.create({
  item:  { alignItems: 'center', gap: 6, width: 72 },
  label: { fontSize: 11, color: F.white, textAlign: 'center' },
});

// ─── MegaNav ─────────────────────────────────────────────────────────────────
export const MegaNav: React.FC<MegaNavProps> = ({ visible, onClose, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<NavCategory>('inventory');

  // Raw CSS styles for overlay + drawer (bypasses RNW stacking-context issues)
  const overlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.22s ease',
    zIndex: 500,
    pointerEvents: visible ? 'auto' : 'none',
  };

  const drawerStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0, left: 0, bottom: 0,
    width: 'calc(100% - 56px)',
    backgroundColor: F.white,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    transform: visible ? 'translateX(0%)' : 'translateX(-100%)',
    transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: 501,
    boxShadow: visible ? '4px 0 12px rgba(0,0,0,0.18)' : 'none',
  };

  return (
    <View style={s.container} pointerEvents={visible ? 'box-none' : 'none'}>
      {/* Overlay — tap to close */}
      <div style={overlayStyle} onClick={onClose} />

      {/* Sliding drawer */}
      <div style={drawerStyle}>
        {/* ── Quick Actions bar (navy) ── */}
        <View style={s.quickBar}>
          <View style={s.clockRow}>
            <View style={s.clockDot} />
            <Text style={s.clockLink}>Time clock</Text>
          </View>
          <View style={s.quickActions}>
            <QuickAction Icon={LdSearchIcon} label="Ask Sam" />
            <View style={s.quickDivider} />
            <QuickAction Icon={LdBarcodeIcon} label="Scan item" />
            <View style={s.quickDivider} />
            <QuickAction Icon={LdNoteIcon} label="Notes" />
          </View>
        </View>

        {/* ── Two-column body ── */}
        <View style={s.body}>
          {/* Left — category icons */}
          <View style={s.leftCol}>
            <View style={s.leftItems}>
              {LEFT_NAV.map(item => {
                const isActive = item.key === activeCategory;
                const { Icon } = item;
                return (
                  <TouchableOpacity
                    key={item.key}
                    style={s.leftItem}
                    onPress={() => setActiveCategory(item.key)}
                    activeOpacity={0.75}
                  >
                    <View style={[s.iconBox, isActive && s.iconBoxActive]}>
                      <Icon color={isActive ? F.white : F.gray140} size={24} />
                    </View>
                    <Text style={[s.iconLabel, isActive && s.iconLabelActive]} numberOfLines={2}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              <View style={s.leftDivider} />
              <TouchableOpacity style={s.gifRow} activeOpacity={0.7}>
                <Text style={s.gifText}>GIF</Text>
                <LdLinkExternalIcon color={F.gray140} size={12} />
              </TouchableOpacity>
              <View style={s.leftDivider} />
            </View>

            <LdLinkButton size="small">Sign out</LdLinkButton>
          </View>

          {/* Vertical divider */}
          <View style={s.vertDivider} />

          {/* Right — menu items */}
          <ScrollView style={s.rightCol} contentContainerStyle={s.rightContent} showsVerticalScrollIndicator={false}>
            <Text style={s.pageTitle}>{RIGHT_TITLES[activeCategory]}</Text>

            {RIGHT_MENUS[activeCategory].map((item, i) => (
              <TouchableOpacity key={i} style={s.menuItem} activeOpacity={0.7} onPress={() => {
                if (onNavigate) {
                  const slug = item.label.toLowerCase().replace(/\s+/g, '-');
                  onClose();
                  onNavigate(slug);
                }
              }}>
                <Text style={s.menuItemText}>{item.label}</Text>
                {item.external && <LdLinkExternalIcon color={F.gray140} size={12} />}
              </TouchableOpacity>
            ))}

            <View style={s.footerDivider} />

            {[
              { label: 'Give app feedback' },
              { label: 'Share an idea or concern', external: true },
              { label: 'Settings' },
              { label: "What's new" },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={s.menuItem} activeOpacity={0.7}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Text style={s.menuItemText}>{item.label}</Text>
                  {item.external && <LdLinkExternalIcon color={F.blue} size={12} />}
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </div>
    </View>
  );
};

// ─── Styles ──────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  container:   { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 499 },
  quickBar:    { backgroundColor: F.navy, paddingHorizontal: 16, paddingTop: 20, paddingBottom: 20, gap: 16 },
  clockRow:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  clockDot:    { width: 10, height: 10, borderRadius: 5, backgroundColor: F.green },
  clockLink:   { color: F.white, fontSize: 14, textDecorationLine: 'underline' },
  quickActions:{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 8 },
  quickDivider:{ width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.2)' },
  body:        { flex: 1, flexDirection: 'row' },
  leftCol:     { width: 96, paddingVertical: 16, paddingHorizontal: 12, justifyContent: 'space-between', alignItems: 'center' },
  leftItems:   { alignItems: 'center', gap: 14, width: '100%' },
  leftItem:    { alignItems: 'center', gap: 4, width: 68 },
  iconBox:     { width: 68, height: 68, borderRadius: 10, backgroundColor: F.gray10, justifyContent: 'center', alignItems: 'center' },
  iconBoxActive:{ backgroundColor: F.blue },
  iconLabel:   { fontSize: 10, color: F.gray140, textAlign: 'center', lineHeight: 12 },
  iconLabelActive: { color: F.blue, fontWeight: '700' },
  leftDivider: { height: 1, backgroundColor: F.divider, alignSelf: 'stretch' },
  gifRow:      { flexDirection: 'row', alignItems: 'center', gap: 4 },
  gifText:     { fontSize: 14, color: F.gray140 },
  vertDivider: { width: 1, backgroundColor: F.divider },
  rightCol:    { flex: 1 },
  rightContent:{ padding: 16 },
  pageTitle:   { fontSize: 15, fontWeight: '700', color: F.gray140, marginBottom: 4 },
  menuItem:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 },
  menuItemText:{ fontSize: 14, color: F.gray140, flex: 1 },
  footerDivider:{ height: 1, backgroundColor: F.divider, marginVertical: 6 },
});
