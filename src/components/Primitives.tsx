/**
 * Primitive UI Components — extracted from CurrentScreen.tsx
 * Header, Attribute, Divider, ClockedOut, ConfettiDecoration
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { c, sp, rad } from './tokens';
import { ClockIcon } from './icons';
import { CONFETTI_SHAPES } from './svgAssets';

// ── Header ───────────────────────────────────────────────────────────────────
export const Header: React.FC<{ headerTitle: React.ReactNode; AssociateAvatar?: React.ReactNode; headerRight?: React.ReactNode }> = ({ headerTitle, AssociateAvatar: av, headerRight }) => (
  <View style={{ height: 64, backgroundColor: c.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: sp._200, borderBottomWidth: 1, borderBottomColor: c.gray20 }}>
    {av ? <View style={{ marginRight: sp._150 }}>{av}</View> : null}
    <View style={{ flex: 1 }}>{typeof headerTitle === 'string' ? <Text style={{ fontSize: 18, fontWeight: '700', color: c.gray160 }}>{headerTitle}</Text> : headerTitle}</View>
    {headerRight ? <View>{headerRight}</View> : null}
  </View>
);

// ── Attribute ────────────────────────────────────────────────────────────────
export const Attribute: React.FC<{ icon?: React.ReactNode; text: string }> = ({ icon, text }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp._50, height: 20 }}>
    {icon}
    <Text style={{ fontSize: 14, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{text}</Text>
  </View>
);

// ── Divider ──────────────────────────────────────────────────────────────────
export const Divider: React.FC<{ variant?: string }> = ({ variant = 'thin' }) => {
  const h = variant === 'hairline' ? StyleSheet.hairlineWidth : variant === 'thin' ? 1 : variant === 'medium' ? 2 : variant === 'thick' ? 4 : 8;
  return <View style={{ height: h, backgroundColor: c.gray20, width: '100%' }} />;
};

// ── ClockedOut ───────────────────────────────────────────────────────────────
export const ClockedOut: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: sp._400, backgroundColor: c.gray5 }}>
    <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: c.gray10, justifyContent: 'center', alignItems: 'center', marginBottom: sp._300 }}>
      <ClockIcon color={c.gray80} size={32} />
    </View>
    <Text style={{ fontSize: 20, fontWeight: '700', color: c.gray160, textAlign: 'center' }}>{title}</Text>
    {subtitle ? <Text style={{ fontSize: 16, color: c.gray120, textAlign: 'center', marginTop: sp._100 }}>{subtitle}</Text> : null}
  </View>
);

// ── ConfettiDecoration ───────────────────────────────────────────────────────
export const ConfettiDecoration: React.FC = () => (
  <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120, opacity: 0.5, overflow: 'hidden' }} pointerEvents="none">
    {CONFETTI_SHAPES.map((s, i) => (
      <View
        key={i}
        style={{
          position: 'absolute',
          left: `${s.x}%`,
          top: `${s.y}%`,
          width: s.w,
          height: s.h,
          backgroundColor: s.color,
          borderRadius: s.w > s.h ? 1 : 2,
          transform: [{ rotate: `${s.rotate}deg` }],
        }}
      />
    ))}
  </View>
);
