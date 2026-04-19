/**
 * [LD] BottomSheet + SuccessBottomSheetContent — extracted from CurrentScreen.tsx
 * Figma nodes 9541:2212, 24251:31267
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView as RNScrollView } from 'react-native';
import { c } from './tokens';
import { closeIconUri, sidekickLogoUri } from './svgAssets';
import { LdClockIcon16, LdUserIcon16 } from './icons';
import { Tag } from './Tag';
import { ConfettiDecoration } from './Primitives';

export interface BottomSheetProps {
  isOpen: boolean;
  title?: React.ReactNode;
  onClose: () => void;
  actions?: React.ReactNode;
  showCloseHandle?: boolean;
  hideCloseIcon?: boolean;
  noPadding?: boolean;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen, title, onClose, actions, showCloseHandle = false, hideCloseIcon = false, noPadding = false, children,
}) => {
  if (!isOpen) return null;
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000 }}>
      <TouchableOpacity activeOpacity={1} onPress={onClose} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)' }} />
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: c.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: 8, shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.25, shadowRadius: 3.84, maxHeight: '80%' }}>
        {showCloseHandle ? (
          <View style={{ alignSelf: 'center', height: 4, width: 32, backgroundColor: '#c1c2c3', borderRadius: 4, marginBottom: 8 }} />
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 8, paddingTop: title ? 8 : 0 }}>
          {!hideCloseIcon ? (
            <TouchableOpacity onPress={onClose} hitSlop={{ top: 16, right: 16, bottom: 16, left: 16 }} style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center', marginRight: -6 }}>
              <Image source={{ uri: closeIconUri }} style={{ width: 16, height: 16 }} />
            </TouchableOpacity>
          ) : null}
          {title ? (
            <View style={{ flex: 1, justifyContent: 'flex-start' }}>
              {typeof title === 'string' ? (
                <Text style={{ fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, textAlign: 'left', paddingLeft: 8, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{title}</Text>
              ) : title}
            </View>
          ) : null}
        </View>
        <RNScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: noPadding ? 0 : 16, paddingBottom: actions ? 0 : 24 }} bounces={false}>
          {children}
        </RNScrollView>
        {actions ? (
          <View style={{ paddingHorizontal: 16, paddingBottom: 24, paddingTop: 16 }}>{actions}</View>
        ) : null}
      </View>
    </View>
  );
};

// ── SuccessBottomSheetContent ─────────────────────────────────────────────────

export interface SuccessBottomSheetProps {
  variant: '1st shift' | '3rd shift';
  confetti?: boolean;
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  upNextGoal?: {
    category: string;
    title: string;
    timeEstimate: string;
    assignee: string;
  };
  onButtonPress?: () => void;
  onClose?: () => void;
  onViewDetails?: () => void;
  onBackToActions?: () => void;
}

export const SuccessBottomSheetContent: React.FC<SuccessBottomSheetProps> = ({
  variant, confetti = true, title = 'Action complete!', subtitle = 'You completed an action and helped your team.', buttonLabel = 'Back to my actions', upNextGoal, onButtonPress, onClose, onViewDetails, onBackToActions,
}) => (
  <View style={{ backgroundColor: c.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: 16, overflow: 'hidden', position: 'relative' }}>
    {confetti ? <ConfettiDecoration /> : null}
    <TouchableOpacity onPress={onClose} style={{ position: 'absolute', top: 16, right: 16, width: 32, height: 32, alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
      <Image source={{ uri: closeIconUri }} style={{ width: 16, height: 16 }} />
    </TouchableOpacity>
    <View style={{ alignItems: 'center', paddingHorizontal: 48, paddingTop: 40, paddingBottom: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '700', lineHeight: 32, color: c.gray160, textAlign: 'center', fontFamily: 'EverydaySans, system-ui, sans-serif', marginBottom: 8 }}>{title}</Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray160, textAlign: 'center', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{subtitle}</Text>
    </View>
    {variant === '3rd shift' && upNextGoal ? (
      <View style={{ backgroundColor: '#E9F1FE', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, gap: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Up next</Text>
        <View style={{ backgroundColor: c.white, borderRadius: 8, padding: 16, borderWidth: 1, borderColor: c.gray20, gap: 6 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{upNextGoal.category}</Text>
            <Tag color="brand" variant="tertiary">Up next</Tag>
          </View>
          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            <View style={{ width: 16, height: 16, alignItems: 'center', justifyContent: 'center' }}>
              <Image source={{ uri: sidekickLogoUri }} style={{ width: 11, height: 16 }} resizeMode="contain" />
            </View>
            <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.blue100, fontFamily: 'EverydaySans, system-ui, sans-serif', flex: 1 }}>{upNextGoal.title}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            <LdClockIcon16 color={c.gray100} size={16} />
            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{upNextGoal.timeEstimate}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            <LdUserIcon16 color={c.gray100} size={16} />
            <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{upNextGoal.assignee}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={onViewDetails} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 12, alignItems: 'center' }}>
          <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>View details</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onBackToActions} style={{ alignItems: 'center', paddingVertical: 8 }}>
          <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray160, textDecorationLine: 'underline', fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonLabel}</Text>
        </TouchableOpacity>
      </View>
    ) : (
      <View style={{ paddingHorizontal: 16 }}>
        <TouchableOpacity onPress={onButtonPress} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 12, alignItems: 'center' }}>
          <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{buttonLabel}</Text>
        </TouchableOpacity>
      </View>
    )}
    <View style={{ height: 24 }} />
  </View>
);
