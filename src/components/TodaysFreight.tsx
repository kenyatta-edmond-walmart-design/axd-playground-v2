/**
 * [AX] Today's Freight Widget — extracted from CurrentScreen.tsx
 * Figma node 202:361760
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { c } from './tokens';
import { truckIconUri, alertWarningUri } from './svgAssets';
import { GOAL_ILLUSTRATION_SVGS } from '../screens/goalIllustrationData';

const truckGoalUri = GOAL_ILLUSTRATION_SVGS['Truck'] || '';

export interface FreightAttribute {
  boldValue: string;
  description: string;
}

export interface TodaysFreightProps {
  attributes: FreightAttribute[];
  alertMessage?: string;
  buttonLabel?: string;
  onButtonPress?: () => void;
}

export const TodaysFreight: React.FC<TodaysFreightProps> = ({ attributes, alertMessage, buttonLabel = "View today's freight", onButtonPress }) => (
  <View style={{ backgroundColor: c.white, paddingHorizontal: 16, paddingVertical: 24 }}>
    <View style={{ gap: 16 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <View style={{ flex: 1, gap: 8 }}>
          <View style={{ gap: 4 }}>
            <Text style={{ fontSize: 24, fontWeight: '700', lineHeight: 32, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Today's freight</Text>
            <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>See trucks arriving in your store.</Text>
          </View>
          <View style={{ paddingTop: 8, gap: 4 }}>
            {attributes.map((attr, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                <Image source={{ uri: truckIconUri }} style={{ width: 24, height: 24, flexShrink: 0 }} resizeMode="contain" />
                <View style={{ flex: 1, flexDirection: 'row', gap: 4, alignItems: 'center' }}>
                  <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{attr.boldValue}</Text>
                  <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{attr.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
        <Image source={{ uri: truckGoalUri }} style={{ width: 80, height: 80, borderRadius: 40, flexShrink: 0 }} resizeMode="cover" />
      </View>
      {alertMessage ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#fff9e9', borderWidth: 1, borderColor: '#995213', borderRadius: 4, paddingHorizontal: 12, paddingVertical: 8, overflow: 'hidden' }}>
          <View style={{ position: 'absolute', left: -1, top: -1, bottom: -1, width: 4, backgroundColor: '#995213', borderTopLeftRadius: 4, borderBottomLeftRadius: 4 }} />
          <Image source={{ uri: alertWarningUri }} style={{ width: 16, height: 16, flexShrink: 0 }} resizeMode="contain" />
          <Text style={{ flex: 1, fontSize: 14, lineHeight: 20, color: '#662b0d', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{alertMessage}</Text>
        </View>
      ) : null}
      <TouchableOpacity onPress={onButtonPress} style={{ backgroundColor: c.white, borderWidth: 1, borderColor: c.gray160, borderRadius: 1000, height: 40, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonLabel}</Text>
      </TouchableOpacity>
    </View>
  </View>
);
