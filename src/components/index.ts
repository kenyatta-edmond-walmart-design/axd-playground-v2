/**
 * AX Component Library — Barrel Export
 * Single import point for all prefab components.
 *
 * Usage: import { Tag, BottomSheet, AssociateAvatar } from '../components';
 */

// ── Tokens & Helpers ──────────────────────────────────────────────────────────
export { c, sp, rad } from './tokens';
export { SvgIcon, AxSvgIcon, LdSvgIcon } from './icons';
export type { IconProps } from './icons';
export {
  HomeIcon, CalendarIcon, CheckCircleIcon, CheckCircleFillIcon,
  GridIcon, UserIcon, BellIcon, ClockIcon, StarIcon, StarFillIcon,
  MenuIcon, ArrowRightIcon, SearchSvg,
  PlusIcon, PrintIcon, SettingsIcon, BoltIcon, LocationPinIcon, HelpCircleIcon,
  LdLocationIcon, LdUserIcon16, LdClockIcon16, LdTagIcon,
  LdSearchIcon, LdBarcodeIcon, LdNoteIcon, LdBoxIcon, LdReceiptIcon,
  LdFacilityIcon, LdSignOutIcon, LdLinkExternalIcon, AxAssociateIcon,
  BulletListIcon, AxCalendarIcon, ChevronLeftIcon, CloseIcon, YourTeamIcon,
} from './icons';

// ── SVG Assets ────────────────────────────────────────────────────────────────
export * from './svgAssets';

// ── UI Components ─────────────────────────────────────────────────────────────
export { AssociateAvatar, TimeChip, TIME_CHIP_VARIANT } from './AssociateAvatar';
export type { AvatarRole } from './AssociateAvatar';

export { Tag, TAG_TOKENS } from './Tag';
export type { TagColor, TagVariant } from './Tag';

export { Header, Attribute, Divider, ClockedOut, ConfettiDecoration } from './Primitives';

export { Metric, OutcomeMetricItem, OutcomeMetricCard, TeamMetricCard } from './Metrics';
export type { OutcomeMetric, TeamMetricCardProps } from './Metrics';

export { TodaysFreight } from './TodaysFreight';
export type { FreightAttribute, TodaysFreightProps } from './TodaysFreight';

export { BottomSheet, SuccessBottomSheetContent } from './BottomSheet';
export type { BottomSheetProps, SuccessBottomSheetProps } from './BottomSheet';

export { LdSegmented, AxSegmentedControl } from './SegmentedControl';

export { Insight, AssistantButton, LdButton, LdLinkButton, LdAlert } from './Controls';

export { ActionListItem, GoalListItem, ListItemSkeleton } from './ListItems';

export { TeamSwitcher, TeamCard, TeamSwitcherBottomSheetContent, TeamSwitcherDemo, TEAM_CATEGORIES } from './TeamSwitcher';

export { BottomNav, AxBottomNav, AxFloatingFab } from './BottomNav';

export { ClockingWidget } from './ClockingWidget';
export type { ClockState } from './ClockingWidget';

export { AppHeader, AxAppHeader, ChatIcon } from './AppHeader';
export type { AppHeaderProps, HeaderVariant, ActionConfig } from './AppHeader';

export { SectionHeader } from './SectionHeader';
export type { SectionHeaderProps } from './SectionHeader';

// ── Phase-3 Inventory Components (ported from mw-home) ────────────────────────
export { NavHeader } from './NavHeader';
export type { NavHeaderProps, NavHeaderIcon, NavHeaderVariant } from './NavHeader';

export { Button } from './Button';
export type { ButtonProps, ButtonVariant, ButtonColor, ButtonSize } from './Button';

export { BottomFab } from './BottomFab';
export type { BottomFabProps } from './BottomFab';

export { Card } from './Card';
export type { CardProps } from './Card';

export { ProgressBar } from './ProgressBar';
export type { ProgressBarProps } from './ProgressBar';
// Note: Divider is imported directly from './Divider' in scenario files
// to avoid conflict with the Primitives.Divider export above.
