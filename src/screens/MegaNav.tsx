/**
 * MegaNav — Slide-in navigation drawer
 *
 * Figma source: https://www.figma.com/design/gHYJ236vMsm7gm8hZ1wYYz/Wibey-code-test?node-id=123-12001
 *
 * Uses ReactDOM.createPortal to render at document.body level, escaping
 * any overflow:hidden ancestors (e.g. showcase card containers).
 */

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Animated,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// ─── Design tokens (from Figma globalVars) ────────────────────────────────────
const F = {
  navy:        '#002D58',
  blue:        '#0071DC',
  gray140:     '#2E2F32',
  gray10:      '#F8F8F8',
  divider:     '#E3E4E5',
  white:       '#FFFFFF',
  green:       '#6DD400',
  greenBorder: '#2A8703',
  overlayBg:   'rgba(0,0,0,0.45)',
};

// ─── SVG Icon helper (LD 16×16 viewBox) ───────────────────────────────────────
type IconPaths = string[];
const buildIconUri = (paths: IconPaths, color: string, size: number, viewBox = '0 0 16 16'): string => {
  const pathEls = paths.map(d => `<path d="${d}" fill="${color}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}" fill="none">${pathEls}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const NavIcon: React.FC<{ paths: IconPaths; color: string; size: number; viewBox?: string }> = ({ paths, color, size, viewBox }) => (
  <Image source={{ uri: buildIconUri(paths, color, size, viewBox) }} style={{ width: size, height: size }} />
);

// ─── Icon path data (from @walmart/gtp-shared-icons / LD_ICONS + AX_ICONS) ───
type IconDef = { paths: string[]; viewBox?: string };
const ICON_PATHS: Record<string, IconDef> = {
  // [AX] Associate — viewBox 0 0 18 21
  Associate: { paths: ['M9 0C11.8993 0.00026387 14.25 2.35067 14.25 5.25C14.25 7.28165 13.0955 9.04417 11.4072 9.91699C15.169 10.6844 18 14.0115 18 18V19.5C18 20.3283 17.3282 20.9997 16.5 21H7.5V19.5H16.5V18C16.5 14.2722 13.4777 11.2503 9.75 11.25H8.25C4.52208 11.25 1.5 14.2721 1.5 18V19.5H0V18C0 14.0115 2.82998 10.6844 6.5918 9.91699C4.9035 9.04417 3.75 7.28165 3.75 5.25C3.75 2.35051 6.1005 0 9 0ZM5.40723 15.6387C5.51162 15.6534 5.6125 15.6893 5.70312 15.7432C5.87157 15.8407 7.54438 17.0291 7.68848 17.1914C7.76873 17.2796 7.81925 17.3912 7.83203 17.5098C7.84473 17.6282 7.81932 17.7474 7.75977 17.8506C7.70015 17.9538 7.60905 18.0358 7.5 18.084C7.39107 18.132 7.26963 18.1445 7.15332 18.1191C6.94232 18.0752 5.07299 17.2184 4.90625 17.1221C4.81436 17.0705 4.73388 17.0009 4.66895 16.918C4.60406 16.835 4.55627 16.7402 4.52832 16.6387C4.50041 16.5371 4.49247 16.4307 4.50586 16.3262C4.51929 16.2216 4.55372 16.1206 4.60645 16.0293C4.65917 15.938 4.72962 15.8579 4.81348 15.7939C4.89725 15.7301 4.99284 15.6838 5.09473 15.6572C5.19667 15.6306 5.3029 15.6239 5.40723 15.6387ZM12.5996 15.6416C12.7031 15.628 12.8084 15.6351 12.9092 15.6621C13.0102 15.6892 13.1055 15.7361 13.1885 15.7998C13.2712 15.8634 13.3404 15.9429 13.3926 16.0332C13.4448 16.1236 13.4795 16.2236 13.4932 16.3271C13.5068 16.4308 13.4997 16.5367 13.4727 16.6377C13.4456 16.7386 13.3986 16.8331 13.335 16.916C13.2713 16.9989 13.192 17.0688 13.1016 17.1211C12.9352 17.2179 11.0658 18.0747 10.8545 18.1182C10.738 18.1437 10.6159 18.1302 10.5068 18.082C10.3979 18.0338 10.3066 17.9528 10.2471 17.8496C10.1875 17.7463 10.1629 17.6264 10.1758 17.5078C10.1887 17.3893 10.2381 17.2775 10.3184 17.1895C10.4617 17.0283 12.1352 15.8404 12.3047 15.7422C12.3952 15.6899 12.4959 15.6552 12.5996 15.6416ZM9.00391 13.5C9.10839 13.5 9.21203 13.5206 9.30859 13.5605C9.40524 13.6006 9.49341 13.6594 9.56738 13.7334C9.64124 13.8073 9.70023 13.8947 9.74023 13.9912C9.7802 14.0877 9.80074 14.1915 9.80078 14.2959C9.80078 14.4884 9.60772 16.5336 9.54004 16.7402C9.50385 16.8538 9.43215 16.9531 9.33594 17.0234C9.23967 17.0938 9.12315 17.1318 9.00391 17.1318C8.88481 17.1318 8.76901 17.0937 8.67285 17.0234C8.57658 16.9531 8.50495 16.8539 8.46875 16.7402C8.40075 16.5339 8.20801 14.4884 8.20801 14.2959C8.20813 14.0849 8.2922 13.8826 8.44141 13.7334C8.59066 13.5842 8.79285 13.5001 9.00391 13.5ZM9 1.5C6.92893 1.5 5.25 3.17893 5.25 5.25C5.25 7.32107 6.92893 9 9 9C11.0708 8.99974 12.75 7.32091 12.75 5.25C12.75 3.1791 11.0708 1.50026 9 1.5Z'], viewBox: '0 0 18 21' },
  // [LD] icons — viewBox 0 0 16 16
  Search:   { paths: ['M11.3018 12.0089C10.2107 12.9387 8.79592 13.5 7.25 13.5C3.79822 13.5 1 10.7018 1 7.25C1 3.79822 3.79822 1 7.25 1C10.7018 1 13.5 3.79822 13.5 7.25C13.5 8.79588 12.9388 10.2107 12.0089 11.3018L14.3536 13.6464L13.6465 14.3535L11.3018 12.0089ZM12.5 7.25C12.5 4.35051 10.1495 2 7.25 2C4.35051 2 2 4.35051 2 7.25C2 10.1495 4.35051 12.5 7.25 12.5C10.1495 12.5 12.5 10.1495 12.5 7.25Z'] },
  Barcode:  { paths: ['M1 2.7C1 2.3134 1.3134 2 1.7 2H5.5V3H2V13H5.5V14H1.7C1.3134 14 1 13.6866 1 13.3V2.7Z', 'M14.0001 3H10.5001V2H14.3001C14.6867 2 15.0001 2.3134 15.0001 2.7V13.3C15.0001 13.6866 14.6867 14 14.3001 14H10.5001V13H14.0001V3Z', 'M5.50012 6V10H6.50012V6H5.50012Z', 'M11.5001 10V6H12.5001V10H11.5001Z', 'M9.50012 6V10H10.5001V6H9.50012Z', 'M7.50012 10V6H8.50012V10H7.50012Z', 'M3.50012 6V10H4.50012V6H3.50012Z'] },
  Note:     { paths: ['M1 2C1 1.44772 1.44772 1 2 1H9V2H2V10H5.5C5.77614 10 6 10.2239 6 10.5V14H14V7H15V14C15 14.5523 14.5523 15 14 15H5.70711C5.44189 15 5.18754 14.8946 5 14.7071L1.29289 11C1.10536 10.8125 1 10.5581 1 10.2929V2ZM5 13.2929V11H2.70711L5 13.2929Z', 'M12.8536 1.14645C12.6583 0.951184 12.3417 0.951184 12.1464 1.14645L7.14645 6.14645C7.05268 6.24021 7 6.36739 7 6.5V8.5C7 8.77614 7.22386 9 7.5 9H9.5C9.63261 9 9.75978 8.94732 9.85355 8.85355L14.8536 3.85355C15.0488 3.65829 15.0488 3.34171 14.8536 3.14645L12.8536 1.14645ZM8 8V6.70711L11 3.70708L12.2929 4.99997L9.29289 8H8ZM13 4.29286L11.7071 2.99997L12.5 2.20711L13.7929 3.5L13 4.29286Z', 'M3 6H6V5H3V6Z', 'M5 8H3V7H5V8Z', 'M3 4H7V3H3V4Z'] },
  Box:      { paths: ['M7.59503 1.08559L1.59503 3.74074C1.23327 3.90083 1 4.25897 1 4.65427V11.3467C1 11.7421 1.23333 12.1003 1.59516 12.2603L7.59516 14.9145C7.85298 15.0285 8.14702 15.0285 8.40484 14.9145L14.4048 12.2603C14.7667 12.1003 15 11.7421 15 11.3467V4.65427C15 4.25896 14.7667 3.90083 14.405 3.74074L8.40497 1.08559C8.14707 0.971469 7.85293 0.971468 7.59503 1.08559ZM8 14.0009L2 11.3467V5.28438L7.37147 7.76135C7.41368 7.78082 7.45657 7.79822 7.5 7.81357V11.9971H8.5V7.81361C8.54347 7.79825 8.58639 7.78083 8.62864 7.76135L14 5.28444L14 11.3467L8 14.0009ZM13.4796 4.42399L8.20959 6.85419C8.07664 6.91549 7.92347 6.91549 7.79053 6.85419L6.03405 6.04421L11.2236 3.45172L11.2068 3.41822L13.4796 4.42399ZM8 1.99912L10.0655 2.91318L4.87129 5.50803L2.52043 4.42397L8 1.99912Z'] },
  Receipt:  { paths: ['M8.00012 5H3.50012V4H8.00012V5Z', 'M3.50012 7.5H8.00012V6.5H3.50012V7.5Z', 'M10.0001 10H3.50012V9H10.0001V10Z', 'M1 3.5C1 2.11929 2.11929 1 3.5 1H13.0001V1.01773C13.0818 1.00604 13.1652 1 13.2501 1C14.2166 1 15.0001 1.7835 15.0001 2.75V7H12.5L12.5001 13.5C12.5001 13.6326 12.4474 13.7598 12.3537 13.8536L11.3537 14.8536C11.1735 15.0337 10.8867 15.0496 10.6878 14.8904L9.72316 14.1188L8.52735 14.916C8.3594 15.028 8.1406 15.028 7.97265 14.916L6.75 14.1009L5.52735 14.916C5.3594 15.028 5.1406 15.028 4.97265 14.916L3.77685 14.1188L2.81235 14.8904C2.6134 15.0496 2.3266 15.0337 2.14645 14.8536L1.14645 13.8536C1.05268 13.7598 1 13.6326 1 13.5V3.5ZM11.5854 2H3.5C2.67157 2 2 2.67157 2 3.5V13.2929L2.53711 13.83L3.43765 13.1096C3.60768 12.9735 3.84618 12.9632 4.02735 13.084L5.25 13.8991L6.47265 13.084C6.6406 12.972 6.8594 12.972 7.02735 13.084L8.25 13.8991L9.47265 13.084C9.65381 12.9632 9.89231 12.9735 10.0623 13.1096L10.963 13.83L11.5001 13.2929L11.5 2.5001C11.5 2.32475 11.5301 2.15642 11.5854 2ZM12.5001 2.75V6H14.0001V2.75C14.0001 2.33579 13.6643 2 13.2501 2C12.8359 2 12.5001 2.33579 12.5001 2.75Z'] },
  Facility: { paths: ['M6 10.5016H10V14H14C14.5523 14 15 13.5525 15 13.0004V5.00404C15 4.45201 14.5523 4.00449 14 4.00449H11.7029C11.5728 4.00449 11.4478 3.95381 11.3545 3.8632L8.69679 1.28259C8.30874 0.905802 7.69126 0.905802 7.30321 1.28259L4.64552 3.8632C4.5522 3.95381 4.42722 4.00449 4.29713 4.00449H2C1.44772 4.00449 1 4.45201 1 5.00404V13.0004C1 13.5525 1.44772 14 2 14H6V10.5016ZM5 13.0004H2V5.00404H4.29713C4.68742 5.00404 5.06235 4.85199 5.3423 4.58015L8 1.99955L10.6577 4.58015C10.9376 4.85199 11.3126 5.00404 11.7029 5.00404H14V13.0004H11V9.50202H5V13.0004Z'] },
  SignOut:  { paths: ['M2.5 2.00732H8V1.00732H2.5C1.67157 1.00732 1 1.6789 1 2.50732V13.5073C1 14.3358 1.67157 15.0073 2.5 15.0073H8V14.0073H2.5C2.22386 14.0073 2 13.7835 2 13.5073V2.50732C2 2.23118 2.22386 2.00732 2.5 2.00732Z', 'M13.3634 8.50732L4 8.50732V7.50732L13.3634 7.50732L10.0064 3.84521L10.7436 3.16949L14.8686 7.66949C15.0438 7.86065 15.0438 8.15405 14.8686 8.34521L10.7436 12.8452L10.0064 12.1695L13.3634 8.50732Z'] },
  LinkExternal: { paths: ['M10 2H14V6H13V3.70703L7.85355 8.85348L7.14645 8.14637L12.293 2.99982H10V2Z', 'M13 9V14H2V3H7V2H2C1.44772 2 1 2.44772 1 3V14C1 14.5523 1.44772 15 2 15H13C13.5523 15 14 14.5523 14 14V9H13Z'] },
};

// ─── Types ────────────────────────────────────────────────────────────────────
type NavCategory = 'me' | 'inventory' | 'checkout' | 'facility';

export interface MegaNavProps {
  visible: boolean;
  onClose: () => void;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const LEFT_NAV: { key: NavCategory; label: string; iconKey: keyof typeof ICON_PATHS }[] = [
  { key: 'me',        label: 'Me',                  iconKey: 'Associate' },
  { key: 'inventory', label: 'Inventory',            iconKey: 'Box' },
  { key: 'checkout',  label: 'Checkout &\nreturns',  iconKey: 'Receipt' },
  { key: 'facility',  label: 'Facility\nmanagement', iconKey: 'Facility' },
];

const RIGHT_MENUS: Record<NavCategory, { label: string; external?: boolean }[]> = {
  me: [
    { label: 'My schedule' },
    { label: 'My pay' },
    { label: 'My benefits' },
    { label: 'My time off' },
    { label: 'My team' },
    { label: 'Training' },
  ],
  inventory: [
    { label: 'Aisle locations' },
    { label: 'Features' },
    { label: 'Item information' },
    { label: 'Manager approvals' },
    { label: 'Modulars' },
    { label: 'Pinpoint' },
    { label: 'Price changes' },
    { label: 'Receiving' },
    { label: 'Shelf availability' },
    { label: 'Topstock' },
    { label: 'VizPick' },
  ],
  checkout: [
    { label: 'Register management' },
    { label: 'Returns' },
    { label: 'Self checkout' },
    { label: 'Team lift' },
  ],
  facility: [
    { label: 'Asset protection' },
    { label: 'Cleaning & maintenance' },
    { label: 'Energy & utilities' },
    { label: 'Safety' },
  ],
};

const RIGHT_TITLES: Record<NavCategory, string> = {
  me:        'Me',
  inventory: 'Inventory',
  checkout:  'Checkout & returns',
  facility:  'Facility management',
};

// ─── MegaNav ──────────────────────────────────────────────────────────────────
export const MegaNav: React.FC<MegaNavProps> = ({ visible, onClose }) => {
  const slideAnim = useRef(new Animated.Value(-400)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const [activeCategory, setActiveCategory] = useState<NavCategory>('inventory');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 0,   duration: 260, useNativeDriver: false }),
        Animated.timing(fadeAnim,  { toValue: 1,   duration: 220, useNativeDriver: false }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: -400, duration: 220, useNativeDriver: false }),
        Animated.timing(fadeAnim,  { toValue: 0,    duration: 180, useNativeDriver: false }),
      ]).start(({ finished }) => { if (finished) setMounted(false); });
    }
  }, [visible]);

  // Don't occupy the tree at all when closed and animation finished
  if (!mounted && !visible) return null;

  // Use a React portal to render at document.body level,
  // escaping any overflow:hidden ancestors (e.g. showcase card containers)
  return createPortal(
    <View style={s.container}>
      {/* Dim overlay — tap to close */}
      <Animated.View style={[s.overlay, { opacity: fadeAnim }]}>
        <TouchableOpacity style={StyleSheet.absoluteFillObject} onPress={onClose} activeOpacity={1} />
      </Animated.View>

      {/* Sliding drawer */}
      <Animated.View style={[s.drawer, { transform: [{ translateX: slideAnim }] }]}>

        {/* ── Quick Actions bar (navy) ── */}
        <View style={s.quickBar}>
          <View style={s.clockRow}>
            <View style={s.clockDot} />
            <Text style={s.clockLink}>Time clock</Text>
          </View>
          <View style={s.quickActions}>
            <QuickAction iconPaths={ICON_PATHS.Search.paths} label="Ask Sam" />
            <View style={s.quickDivider} />
            <QuickAction iconPaths={ICON_PATHS.Barcode.paths} label="Scan item" />
            <View style={s.quickDivider} />
            <QuickAction iconPaths={ICON_PATHS.Note.paths} label="Notes" />
          </View>
        </View>

        {/* ── Two-column body ── */}
        <View style={s.body}>

          {/* Left — category icons */}
          <View style={s.leftCol}>
            <View style={s.leftItems}>
              {LEFT_NAV.map(item => {
                const isActive = item.key === activeCategory;
                return (
                  <TouchableOpacity
                    key={item.key}
                    style={s.leftItem}
                    onPress={() => setActiveCategory(item.key)}
                    activeOpacity={0.75}
                  >
                    <View style={[s.iconBox, isActive && s.iconBoxActive]}>
                      <NavIcon paths={ICON_PATHS[item.iconKey].paths} color={isActive ? F.white : F.gray140} size={24} viewBox={ICON_PATHS[item.iconKey].viewBox} />
                    </View>
                    <Text style={[s.iconLabel, isActive && s.iconLabelActive]} numberOfLines={2}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}

              <View style={s.leftDivider} />

              <TouchableOpacity style={s.gifRow} activeOpacity={0.7}>
                <Text style={s.gifText}>GIF</Text>
                <NavIcon paths={ICON_PATHS.LinkExternal.paths} color={F.gray140} size={12} />
              </TouchableOpacity>

              <View style={s.leftDivider} />
            </View>

            <TouchableOpacity style={s.signOutBtn} activeOpacity={0.8}>
              <NavIcon paths={ICON_PATHS.SignOut.paths} color={F.gray140} size={16} />
              <Text style={s.signOutText}>Sign out</Text>
            </TouchableOpacity>
          </View>

          {/* Vertical divider */}
          <View style={s.vertDivider} />

          {/* Right — menu items */}
          <ScrollView style={s.rightCol} contentContainerStyle={s.rightContent} showsVerticalScrollIndicator={false}>
            <Text style={s.pageTitle}>{RIGHT_TITLES[activeCategory]}</Text>

            {RIGHT_MENUS[activeCategory].map((item, i) => (
              <TouchableOpacity key={i} style={s.menuItem} activeOpacity={0.7}>
                <Text style={s.menuItemText}>{item.label}</Text>
                {item.external && <NavIcon paths={ICON_PATHS.LinkExternal.paths} color={F.gray140} size={12} />}
              </TouchableOpacity>
            ))}

            <View style={s.footerDivider} />

            {[
              { label: 'Give app feedback' },
              { label: 'Share an idea or concern', external: true },
              { label: 'Settings' },
              { label: "What's new" },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={s.menuItem} activeOpacity={0.7}>
                <Text style={s.menuItemText}>{item.label}</Text>
                {item.external && <NavIcon paths={ICON_PATHS.LinkExternal.paths} color={F.blue} size={12} />}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Animated.View>
    </View>,
    document.body,
  );
};

// ─── Quick Action item ────────────────────────────────────────────────────────
const QuickAction: React.FC<{ iconPaths: IconPaths; label: string }> = ({ iconPaths, label }) => (
  <TouchableOpacity style={qa.item} activeOpacity={0.75}>
    <NavIcon paths={iconPaths} color={F.white} size={20} />
    <Text style={qa.label}>{label}</Text>
  </TouchableOpacity>
);
const qa = StyleSheet.create({
  item:  { alignItems: 'center', gap: 4, width: 51 },
  label: { fontSize: 10, color: F.white, textAlign: 'center', lineHeight: 16 },
});

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  // Full-screen wrapper — uses 'fixed' to escape any overflow:hidden parents (e.g. showcase cards)
  container: {
    // @ts-ignore — react-native-web supports 'fixed'
    position: 'fixed' as any,
    top: 0, left: 0, right: 0, bottom: 0,
    zIndex: 9000,
  },
  // Semi-transparent dim layer
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: F.overlayBg,
  },
  // Slide-in drawer (full width within the fixed container)
  drawer: {
    position: 'absolute',
    top: 0, left: 0, bottom: 0,
    width: '100%',
    backgroundColor: F.white,
    flexDirection: 'column',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 12,
  },
  // Quick Actions
  quickBar: {
    backgroundColor: F.navy,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 24,
  },
  clockRow:    { flexDirection: 'row', alignItems: 'center', gap: 8 },
  clockDot:    { width: 10, height: 10, borderRadius: 5, backgroundColor: F.green, borderWidth: 1, borderColor: F.greenBorder },
  clockLink:   { color: F.white, fontSize: 14, textDecorationLine: 'underline' },
  quickActions:{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 4 },
  quickDivider:{ width: 1, height: 40, backgroundColor: '#0053E2' },
  // Body
  body:        { flex: 1, flexDirection: 'row' },
  // Left
  leftCol:     { width: 92, paddingVertical: 16, paddingHorizontal: 16, justifyContent: 'space-between', alignItems: 'center' },
  leftItems:   { alignItems: 'center', gap: 16, width: '100%' },
  leftItem:    { alignItems: 'center', gap: 4, width: 60 },
  iconBox:     { width: 60, height: 60, borderRadius: 8, backgroundColor: F.gray10, justifyContent: 'center', alignItems: 'center' },
  iconBoxActive:{ backgroundColor: F.blue },
  iconLabel:   { fontSize: 10, color: F.gray140, textAlign: 'center', lineHeight: 12 },
  iconLabelActive: { color: F.blue, fontWeight: '700' },
  leftDivider: { height: 1, backgroundColor: F.divider, alignSelf: 'stretch', marginHorizontal: -4 },
  gifRow:      { flexDirection: 'row', alignItems: 'center', gap: 4 },
  gifText:     { fontSize: 14, color: F.gray140 },
  signOutBtn:  { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: F.gray140, borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12 },
  signOutText: { fontSize: 14, color: F.gray140, textAlign: 'center' },
  // Vertical divider
  vertDivider: { width: 1, backgroundColor: F.divider },
  // Right
  rightCol:    { flex: 1 },
  rightContent:{ padding: 16 },
  pageTitle:   { fontSize: 14, fontWeight: '700', color: F.gray140, marginBottom: 8 },
  menuItem:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  menuItemText:{ fontSize: 14, color: F.gray140, flex: 1 },
  footerDivider:{ height: 1, backgroundColor: F.divider, marginVertical: 8 },
});
