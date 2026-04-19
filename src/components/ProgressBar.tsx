/**
 * ProgressBar — Horizontal progress track with fill
 * ─────────────────────────────────────────────────────────────────────────────
 * Ported from mw-home into 3205 canonical component library.
 * Auto-switches to success color when value reaches 100%.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { color, radius } from '../sandbox/bridgeTokens';

export interface ProgressBarProps {
  value: number;
  total?: number;
  height?: number;
  fillColor?: string;
  completeColor?: string;
  trackColor?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  total,
  height = 8,
  fillColor = color.brandInteractive,
  completeColor = color.success,
  trackColor = color.divider,
}) => {
  const pct = total ? Math.min((value / total) * 100, 100) : Math.min(value, 100);
  const isComplete = pct >= 100;
  const barColor = isComplete ? completeColor : fillColor;
  const borderRadius = height / 2;

  return (
    <View style={[s.track, { height, backgroundColor: trackColor, borderRadius }]}>
      {pct > 0 && (
        <View
          style={[s.fill, { width: `${pct}%`, backgroundColor: barColor, borderRadius }]}
        />
      )}
    </View>
  );
};

const s = StyleSheet.create({
  track: { overflow: 'hidden' },
  fill:  { height: '100%' },
});
