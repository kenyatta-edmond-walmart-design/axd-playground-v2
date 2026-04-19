/**
 * ComponentsShowcase — individual LD 3.5 / AX component catalogue.
 *
 * Layout mirrors the Patterns (CurrentScreen) component grid:
 *   - Sticky left sidebar: search + collapsible section nav
 *   - Main content: section dividers + auto-fill card grid
 *   - Cards: gray preview area + white label strip
 */

import React, { useRef } from 'react';
import { View, Text } from 'react-native';
import {
  c, sp, rad,
  Tag,
  LdButton,
  LdLinkButton,
} from '../components';
import type { TagColor, TagVariant } from '../components';

// =============================================================================
// TYPES
// =============================================================================

interface CardEntry {
  id: string;
  title: string;
  description: string;
  preview: React.ReactNode;
  wide?: boolean;
}

interface Section {
  id: string;
  title: string;
  entries: CardEntry[];
}

// =============================================================================
// COMPONENT DEFINITIONS
// =============================================================================

// =============================================================================
// BUTTON PREVIEW — comprehensive LD 3.5 matrix (Figma spec)
// =============================================================================

const BUTTON_VARIANTS = ['primary', 'secondary', 'tertiary', 'destructive'] as const;
const BUTTON_SIZES = ['small', 'medium', 'large'] as const;

const ButtonPreview: React.FC = () => {
  const mono = 'monospace';
  const label = (text: string) => (
    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: mono, marginBottom: sp._100 }}>{text}</Text>
  );

  return (
    <View style={{ gap: sp._300 }}>
      {/* ── Size × Variant matrix ── */}
      {BUTTON_SIZES.map(size => (
        <View key={size}>
          {label(`${size}`)}
          <View style={{ flexDirection: 'row', gap: sp._100, flexWrap: 'wrap', alignItems: 'center' }}>
            {BUTTON_VARIANTS.map(variant => (
              <LdButton key={variant} variant={variant} size={size} onPress={() => {}}>Button label</LdButton>
            ))}
          </View>
        </View>
      ))}

      {/* ── Disabled × Variant matrix ── */}
      {BUTTON_SIZES.map(size => (
        <View key={`disabled-${size}`}>
          {label(`${size} — disabled`)}
          <View style={{ flexDirection: 'row', gap: sp._100, flexWrap: 'wrap', alignItems: 'center' }}>
            {BUTTON_VARIANTS.map(variant => (
              <LdButton key={variant} variant={variant} size={size} disabled onPress={() => {}}>Button label</LdButton>
            ))}
          </View>
        </View>
      ))}

      {/* ── Full width ── */}
      <View>
        {label('isFullWidth')}
        <View style={{ gap: sp._100 }}>
          <LdButton variant="primary" size="large" isFullWidth onPress={() => {}}>Button label</LdButton>
          <LdButton variant="secondary" size="large" isFullWidth onPress={() => {}}>Button label</LdButton>
          <LdButton variant="destructive" size="large" isFullWidth onPress={() => {}}>Button label</LdButton>
        </View>
      </View>
    </View>
  );
};

// =============================================================================
// TAG PREVIEW — full 11-color × 3-variant palette
// =============================================================================

const TAG_COLORS: TagColor[] = ['warning', 'brand', 'positive', 'negative', 'info', 'edited', 'gray', 'cyan', 'orange', 'pink', 'yellow'];
const TAG_VARIANTS: TagVariant[] = ['primary', 'secondary', 'tertiary'];

const TagPreview: React.FC = () => (
  <View style={{ gap: sp._150 }}>
    {TAG_VARIANTS.map(v => (
      <View key={v}>
        <Text style={{ fontSize: 11, color: c.gray100, fontFamily: 'monospace', marginBottom: sp._100, textTransform: 'capitalize' }}>{v}</Text>
        <View style={{ flexDirection: 'row', gap: sp._50, flexWrap: 'wrap' }}>
          {TAG_COLORS.map(clr => (
            <Tag key={`${clr}-${v}`} color={clr} variant={v}>{clr}</Tag>
          ))}
        </View>
      </View>
    ))}
  </View>
);

// =============================================================================
// LINK BUTTON PREVIEW
// =============================================================================

const LINK_SIZES = ['small', 'medium', 'large'] as const;

const LinkButtonPreview: React.FC = () => {
  const mono = 'monospace';
  const label = (text: string) => (
    <Text style={{ fontSize: 11, color: c.gray100, fontFamily: mono, marginBottom: sp._100 }}>{text}</Text>
  );

  return (
    <View style={{ gap: sp._300 }}>
      {LINK_SIZES.map(size => (
        <View key={size}>
          {label(size)}
          <View style={{ flexDirection: 'row', gap: sp._250, flexWrap: 'wrap', alignItems: 'center' }}>
            <LdLinkButton size={size} onPress={() => {}}>Button label</LdLinkButton>
            <LdLinkButton size={size} disabled onPress={() => {}}>Button label</LdLinkButton>
          </View>
        </View>
      ))}
    </View>
  );
};

