/**
 * Segmented Controls — extracted from CurrentScreen.tsx
 * LdSegmented (LD 3.5 pill-toggle) + AxSegmentedControl (AX bordered)
 * Figma node 202:367666
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { c } from './tokens';

// ── LD Segmented (pill-toggle style) ─────────────────────────────────────────
export const LdSegmented: React.FC<{
  segments: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
  size?: 'small' | 'large';
  disabled?: boolean;
}> = ({ segments, selectedIndex, onChange, size = 'small', disabled = false }) => {
  const paddingV = size === 'small' ? 4 : 8;
  return (
    <View style={{ flexDirection: 'row', borderRadius: 4, padding: 2, backgroundColor: c.gray20, alignItems: 'stretch' }} accessibilityRole="radiogroup">
      {segments.map((label, i) => {
        const isSelected = selectedIndex === i;
        const isDisabled = disabled;
        return (
          <TouchableOpacity
            key={i}
            onPress={() => !isDisabled && onChange(i)}
            activeOpacity={0.7}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected, disabled: isDisabled }}
            style={{ flex: 1, borderRadius: 4, paddingVertical: paddingV, justifyContent: 'center', backgroundColor: isSelected ? c.white : 'transparent' }}
          >
            <Text style={{ fontSize: 14, lineHeight: 20, fontWeight: isSelected ? '700' : '400', color: isDisabled ? '#abacad' : c.gray160, textAlign: 'center', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

// ── AX Segmented Control Group (bordered button-group style) ─────────────────
export const AxSegmentedControl: React.FC<{
  segments: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
  size?: 'small' | 'large';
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
              flex: 1, backgroundColor: c.white,
              borderWidth: isSelected ? 2 : 1, borderColor: c.gray160,
              paddingVertical: 12, paddingHorizontal: 16,
              minHeight: 44, minWidth: 44,
              alignItems: 'center', justifyContent: 'center',
              marginRight: isLast ? 0 : -0.5,
              borderTopLeftRadius: isFirst ? 8 : 0, borderBottomLeftRadius: isFirst ? 8 : 0,
              borderTopRightRadius: isLast ? 8 : 0, borderBottomRightRadius: isLast ? 8 : 0,
              zIndex: isSelected ? 1 : 0,
            }}
          >
            <Text style={{ fontSize: 14, lineHeight: 20, fontWeight: isSelected ? '700' : '400', color: c.gray160, textAlign: 'center', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
