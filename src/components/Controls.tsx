/**
 * Control Components — extracted from CurrentScreen.tsx
 * Insight, AssistantButton, LdButton, LdAlert
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { c, sp, rad } from './tokens';
import { sidekickLogoUri, lightbulbUri, squigglyEnabledUri, squigglyPressedUri, infoIconUri } from './svgAssets';

// ── Insight ──────────────────────────────────────────────────────────────────
export const Insight: React.FC<{ message: string; variant: 'intelligence-informed' | 'non-intelligent'; buttonTitle?: string; onButtonPress?: () => void }> = ({ message, variant, buttonTitle, onButtonPress }) => {
  const isAI = variant === 'intelligence-informed';
  return (
    <View style={{ padding: 12, borderRadius: 8, backgroundColor: isAI ? '#e9f1fe' : '#f1f1f2', gap: 16 }}>
      <View style={{ flexDirection: 'row', gap: 4, alignItems: 'flex-start' }}>
        <View style={{ width: 16, height: 16, marginTop: 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
          <Image source={{ uri: isAI ? sidekickLogoUri : lightbulbUri }} style={{ width: 16, height: 16 }} resizeMode="contain" />
        </View>
        <Text style={{ flex: 1, fontSize: 14, lineHeight: 20, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }} numberOfLines={2}>{message}</Text>
      </View>
      {buttonTitle ? (
        <TouchableOpacity onPress={onButtonPress} style={{ paddingVertical: 10, borderRadius: 1000, borderWidth: 1, borderColor: c.gray20, backgroundColor: c.white, alignItems: 'center' }}>
          <Text style={{ fontSize: 14, fontWeight: '700', color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonTitle}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

// ── AssistantButton (Squiggly) ───────────────────────────────────────────────
export const AssistantButton: React.FC<{ onPress?: () => void; size?: number }> = ({ onPress, size = 56 }) => {
  const [pressed, setPressed] = useState(false);
  return (
    <TouchableOpacity
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
      activeOpacity={1}
      accessibilityRole="button"
      accessibilityLabel="Ask Sidekick AI assistant"
      style={{ width: size, height: size }}
    >
      <Image source={{ uri: pressed ? squigglyPressedUri : squigglyEnabledUri }} style={{ width: size, height: size }} />
    </TouchableOpacity>
  );
};

// ── LdButton ─────────────────────────────────────────────────────────────────
export const LdButton: React.FC<{ children: string; variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive'; size?: 'small' | 'medium' | 'large'; isFullWidth?: boolean; disabled?: boolean; onPress?: () => void }> = ({
  children, variant = 'primary', size = 'medium', isFullWidth = false, disabled = false, onPress,
}) => {
  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';
  const isDestructive = variant === 'destructive';
  const height = size === 'small' ? 32 : size === 'medium' ? 40 : 48;
  const fontSize = size === 'small' ? 14 : 16;

  const bg = disabled
    ? (isPrimary || isDestructive ? '#C4C5C7' : 'transparent')
    : isPrimary ? c.blue100
    : isDestructive ? '#DE1C24'
    : 'transparent';
  const fg = disabled
    ? (isPrimary || isDestructive ? c.white : '#C4C5C7')
    : (isPrimary || isDestructive) ? c.white : c.gray160;
  const showBorder = isSecondary || (disabled && !isPrimary && !isDestructive);
  const borderColor = disabled
    ? '#C4C5C7'
    : isSecondary ? c.gray160 : 'transparent';

  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      activeOpacity={disabled ? 1 : 0.7}
      style={{
        height, borderRadius: 20,
        backgroundColor: bg,
        borderWidth: showBorder ? 1.5 : 0,
        borderColor,
        alignItems: 'center', justifyContent: 'center',
        paddingHorizontal: sp._300,
        width: isFullWidth ? '100%' : undefined,
      }}
    >
      <Text style={{ fontSize, fontWeight: '700', color: fg, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{children}</Text>
    </TouchableOpacity>
  );
};

// ── LdLinkButton ────────────────────────────────────────────────────────────
export const LdLinkButton: React.FC<{ children: string; size?: 'small' | 'medium' | 'large'; disabled?: boolean; onPress?: () => void }> = ({
  children, size = 'medium', disabled = false, onPress,
}) => {
  const fontSize = size === 'small' ? 14 : size === 'medium' ? 16 : 18;
  const lineHeight = size === 'small' ? 20 : size === 'medium' ? 24 : 28;
  const fg = disabled ? '#C4C5C7' : '#2E2F32';

  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      activeOpacity={disabled ? 1 : 0.7}
    >
      <Text style={{
        fontSize, lineHeight, fontWeight: '400', color: fg,
        fontFamily: 'EverydaySans, system-ui, sans-serif',
        textDecorationLine: 'underline',
      }}>{children}</Text>
    </TouchableOpacity>
  );
};

// ── LdAlert ──────────────────────────────────────────────────────────────────
export const LdAlert: React.FC<{ variant?: 'info' | 'error' | 'warning' | 'success'; children: React.ReactNode; actionButtonLabel?: string }> = ({
  variant = 'info', children, actionButtonLabel,
}) => {
  const bgMap = { info: '#e6f1fc', error: '#fde8e8', warning: '#fff3cd', success: '#e8f5e9' };
  const borderMap = { info: '#0053e2', error: '#de1c24', warning: '#ffc21f', success: '#1c6e1c' };
  const textMap = { info: '#004ab5', error: '#b91c1c', warning: '#92400e', success: '#166534' };
  return (
    <View style={{
      backgroundColor: bgMap[variant], borderWidth: 1, borderLeftWidth: 4, borderColor: borderMap[variant],
      borderRadius: rad.card, paddingHorizontal: sp._150 - 1, paddingLeft: sp._150 - 4, paddingVertical: sp._150 - 2,
      flexDirection: 'row', alignItems: 'flex-start',
    }}>
      <View style={{ marginRight: sp._100, marginTop: 2 }}>
        <Image source={{ uri: infoIconUri }} style={{ width: 16, height: 16 }} />
      </View>
      <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'flex-start' }}>
        <Text style={{ fontSize: 14, lineHeight: 20, color: textMap[variant], fontFamily: 'EverydaySans, system-ui, sans-serif', marginRight: sp._50, maxWidth: '95%' }}>{children}</Text>
        {actionButtonLabel ? (
          <TouchableOpacity>
            <Text style={{ fontSize: 14, lineHeight: 20, color: textMap[variant], fontFamily: 'EverydaySans, system-ui, sans-serif', textDecorationLine: 'underline' }}>{actionButtonLabel}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};