// =============================================================================
// SECTIONS DATA
// =============================================================================

const SECTIONS: Section[] = [
  {
    id: 'actions',
    title: 'Button',
    entries: [
      {
        id: 'button',
        title: '[LD 3.5] Button',
        description: '4 variants (primary, secondary, tertiary, destructive) × 3 sizes (small, medium, large). Supports disabled state, leading/trailing icons, isLoading spinner, and isFullWidth. From @walmart/gtp-shared-components-3 Button.',
        wide: true,
        preview: <ButtonPreview />,
      },
      {
        id: 'link-button',
        title: '[LD 3.5] Link Button',
        description: 'Text-only underlined button in 3 sizes (small, medium, large). Supports disabled state. From @walmart/gtp-shared-components-3 LinkButton.',
        wide: true,
        preview: <LinkButtonPreview />,
      },
    ],
  },
  {
    id: 'status',
    title: 'Tags',
    entries: [
      {
        id: 'tag',
        title: '[LD 3.5] Tags',
        description: '11 colors (warning, brand, positive, negative, info, edited, gray, cyan, orange, pink, yellow) × 3 variants (primary, secondary, tertiary). Sourced from @livingdesign/react Tag, used across all AX surfaces.',
        wide: true,
        preview: <TagPreview />,
      },
    ],
  },
];

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export const ComponentsShowcase: React.FC = () => {
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const font = 'EverydaySans, -apple-system, sans-serif';
  const totalComponents = SECTIONS.reduce((sum, s) => sum + s.entries.length, 0);

  return (
    <div style={{ fontFamily: font, backgroundColor: c.white, minHeight: '100%' }}>

        {/* Page Header */}
        <div style={{ padding: '48px 48px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
            <h1 style={{ fontSize: 38, fontWeight: 700, color: c.gray160, lineHeight: '1.2', fontFamily: font, margin: 0 }}>
              Components
            </h1>
            <span style={{
              fontSize: 13, fontWeight: 700, color: c.blue100,
              backgroundColor: c.blue10, borderRadius: rad.pill,
              padding: '3px 12px', lineHeight: '22px',
            }}>{totalComponents}</span>
          </div>
          <p style={{ fontSize: 16, color: c.gray120, margin: 0, maxWidth: 700, lineHeight: '1.6', fontFamily: font }}>
            Individual LD 3.5 and AX building blocks — browse props, variants, and usage guidelines for each component.
          </p>
        </div>

        {/* Sections */}
        {SECTIONS.map(section => (
          <div key={section.id} id={section.id} style={{ maxWidth: 1400 }}>

            {/* Section Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '48px 48px 24px' }}>
              <span style={{ fontSize: 20, fontWeight: 700, color: c.gray160, whiteSpace: 'nowrap' as const }}>{section.title}</span>
              <span style={{
                fontSize: 12, fontWeight: 700, color: c.blue100,
                backgroundColor: c.blue10, borderRadius: rad.pill,
                padding: '2px 10px', lineHeight: '20px',
              }}>{section.entries.length}</span>
              <div style={{ flex: 1, height: 1, backgroundColor: c.gray20 }} />
            </div>

            {/* Card Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: 24,
              padding: '0 48px',
            }}>
              {section.entries.map(entry => (
                <div
                  key={entry.id}
                  ref={(el: any) => { cardRefs.current[entry.id] = el; }}
                  style={{
                    display: 'flex', flexDirection: 'column',
                    backgroundColor: c.white, borderRadius: 8,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    overflow: 'hidden', transition: 'box-shadow 0.2s, transform 0.2s',
                    cursor: 'default',
                    ...(entry.wide ? { gridColumn: '1 / -1' } : {}),
                  }}
                  onMouseEnter={(e: any) => {
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e: any) => {
                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Preview Area */}
                  <div style={{
                    padding: 24, backgroundColor: '#F7F7F8',
                    borderBottom: `1px solid ${c.gray20}`,
                    minHeight: 80, display: 'flex', alignItems: 'stretch',
                  }}>
                    <div style={{ width: '100%' }}>{entry.preview}</div>
                  </div>
                  {/* Label Area */}
                  <div style={{ padding: '16px 24px' }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: c.gray160, marginBottom: 4, fontFamily: font }}>
                      {entry.title}
                    </div>
                    <div style={{ fontSize: 13, color: c.gray120, lineHeight: '1.5', fontFamily: font }}>
                      {entry.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Footer spacer */}
        <div style={{ height: 80 }} />
    </div>
  );
};
