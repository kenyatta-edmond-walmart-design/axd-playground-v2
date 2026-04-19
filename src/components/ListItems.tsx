/**
 * List Item Components — extracted from CurrentScreen.tsx
 * ActionListItem, GoalListItem, ListItemSkeleton
 */

import React from 'react';
import { View, Text, Image } from 'react-native';
import { c, sp, rad } from './tokens';
import { sidekickUri, chevronRightUri } from './svgAssets';

// ── ListItemSkeleton ─────────────────────────────────────────────────────────
export const ListItemSkeleton: React.FC<{ lineCount?: number }> = ({ lineCount = 2 }) => (
  <View style={{ padding: sp._200, gap: sp._100 }}>
    {Array.from({ length: lineCount }).map((_, i) => (
      <View key={i} style={{ height: i === 0 ? 16 : 12, width: i === 0 ? '65%' : '45%', backgroundColor: i === 0 ? c.gray20 : c.gray10, borderRadius: rad.tag }} />
    ))}
  </View>
);

// ── GoalListItem ─────────────────────────────────────────────────────────────
export const GoalListItem: React.FC<{ title: string; statusTag?: React.ReactNode; showDivider?: boolean }> = ({ title, statusTag, showDivider }) => (
  <View>
    <View style={{ flexDirection: 'row', alignItems: 'center', padding: sp._200, gap: sp._150 }}>
      <View style={{ width: 48, height: 48, borderRadius: rad.tag, backgroundColor: c.gray20 }} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: c.gray160 }}>{title}</Text>
        {statusTag ? <View style={{ marginTop: sp._50 }}>{statusTag}</View> : null}
      </View>
      <Text style={{ fontSize: 22, color: c.gray80 }}>›</Text>
    </View>
    {showDivider ? <View style={{ height: 1, backgroundColor: c.gray20, marginHorizontal: sp._200 }} /> : null}
  </View>
);

// ── ActionListItem ───────────────────────────────────────────────────────────
export const ActionListItem: React.FC<{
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
}> = ({
  title, actionType, description, eyebrowText, showDivider, isLoading, statusTag, insight, alert, disabled, sidekickAssigned, attributes, buttonGroup,
}) => {
  if (isLoading) {
    return (
      <View style={{ paddingHorizontal: sp._200, paddingVertical: sp._200 }}>
        <View style={{ height: 16, width: '60%', backgroundColor: c.gray20, borderRadius: rad.tag, marginBottom: sp._100 }} />
        <View style={{ height: 12, width: '40%', backgroundColor: c.gray10, borderRadius: rad.tag }} />
      </View>
    );
  }
  return (
    <View style={{ paddingHorizontal: sp._200 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingVertical: sp._200 }}>
        <View style={{ flex: 1 }}>
          {/* "title + tag" row — eyebrow + title left, statusTag top-right (Figma: items-start) */}
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: sp._100 }}>
            {/* "goal + title" column — eyebrow then title, flex: 1 */}
            <View style={{ flex: 1, gap: sp._50 }}>
              {eyebrowText ? <Text style={{ fontSize: 12, lineHeight: 16, color: '#515357', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{eyebrowText}</Text> : null}
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: sp._100 }}>
                {sidekickAssigned ? (
                  <View style={{ paddingTop: sp._50 }}>
                    <Image source={{ uri: sidekickUri }} style={{ width: 16, height: 16 }} />
                  </View>
                ) : null}
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: disabled ? c.gray40 : sidekickAssigned ? c.blue100 : c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{title}</Text>
                </View>
              </View>
            </View>
            {/* statusTag — top-aligned with eyebrow */}
            {statusTag ? <View style={{ flexShrink: 0 }}>{statusTag}</View> : null}
          </View>
          {description ? <Text style={{ fontSize: 14, color: c.gray120, marginTop: sp._25, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{description}</Text> : null}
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
