/**
 * [AX] TeamSwitcher Components — extracted from CurrentScreen.tsx
 * TeamSwitcher, TeamCard, TeamSwitcherBottomSheetContent, TeamSwitcherDemo
 * Figma node 202:361764
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { c, sp } from './tokens';
import { chevronDownUri, searchIconGrayUri, closeXCsUri } from './svgAssets';
import { TEAM_ILLUSTRATION_SVGS } from '../screens/teamIllustrationData';
import { BottomSheet } from './BottomSheet';

// ── Team Categories ──────────────────────────────────────────────────────────
export const TEAM_CATEGORIES: { category: string; teams: { name: string; illustrationKey: string }[] }[] = [
  { category: 'Asset Protection', teams: [
    { name: 'Asset Protection', illustrationKey: 'Asset Protection' },
  ]},
  { category: 'Digital', teams: [
    { name: 'Digital', illustrationKey: 'Digital' },
  ]},
  { category: 'Food & Consumables', teams: [
    { name: 'Deli/Bakery', illustrationKey: 'Deli & Bakery' },
    { name: 'Food/Consumables', illustrationKey: 'Food & Consumables' },
    { name: 'Health & Beauty', illustrationKey: 'Health & Beauty' },
    { name: 'Meat/Produce', illustrationKey: 'Placeholder' },
  ]},
  { category: 'Front End', teams: [
    { name: 'Front End', illustrationKey: 'Front End' },
  ]},
  { category: 'General Merchandise', teams: [
    { name: 'Apparel', illustrationKey: 'Apparel' },
    { name: 'Entertainment', illustrationKey: 'Entertainment' },
    { name: 'Hardlines', illustrationKey: 'Hardlines' },
    { name: 'Home', illustrationKey: 'Home' },
    { name: 'Seasonal', illustrationKey: 'Seasonal' },
  ]},
  { category: 'Stocking', teams: [
    { name: 'Stocking Day 1', illustrationKey: 'Stocking Day' },
    { name: 'Stocking Day 2', illustrationKey: 'Stocking Day' },
    { name: 'Stocking Overnight', illustrationKey: 'Stocking ON' },
  ]},
  { category: 'Total store', teams: [
    { name: 'Total Store', illustrationKey: 'Store' },
    { name: 'Food Store', illustrationKey: 'Store' },
    { name: 'Management', illustrationKey: 'Placeholder' },
  ]},
];

// ── TeamSwitcher (pill trigger) ──────────────────────────────────────────────
export const TeamSwitcher: React.FC<{
  teamName: string;
  teamImageUri: string;
}> = ({ teamName, teamImageUri }) => (
  <View style={{
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: c.navy, borderRadius: 1000,
    paddingVertical: sp._100, paddingLeft: sp._100, paddingRight: sp._200, gap: sp._150,
  }}>
    <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#C9DCFD', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <Image source={{ uri: teamImageUri }} style={{ width: 48, height: 48, borderRadius: 24 }} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }} numberOfLines={1}>{teamName}</Text>
    </View>
    <Image source={{ uri: chevronDownUri }} style={{ width: 24, height: 24 }} />
  </View>
);

// ── TeamCard ─────────────────────────────────────────────────────────────────
export const TeamCard: React.FC<{ name: string; illustrationKey: string; selected?: boolean; onPress?: () => void }> = ({ name, illustrationKey, selected, onPress }) => {
  const imgUri = TEAM_ILLUSTRATION_SVGS[illustrationKey] || TEAM_ILLUSTRATION_SVGS['Placeholder'];
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={{
      flexDirection: 'row', alignItems: 'center', gap: 12,
      paddingVertical: 12, paddingHorizontal: 16,
      borderRadius: 12, borderWidth: 1,
      borderColor: selected ? c.blue100 : c.gray20,
      backgroundColor: selected ? c.blue5 : c.white,
      marginBottom: 8,
    }}>
      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#C9DCFD', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <Image source={{ uri: imgUri }} style={{ width: 40, height: 40, borderRadius: 20 }} />
      </View>
      <Text style={{ flex: 1, fontSize: 16, lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>{name}</Text>
    </TouchableOpacity>
  );
};

// ── TeamSwitcherBottomSheetContent ────────────────────────────────────────────
export const TeamSwitcherBottomSheetContent: React.FC<{
  currentTeam?: string;
  onSelectTeam?: (teamName: string) => void;
  onClose?: () => void;
}> = ({ currentTeam = 'Total store', onSelectTeam, onClose }) => {
  const [pendingTeam, setPendingTeam] = React.useState(currentTeam);

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingTop: 20, paddingBottom: 16, paddingHorizontal: 16, position: 'relative' } as any}>
        <Text style={{ fontSize: 20, fontWeight: '700', lineHeight: 28, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Update team</Text>
        <TouchableOpacity onPress={onClose} style={{ position: 'absolute', right: 16, top: 20, padding: 4 } as any}>
          <Image source={{ uri: closeXCsUri }} style={{ width: 24, height: 24 }} />
        </TouchableOpacity>
      </View>
      <View style={{ paddingHorizontal: 16, paddingBottom: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', borderRadius: 12, borderWidth: 1, borderColor: c.gray20, paddingHorizontal: 16, height: 48, gap: 10 }}>
          <Image source={{ uri: searchIconGrayUri }} style={{ width: 20, height: 20 }} />
          <Text style={{ fontSize: 16, lineHeight: 24, color: c.gray80, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Search</Text>
        </View>
      </View>
      <View style={{ paddingHorizontal: 16, paddingBottom: 4 }}>
        <Text style={{ fontSize: 18, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>All other teams</Text>
        <Text style={{ fontSize: 14, lineHeight: 20, color: c.gray100, fontFamily: 'EverydaySans, system-ui, sans-serif', marginTop: 4, marginBottom: 16 }}>You can view any team, just choose one.</Text>
      </View>
      {TEAM_CATEGORIES.map(cat => (
        <View key={cat.category} style={{ paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', lineHeight: 24, color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', marginTop: 8, marginBottom: 8 }}>{cat.category}</Text>
          {cat.teams.map(team => (
            <TeamCard key={`${cat.category}-${team.name}`} name={team.name} illustrationKey={team.illustrationKey} selected={pendingTeam === team.name} onPress={() => setPendingTeam(team.name)} />
          ))}
        </View>
      ))}
      <View style={{ height: 16 }} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 16, borderTopWidth: 1, borderTopColor: c.gray20, backgroundColor: c.white }}>
        <TouchableOpacity onPress={onClose} style={{ paddingVertical: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: c.gray160, fontFamily: 'EverydaySans, system-ui, sans-serif', textDecorationLine: 'underline' }}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onSelectTeam?.(pendingTeam)} style={{ flex: 1, marginLeft: 16, backgroundColor: c.blue100, borderRadius: 1000, paddingVertical: 14, alignItems: 'center' }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: c.white, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ── TeamSwitcherDemo ─────────────────────────────────────────────────────────
export const TeamSwitcherDemo: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const [selectedTeam, setSelectedTeam] = React.useState('Total store');

  const getIllustrationKey = (teamName: string): string => {
    for (const cat of TEAM_CATEGORIES) {
      const found = cat.teams.find(t => t.name === teamName);
      if (found) return found.illustrationKey;
    }
    return 'Store';
  };

  return (
    <View style={{ gap: sp._200 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <View>
          <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100 }}>Pill trigger</Text>
          <TeamSwitcher teamName={selectedTeam} teamImageUri={TEAM_ILLUSTRATION_SVGS[getIllustrationKey(selectedTeam)] || TEAM_ILLUSTRATION_SVGS['Placeholder']} />
        </View>
        <TouchableOpacity onPress={() => setOpen(true)} style={{ backgroundColor: '#0053e2', borderRadius: 1000, paddingVertical: 10, paddingHorizontal: 24, alignItems: 'center', alignSelf: 'flex-end' }}>
          <Text style={{ color: c.white, fontWeight: '700', fontSize: 14, fontFamily: 'EverydaySans, system-ui, sans-serif' }}>Open live sheet</Text>
        </TouchableOpacity>
      </View>
      <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: c.gray20 }}>
        <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', padding: 8, backgroundColor: c.gray5 }}>Bottom sheet content (static preview)</Text>
        <View style={{ backgroundColor: c.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: 500, overflow: 'hidden' }}>
          <TeamSwitcherBottomSheetContent currentTeam={selectedTeam} onClose={() => {}} onSelectTeam={() => {}} />
        </View>
      </View>
      <BottomSheet isOpen={open} onClose={() => setOpen(false)} showCloseHandle noPadding>
        <TeamSwitcherBottomSheetContent currentTeam={selectedTeam} onClose={() => setOpen(false)} onSelectTeam={(name) => { setSelectedTeam(name); setOpen(false); }} />
      </BottomSheet>
    </View>
  );
};
