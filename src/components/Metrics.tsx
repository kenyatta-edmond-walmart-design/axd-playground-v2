/**
 * Metric Components — extracted from CurrentScreen.tsx
 * Metric, OutcomeMetricCard, TeamMetricCard
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { c, sp, rad } from './tokens';
import { arrowUpUri, arrowDownUri, facilityIconUri, chevronRightDarkUri } from './svgAssets';

// ── Metric ────────────────────────────────────────────────────────────────────
export const Metric: React.FC<{ value: string; variant?: string; title?: string; label?: string; timescope?: string; valueUnit?: string; otherUnit?: string; isLoading?: boolean }> = ({
  value, variant = 'neutral', title, label, timescope, valueUnit, otherUnit, isLoading,
}) => {
  const trendColor = variant?.startsWith('positive') ? c.success : variant?.startsWith('negative') ? c.error : c.gray120;
  const arrow = variant === 'positiveUp' || variant === 'negativeUp' ? '↑' : variant === 'positiveDown' || variant === 'negativeDown' ? '↓' : '';
  if (isLoading) {
    return (
      <View style={{ flex: 1, padding: sp._150, backgroundColor: c.white, borderRadius: rad.card, borderWidth: 1, borderColor: c.gray20 }}>
        <View style={{ height: 34, width: '70%', backgroundColor: c.gray20, borderRadius: rad.tag, marginBottom: sp._100 }} />
        <View style={{ height: 12, width: '50%', backgroundColor: c.gray10, borderRadius: rad.tag }} />
      </View>
    );
  }
  return (
    <View style={{ flex: 1, padding: sp._150, backgroundColor: c.white, borderRadius: rad.card, borderWidth: 1, borderColor: c.gray20 }}>
      {timescope ? <Text style={{ fontSize: 12, color: c.gray120, marginBottom: sp._50 }}>{timescope}</Text> : null}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: sp._25 }}>
        <Text style={{ fontSize: 26, fontWeight: '700', color: c.gray160 }}>{value}</Text>
        {valueUnit ? <Text style={{ fontSize: 18, fontWeight: '700', color: c.gray160, paddingBottom: 2 }}>{valueUnit}</Text> : null}
        {otherUnit ? <Text style={{ fontSize: 12, color: c.gray120, paddingBottom: 2 }}>{otherUnit}</Text> : null}
      </View>
      {title ? <Text style={{ fontSize: 12, color: c.gray120, marginTop: sp._50 }}>{title}</Text> : null}
      {label ? <Text style={{ fontSize: 12, color: trendColor, fontWeight: '700', marginTop: sp._25 }}>{arrow ? `${arrow} ` : ''}{label}</Text> : null}
    </View>
  );
};

// ── OutcomeMetricCard ─────────────────────────────────────────────────────────

export interface OutcomeMetric {
  value: string;
  valueUnit?: string;
  label: string;
  timescope: string;
  trendValue: string;
  trendUnit?: string;
  trendDirection: 'up' | 'down';
  trendSentiment: 'positive' | 'negative';
}

export const OutcomeMetricItem: React.FC<{ metric: OutcomeMetric }> = ({ metric }) => {
  const trendColor = metric.trendSentiment === 'positive' ? '#2a8703' : '#ea1100';
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 12, lineHeight: 16, color: '#515357', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.timescope}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', lineHeight: 32, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.value}</Text>
        {metric.valueUnit ? <Text style={{ fontSize: 24, fontWeight: '400', lineHeight: 32, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.valueUnit}</Text> : null}
      </View>
      <Text style={{ fontSize: 14, lineHeight: 20, color: '#515357', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingTop: 4 }}>
        <Image source={{ uri: metric.trendDirection === 'up' ? arrowUpUri : arrowDownUri }} style={{ width: 16, height: 16 }} />
        <Text style={{ fontSize: 12, lineHeight: 16, color: trendColor, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.trendValue}</Text>
        {metric.trendUnit ? <Text style={{ fontSize: 12, lineHeight: 16, color: trendColor, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{metric.trendUnit}</Text> : null}
      </View>
    </View>
  );
};

export const OutcomeMetricCard: React.FC<{
  title: string;
  metrics: OutcomeMetric[];
  buttonLabel?: string;
  onButtonPress?: () => void;
}> = ({ title, metrics, buttonLabel, onButtonPress }) => (
  <View style={{ backgroundColor: c.white, borderRadius: 8, padding: 16, gap: 16 }}>
    <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{title}</Text>
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {metrics.map((m, i) => (
        <React.Fragment key={i}>
          {i > 0 && <View style={{ width: 1, backgroundColor: c.gray20, alignSelf: 'stretch' }} />}
          <OutcomeMetricItem metric={m} />
        </React.Fragment>
      ))}
    </View>
    {buttonLabel ? (
      <TouchableOpacity onPress={onButtonPress} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 12, alignItems: 'center' }}>
        <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonLabel}</Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

// ── TeamMetricCard ────────────────────────────────────────────────────────────

export interface TeamMetricCardProps {
  icon?: string;
  attributeLabel: string;
  message: string;
  onPress?: () => void;
}

export const TeamMetricCard: React.FC<TeamMetricCardProps> = ({ icon, attributeLabel, message, onPress }) => {
  const content = (
    <View style={{ backgroundColor: c.white, borderRadius: 8, padding: 16, gap: 16, overflow: 'hidden' }}>
      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
        <View style={{ flex: 1, gap: 4, minWidth: 0 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <View style={{ marginRight: 4, paddingTop: 2 }}>
              <Image source={{ uri: icon || facilityIconUri }} style={{ width: 16, height: 16 }} resizeMode="contain" />
            </View>
            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{attributeLabel}</Text>
          </View>
          <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{message}</Text>
        </View>
        <Image source={{ uri: chevronRightDarkUri }} style={{ width: 24, height: 24, flexShrink: 0 }} resizeMode="contain" />
      </View>
    </View>
  );
  if (onPress) {
    return <TouchableOpacity onPress={onPress} activeOpacity={0.7}>{content}</TouchableOpacity>;
  }
  return content;
};
