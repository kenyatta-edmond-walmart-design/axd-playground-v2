/**
 * [AX] AssociateAvatar + TimeChip — extracted from CurrentScreen.tsx
 * Figma node 17898:206736
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { c, sp, rad } from './tokens';
import { placeholderSmUri, placeholderLgUri } from './svgAssets';

export type AvatarRole = 'associate' | 'lead' | 'area-manager' | 'store-manager' | 'human-resources' | 'market-manager' | 'placeholder';

export const AssociateAvatar: React.FC<{
  associateName: string;
  isClockedIn: boolean;
  size?: 'small' | 'large';
  imageUrl?: string;
  role?: AvatarRole;
}> = ({ associateName, isClockedIn, size = 'large', imageUrl, role = 'associate' }) => {
  const dim = size === 'small' ? 40 : 64;
  const isPlaceholder = role === 'placeholder' || !associateName;
  const initials = associateName
    ? associateName.toUpperCase().split(/\s/).slice(0, 3).map(w => w[0]).join('')
    : '';
  const iconDim = size === 'small' ? 16 : 32;

  return (
    <View style={{ width: dim, height: dim }}>
      <View style={{
        width: dim, height: dim, borderRadius: dim / 2, overflow: 'hidden',
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: isPlaceholder ? '#f1f1f2' : '#e9f1fe',
      }}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={{ width: dim, height: dim, borderRadius: dim / 2 }} />
        ) : isPlaceholder ? (
          <Image
            source={{ uri: size === 'small' ? placeholderSmUri : placeholderLgUri }}
            style={{ width: iconDim, height: iconDim }}
          />
        ) : (
          <Text style={{
            color: '#114ab6',
            fontWeight: '400',
            fontSize: size === 'small' ? 16 : 24,
            lineHeight: size === 'small' ? 24 : 32,
          }}>{initials}</Text>
        )}
      </View>
      {!isPlaceholder && (
        <View style={{
          position: 'absolute',
          right: size === 'small' ? 0 : 2,
          top: size === 'small' ? 0 : 2,
          width: 12, height: 12, borderRadius: 6,
          backgroundColor: '#f8f8f8',
          padding: 2,
        }}>
          <View style={{
            width: 8, height: 8, borderRadius: 4, borderWidth: 1,
            ...(isClockedIn
              ? { backgroundColor: '#6DD400', borderColor: '#1D5F02' }
              : { backgroundColor: 'transparent', borderColor: '#46474a' }),
          }} />
        </View>
      )}
    </View>
  );
};

// ── TimeChip ─────────────────────────────────────────────────────────────────
export enum TIME_CHIP_VARIANT { CLOCKEDIN = 'clocked-in', CLOCKEDOUT = 'clocked-out', MEAL = 'meal' }

export const TimeChip: React.FC<{ variant: TIME_CHIP_VARIANT; onPress: () => void; duration?: number; size?: 'small' | 'medium' }> = ({ variant, onPress, duration, size = 'small' }) => {
  const fmt = (m?: number) => !m ? '' : ` ${Math.floor(m / 60)}h ${m % 60}m`;
  const label = variant === TIME_CHIP_VARIANT.CLOCKEDIN ? `Clocked In${fmt(duration)}` : variant === TIME_CHIP_VARIANT.CLOCKEDOUT ? 'Clocked Out' : `Break${fmt(duration)}`;
  const bg = variant === TIME_CHIP_VARIANT.CLOCKEDIN ? c.green10 : variant === TIME_CHIP_VARIANT.CLOCKEDOUT ? c.gray10 : c.orange10;
  const fg = variant === TIME_CHIP_VARIANT.CLOCKEDIN ? c.green100 : variant === TIME_CHIP_VARIANT.CLOCKEDOUT ? c.gray120 : c.warning;
  return (
    <TouchableOpacity onPress={onPress} style={{ backgroundColor: bg, borderRadius: rad.pill, paddingHorizontal: sp._150, paddingVertical: sp._50 }}>
      <Text style={{ color: fg, fontWeight: '700', fontSize: size === 'small' ? 12 : 14 }}>{label}</Text>
    </TouchableOpacity>
  );
};
