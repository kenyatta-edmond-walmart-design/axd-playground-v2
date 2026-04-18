/**
 * Typography — Everyday Sans Reference
 * Living Design typography system: type scale, styles & tokens, UI type ramps,
 * font family, weight, strikethrough, line length, text colors, text backgrounds.
 */

import React, { useState, useRef, useEffect } from 'react';

// ── Design tokens ──────────────────────────────────────────────────────────
const c = {
  white: '#ffffff', black: '#000000',
  gray5: '#f8f8f8', gray10: '#f1f1f2', gray20: '#e3e4e5', gray30: '#d5d6d8',
  gray40: '#c7c8cb', gray50: '#babbbe', gray60: '#acadb0', gray80: '#909196',
  gray100: '#74767c', gray120: '#5d5e63', gray130: '#515357', gray160: '#2e2f32',
  blue5: '#f0f5ff', blue10: '#e9f1fe', blue100: '#0053e2',
  green100: '#2a8703', green5: '#f4f9f2',
  red100: '#c5221f', red5: '#fff0f0', red10: '#fee5e5',
  orange100: '#d67004',
};

const FONT = 'EverydaySans, system-ui, sans-serif';

// ── TOC sections ───────────────────────────────────────────────────────────
const TOC = [
  { id: 'type-scale', label: 'Type scale' },
  { id: 'text-styles', label: 'Text styles and tokens' },
  { id: 'ui-type-ramps', label: 'UI type ramps' },
  { id: 'font-family', label: 'Font family' },
  { id: 'weight', label: 'Weight' },
  { id: 'strikethrough', label: 'Strikethrough' },
  { id: 'line-length', label: 'Line length' },
  { id: 'text-colors', label: 'Text colors' },
  { id: 'text-backgrounds', label: 'Text backgrounds' },
];

// ── Type scale sizes ───────────────────────────────────────────────────────
const TYPE_SCALE = [42, 36, 32, 28, 24, 20, 18, 16, 14, 12];

// ── UI type ramp data ──────────────────────────────────────────────────────
interface TypeRampEntry {
  label: string;
  sizes: { breakpoint: string; fontSize: number; lineHeight: number }[];
}

interface TypeRampCategory {
  name: string;
  description: string;
  entries: TypeRampEntry[];
}

const UI_TYPE_RAMPS: TypeRampCategory[] = [
  {
    name: 'Display',
    description: 'Decorative, large copy or data. One use per page typical.',
    entries: [
      { label: 'Display Large', sizes: [{ breakpoint: '0–899px', fontSize: 32, lineHeight: 40 }, { breakpoint: '900+', fontSize: 42, lineHeight: 52 }] },
      { label: 'Display Small', sizes: [{ breakpoint: '0–899px', fontSize: 28, lineHeight: 36 }, { breakpoint: '900+', fontSize: 36, lineHeight: 48 }] },
    ],
  },
  {
    name: 'Heading',
    description: 'Leads or titles content. Sections content on the page. Used (in code) to provide in-page nav for assistive technologies.',
    entries: [
      { label: 'Heading Large', sizes: [{ breakpoint: '0–899px', fontSize: 24, lineHeight: 32 }, { breakpoint: '900+', fontSize: 32, lineHeight: 40 }] },
      { label: 'Heading Medium', sizes: [{ breakpoint: '0–899px', fontSize: 20, lineHeight: 28 }, { breakpoint: '900+', fontSize: 24, lineHeight: 36 }] },
      { label: 'Heading Small', sizes: [{ breakpoint: '0–899px', fontSize: 18, lineHeight: 24 }, { breakpoint: '900+', fontSize: 20, lineHeight: 28 }] },
    ],
  },
  {
    name: 'Body',
    description: 'Long-form body copy and microcopy. Size up for more important copy; size down for less important copy.',
    entries: [
      { label: 'Body Large', sizes: [{ breakpoint: 'All', fontSize: 18, lineHeight: 24 }] },
      { label: 'Body Medium', sizes: [{ breakpoint: 'All', fontSize: 16, lineHeight: 24 }] },
      { label: 'Body Small', sizes: [{ breakpoint: 'All', fontSize: 14, lineHeight: 20 }] },
    ],
  },
  {
    name: 'Caption',
    description: 'Annotates imagery, introduces a headline as an "eyebrow", or provides legal information.',
    entries: [
      { label: 'Caption', sizes: [{ breakpoint: 'All', fontSize: 12, lineHeight: 16 }] },
    ],
  },
];

// ── Text color tokens ──────────────────────────────────────────────────────
interface TextColorToken {
  token: string;
  value: string;
  hex: string;
  usage: string;
}

const TEXT_COLOR_TOKENS: TextColorToken[] = [
  { token: 'semanticColorText', value: 'primitiveColorGray160', hex: '#2e2f32', usage: 'Headings or body text' },
  { token: 'semanticColorTextSubtle', value: 'primitiveColorGray130', hex: '#515357', usage: 'Navigation or input labels' },
  { token: 'semanticColorTextSubtlest', value: 'primitiveColorGray100', hex: '#74767c', usage: 'Secondary or helper text' },
  { token: 'semanticColorTextDisabled', value: 'primitiveColorGray50', hex: '#babbbe', usage: 'Disabled text' },
  { token: 'semanticColorTextInverse', value: 'primitiveColorWhite', hex: '#ffffff', usage: 'White text' },
];

// ── Semantic text style tokens ─────────────────────────────────────────────
const TEXT_STYLE_TOKENS = [
  { property: 'Family', token: 'ld.semantic.font.display.large.family' },
  { property: 'Size', token: 'ld.semantic.font.display.large.size' },
  { property: 'Line height', token: 'ld.semantic.font.display.large.lineHeight' },
  { property: 'Weight', token: 'ld.semantic.font.display.large.weight.default' },
];

// ── Showcase component ─────────────────────────────────────────────────────
export const TypographyShowcase: React.FC = () => {
  const [activeSection, setActiveSection] = useState('type-scale');
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* Intersection observer for active TOC highlighting */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );
    Object.values(sectionRefs.current).forEach(el => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ display: 'flex', maxWidth: 1400, margin: '0 auto', padding: '48px 48px 80px', gap: 64 }}>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, minWidth: 0 }}>

        {/* Page Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 38, fontWeight: 700, color: c.gray160, lineHeight: '1.2', fontFamily: FONT }}>
            Typography
          </div>
          <p style={{ fontSize: 16, color: c.gray120, marginTop: 8, maxWidth: 700, lineHeight: '1.6', fontFamily: FONT }}>
            Everyday Sans is a custom type family crafted exclusively for Walmart. Utilitarian yet beautiful, it's designed to carefully balance expression with function and is used in all brand communications. It's integral to the Walmart brand and the foundation for all text-based communication in Living Design.
          </p>
        </div>

        {/* ─── TYPE SCALE ─── */}
        <Section id="type-scale" title="Type scale" refs={sectionRefs}>
          <SpecCard>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 8 }}>
              {TYPE_SCALE.map(size => (
                <div key={size} style={{ fontSize: size, fontWeight: 700, fontFamily: FONT, color: c.gray160, lineHeight: 1.3 }}>
                  Everyday Sans {size}
                </div>
              ))}
            </div>
          </SpecCard>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 20, fontFamily: FONT }}>
            Our type scale includes all necessary variations for headings, subheadings, body, captions, and component texts creating a cohesive typography experience. Hierarchy is communicated through differences in size and font weight.
          </p>
        </Section>

        {/* ─── TEXT STYLES AND TOKENS ─── */}
        <Section id="text-styles" title="Text styles and tokens" refs={sectionRefs}>
          <SpecCard>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: 16 }}>
              <span style={{ fontSize: 32, fontWeight: 400, fontFamily: FONT, color: c.gray160 }}>Display large</span>
              <TokenPill label="Aa" token="ld.semantic.textStyle.display.large.default" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                {TEXT_STYLE_TOKENS.map(t => (
                  <TokenPill key={t.token} label="#" token={t.token} />
                ))}
              </div>
            </div>
          </SpecCard>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 20, fontFamily: FONT }}>
            In Figma, text styles are made up of a collection of private tokens to define the appearance, including <Code>font family</Code>, <Code>size</Code>, <Code>line height</Code>, and <Code>weight</Code>.
          </p>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 12, fontFamily: FONT }}>
            These private tokens reference the primitive font tokens. While text styles are applied to designs in Figma, typography tokens or individual private tokens are used in code.
          </p>
        </Section>

        {/* ─── UI TYPE RAMPS ─── */}
        <Section id="ui-type-ramps" title="UI type ramps" refs={sectionRefs}>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginBottom: 24, fontFamily: FONT }}>
            Where our full scale is intended to offer solutions for any unique case, the UI type ramps are designed to minimize the number of styles we use throughout the customer experience.
          </p>

          {UI_TYPE_RAMPS.map(category => (
            <div key={category.name} style={{ marginBottom: 40 }}>
              <h3 style={{ fontSize: 24, fontWeight: 700, color: c.gray160, fontFamily: FONT, marginBottom: 8 }}>{category.name}</h3>
              <ul style={{ fontSize: 14, color: c.gray120, lineHeight: '1.6', fontFamily: FONT, marginBottom: 16, paddingLeft: 20 }}>
                {category.description.split('. ').map((s, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>{s.replace(/\.$/, '')}</li>
                ))}
              </ul>

              {/* Responsive table */}
              {category.entries[0]?.sizes.length > 1 ? (
                <div style={{ border: `1px solid ${c.gray20}`, borderRadius: 8, overflow: 'hidden', marginBottom: 16 }}>
                  {/* Table header */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', backgroundColor: c.gray10 }}>
                    <div style={{ padding: '12px 20px', fontSize: 14, fontWeight: 700, color: c.gray160, fontFamily: FONT }}>
                      Small screens<br /><span style={{ fontWeight: 400, fontSize: 12, color: c.gray100 }}>(0–899 pixels)</span>
                    </div>
                    <div style={{ padding: '12px 20px', fontSize: 14, fontWeight: 700, color: c.gray160, fontFamily: FONT }}>
                      Large screens<br /><span style={{ fontWeight: 400, fontSize: 12, color: c.gray100 }}>(900+ pixels)</span>
                    </div>
                  </div>
                  {/* Table rows */}
                  {category.entries.map((entry, idx) => (
                    <div key={entry.label} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: `1px solid ${c.gray20}` }}>
                      {entry.sizes.map((sz, si) => (
                        <div key={si} style={{ padding: '20px 20px', borderLeft: si > 0 ? `1px solid ${c.gray20}` : 'none' }}>
                          <div style={{ fontSize: sz.fontSize, fontWeight: 700, fontFamily: FONT, color: c.gray160, lineHeight: `${sz.lineHeight}px`, marginBottom: 8 }}>
                            {entry.label}
                          </div>
                          <div style={{ fontSize: 12, color: c.gray100, fontFamily: FONT }}>
                            <strong>Font size:</strong> {sz.fontSize}px / <strong>Line height:</strong> {sz.lineHeight}px
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                /* Single-column for Body / Caption */
                <div style={{ border: `1px solid ${c.gray20}`, borderRadius: 8, overflow: 'hidden', marginBottom: 16 }}>
                  {category.entries.map((entry, idx) => (
                    <div
                      key={entry.label}
                      style={{
                        padding: '16px 20px',
                        borderTop: idx > 0 ? `1px solid ${c.gray20}` : 'none',
                        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
                      }}
                    >
                      <span style={{ fontSize: entry.sizes[0].fontSize, fontWeight: category.name === 'Caption' ? 400 : 400, fontFamily: FONT, color: c.gray160 }}>
                        {entry.label}
                      </span>
                      <span style={{ fontSize: 12, color: c.gray100, fontFamily: FONT }}>
                        <strong>Font size:</strong> {entry.sizes[0].fontSize}px / <strong>Line height:</strong> {entry.sizes[0].lineHeight}px
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </Section>

        {/* ─── FONT FAMILY ─── */}
        <Section id="font-family" title="Font family" refs={sectionRefs}>
          <SpecCard>
            <div style={{ display: 'flex', gap: 48, padding: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 400, fontFamily: FONT, color: c.gray160, marginBottom: 12 }}>Everyday Sans</div>
                <TokenPill label="#" token="ld.semantic.font.body.large.family" />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 400, fontFamily: "'Courier New', monospace", color: c.gray160, marginBottom: 12, letterSpacing: 1 }}>Everyday Sans Mono</div>
                <TokenPill label="#" token="ld.semantic.font.body.mono.large.family" />
              </div>
            </div>
          </SpecCard>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 20, fontFamily: FONT }}>
            The choice to utilize Everyday Sans in its regular or monospaced width is based on intended usage and not on a stylistic preference.
          </p>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 12, fontFamily: FONT }}>
            Everyday Sans, with its proportional character width, is appropriate for normal use.
          </p>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 12, fontFamily: FONT }}>
            Everyday Sans Mono, with its single glyph width, will improve legibility and increase the ability to compare multiple values in data tables. Additionally, the display of blocks of code benefit from the use of Everyday Sans Mono.
          </p>

          {/* Available weights showcase */}
          <h4 style={{ fontSize: 18, fontWeight: 700, color: c.gray160, fontFamily: FONT, marginTop: 32, marginBottom: 16 }}>Available weights</h4>
          <div style={{ border: `1px solid ${c.gray20}`, borderRadius: 8, overflow: 'hidden' }}>
            {[
              { label: 'Light', weight: 300, token: 'ld.primitive.font.weight.300' },
              { label: 'Regular', weight: 400, token: 'ld.primitive.font.weight.400' },
              { label: 'Medium', weight: 500, token: 'ld.primitive.font.weight.500' },
              { label: 'Bold', weight: 700, token: 'ld.primitive.font.weight.700' },
            ].map((w, idx) => (
              <div
                key={w.weight}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '16px 24px',
                  borderTop: idx > 0 ? `1px solid ${c.gray20}` : 'none',
                }}
              >
                <span style={{ fontSize: 28, fontWeight: w.weight, fontFamily: FONT, color: c.gray160, flex: 1 }}>
                  Everyday Sans — {w.label} ({w.weight})
                </span>
                <Code>{w.token}</Code>
              </div>
            ))}
          </div>

          {/* Alphabet specimen */}
          <SpecCard style={{ marginTop: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 16 }}>
              <span style={{ fontSize: 28, fontWeight: 400, fontFamily: FONT, color: c.gray160, letterSpacing: 1 }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
              <span style={{ fontSize: 28, fontWeight: 400, fontFamily: FONT, color: c.gray160, letterSpacing: 1 }}>abcdefghijklmnopqrstuvwxyz</span>
              <span style={{ fontSize: 28, fontWeight: 400, fontFamily: FONT, color: c.gray160, letterSpacing: 1 }}>1234567890</span>
            </div>
          </SpecCard>
        </Section>

        {/* ─── WEIGHT ─── */}
        <Section id="weight" title="Weight" refs={sectionRefs}>
          <SpecCard>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 64, padding: 24 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 36, fontWeight: 400, fontFamily: FONT, color: c.gray160, marginBottom: 8 }}>Regular (400)</div>
                <div style={{ fontSize: 36, fontWeight: 700, fontFamily: FONT, color: c.gray160 }}>Bold (700)</div>
              </div>
            </div>
          </SpecCard>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 20, fontFamily: FONT }}>
            Font weight is an important variable that adds emphasis and helps in establishing content hierarchy. Font weight and size must be balanced. Bold text has more emphasis than light text. However, a larger size with lighter weight can rank higher in the visual hierarchy.
          </p>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 12, fontFamily: FONT }}>
            Each size category in the type system (Display, Heading, Body) is offered in a <Code>default</Code> and <Code>alt</Code> weight.
          </p>

          {/* Weight by category */}
          <div style={{ marginTop: 24 }}>
            {[
              { cat: 'Display', note: 'Default weight is 400 (Regular) — size does heavy lifting. Alt is 700 (Bold) for additional emphasis.', default: 400, alt: 700, token: 'ld.semantic.font.display.large.weight' },
              { cat: 'Heading', note: 'Default weight is 700 (Bold). Alt is 400 (Regular) for reduced emphasis.', default: 700, alt: 400, token: 'ld.semantic.font.heading.large.weight' },
              { cat: 'Body / Caption', note: 'Default weight is 400 (Regular). Alt is 700 (Bold) for additional emphasis.', default: 400, alt: 700, token: 'ld.semantic.font.body.large.weight' },
            ].map(item => (
              <div key={item.cat} style={{ marginBottom: 24 }}>
                <p style={{ fontSize: 14, color: c.gray120, fontFamily: FONT, marginBottom: 8 }}>
                  <strong>{item.cat}</strong> — {item.note}
                </p>
                <SpecCard>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 48, padding: 16 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 24, fontWeight: item.default, fontFamily: FONT, color: c.gray160, marginBottom: 8 }}>
                        {item.default === 400 ? 'Regular' : 'Bold'} ({item.default})
                      </div>
                      <TokenPill label="#" token={`${item.token}.default`} />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 24, fontWeight: item.alt, fontFamily: FONT, color: c.gray160, marginBottom: 8 }}>
                        {item.alt === 400 ? 'Regular' : 'Bold'} ({item.alt})
                      </div>
                      <TokenPill label="#" token={`${item.token}.alt`} />
                    </div>
                  </div>
                </SpecCard>
              </div>
            ))}
          </div>
        </Section>

        {/* ─── STRIKETHROUGH ─── */}
        <Section id="strikethrough" title="Strikethrough" refs={sectionRefs}>
          <SpecCard>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: 24, alignItems: 'baseline' }}>
              <span style={{ fontSize: 28, fontWeight: 700, fontFamily: FONT, color: c.gray160 }}>$14.96</span>
              <span style={{ fontSize: 28, fontWeight: 400, fontFamily: FONT, color: c.gray100, textDecoration: 'line-through' }}>$14.96</span>
            </div>
          </SpecCard>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 20, fontFamily: FONT }}>
            Strikethrough is commonly used for text that has been replaced by newer information, where seeing the original information is still valuable to the user. For example, when the price of an item has been reduced. The strikethrough text, in most cases, appears equal in size and lighter in color, <Code>ld.semantic.color.text.subtlest</Code>, than the new value for visual hierarchy.
          </p>
        </Section>

        {/* ─── LINE LENGTH ─── */}
        <Section id="line-length" title="Line length" refs={sectionRefs}>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginBottom: 20, fontFamily: FONT }}>
            Measure refers to the length of a line of text. It is one of the most important aspects of readability.
          </p>
          <SpecCard>
            <div style={{ padding: 24, position: 'relative' }}>
              {/* Alphabet lines */}
              <div style={{ fontSize: 14, fontFamily: FONT, color: c.gray120, lineHeight: '1.8', marginBottom: 24 }}>
                {'abcdefghijklmnopqrstuvwxyz'.repeat(3)}
              </div>

              {/* Markers */}
              <div style={{ display: 'flex', gap: 40, justifyContent: 'center', marginBottom: 24 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 24,
                  backgroundColor: '#e91e8a', color: c.white,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, fontWeight: 700, fontFamily: FONT,
                }}>52</div>
                <div style={{
                  width: 48, height: 48, borderRadius: 24,
                  backgroundColor: '#e91e8a', color: c.white,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, fontWeight: 700, fontFamily: FONT,
                }}>78</div>
              </div>

              {/* Sample text */}
              <div style={{ fontSize: 14, fontFamily: FONT, color: c.gray120, lineHeight: '1.8', maxWidth: 500 }}>
                Lorem ipsum dolor sit amet consectetur. In quam amet risus et aliquam sed eget velit. Hendrerit nunc maecenas amet at euismod tortor facilisis nisi amet. Bibendum arcu sapien aliquam bibendum amet.
              </div>
            </div>
          </SpecCard>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 20, fontFamily: FONT }}>
            The optimum measure is defined by the amount of characters in the line. Anything from <strong>52–78 characters</strong>, including spaces (two to three alphabet lengths), is widely regarded as a satisfactory line length for a single-column page. Keep your Measure within these guidelines for best legibility.
          </p>
        </Section>

        {/* ─── TEXT COLORS ─── */}
        <Section id="text-colors" title="Text colors" refs={sectionRefs}>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginBottom: 20, fontFamily: FONT }}>
            Text color should be carefully considered, with legibility and accessibility as primary concerns. Text color options in light mode are listed below.
          </p>

          {/* Token table */}
          <div style={{ border: `1px solid ${c.gray20}`, borderRadius: 8, overflow: 'hidden', marginBottom: 24 }}>
            {/* Header row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', backgroundColor: c.gray10, padding: '12px 20px' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: c.gray160, fontFamily: FONT }}>Token</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: c.gray160, fontFamily: FONT }}>Value</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: c.gray160, fontFamily: FONT }}>Usage</span>
            </div>
            {TEXT_COLOR_TOKENS.map((tok, idx) => (
              <div
                key={tok.token}
                style={{
                  display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
                  padding: '14px 20px', borderTop: `1px solid ${c.gray20}`,
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: 8,
                    backgroundColor: tok.hex,
                    border: tok.hex === '#ffffff' ? `1px solid ${c.gray20}` : 'none',
                  }} />
                  <Code style={{ fontSize: 13 }}>{tok.token}</Code>
                </div>
                <Code style={{ fontSize: 13 }}>{tok.value}</Code>
                <span style={{ fontSize: 13, color: c.gray120, fontFamily: FONT }}>{tok.usage}</span>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', fontFamily: FONT }}>
            For ideal visual contrast, avoid black text. You may need to use it on top of a specific background color, for accessibility reasons only. This decision should be made on a case-by-case basis.
          </p>

          {/* Use when / Don't use when */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 32 }}>
            <div>
              <h4 style={{ fontSize: 18, fontWeight: 700, color: c.gray160, fontFamily: FONT, marginBottom: 12 }}>Use when</h4>
              <ul style={{ fontSize: 14, color: c.gray120, lineHeight: '2', fontFamily: FONT, paddingLeft: 20 }}>
                <li>Conveying additional meaning or context of text content</li>
                <li>Adding visual weight to important snippets of information</li>
                <li>Downplaying copy that does not need to be prominently displayed</li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: 18, fontWeight: 700, color: c.gray160, fontFamily: FONT, marginBottom: 12 }}>Don't use when</h4>
              <ul style={{ fontSize: 14, color: c.gray120, lineHeight: '2', fontFamily: FONT, paddingLeft: 20 }}>
                <li>The text is more than a few words and doesn't need any attributes (icon or color)</li>
              </ul>
            </div>
          </div>
        </Section>

        {/* ─── TEXT BACKGROUNDS ─── */}
        <Section id="text-backgrounds" title="Text backgrounds" refs={sectionRefs}>
          <h4 style={{ fontSize: 18, fontWeight: 700, color: c.gray160, fontFamily: FONT, marginBottom: 12 }}>Background and surface</h4>
          <SpecCard>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 24 }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: c.gray160, border: `1px solid ${c.gray20}` }} />
                <Code>ld.semantic.color.text</Code>
                <span style={{ flex: 1 }} />
                <span style={{ fontSize: 14, fontWeight: 700, fontFamily: FONT, color: c.gray160 }}>Main content text</span>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: c.blue100 }} />
                <Code>ld.semantic.color.surface.brand</Code>
                <span style={{ flex: 1 }} />
                <span style={{ fontSize: 14, fontFamily: FONT, color: c.gray120 }}>Brand-colored surfaces</span>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: c.gray10 }} />
                <Code>ld.semantic.color.surface</Code>
                <span style={{ flex: 1 }} />
                <span style={{ fontSize: 14, fontFamily: FONT, color: c.gray120 }}>Elevated surfaces</span>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: c.white, border: `1px solid ${c.gray20}` }} />
                <Code>ld.semantic.color.background</Code>
                <span style={{ flex: 1 }} />
                <span style={{ fontSize: 14, fontFamily: FONT, color: c.gray120 }}>Page background</span>
              </div>
            </div>
          </SpecCard>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 20, fontFamily: FONT }}>
            The color of the text and its background will depend on what element the text is being placed on. General text tokens, such as <Code>ld.semantic.color.text</Code>, is recommended for use on backgrounds and surfaces. If your app has both light and dark themes, the text color should provide sufficient contrast with the type of element the text is placed on.
          </p>

          <h4 style={{ fontSize: 18, fontWeight: 700, color: c.gray160, fontFamily: FONT, marginTop: 32, marginBottom: 12 }}>Fill</h4>
          <SpecCard>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#f4b0ae' }} />
                <Code>ld.semantic.color.fill.negative.subtle</Code>
              </div>
              <div style={{
                backgroundColor: red5,
                border: `1px solid ${c.red100}`,
                borderRadius: 8, padding: '12px 24px',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <span style={{ fontSize: 16, color: c.red100, fontFamily: FONT }}>Please correct the errors below.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: c.red100 }} />
                <Code>ld.semantic.color.text.onFill.negative.subtle</Code>
              </div>
            </div>
          </SpecCard>
          <p style={{ fontSize: 16, color: c.gray120, lineHeight: '1.6', marginTop: 20, fontFamily: FONT }}>
            For fills, general text tokens (e.g. <Code>ld.semantic.color.text</Code>) should not be placed on top of a fill. Fill tokens are always paired with explicit <Code>text.onFill</Code> tokens to meet sufficient contrast as a fill may vary color.
          </p>
        </Section>

      </div>

      {/* ── On this page TOC ── */}
      <div style={{ width: 200, flexShrink: 0, position: 'sticky', top: 48, alignSelf: 'flex-start' }}>
        <div style={{ fontSize: 13, color: c.gray100, fontFamily: FONT, marginBottom: 8 }}>On this page</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: c.gray160, fontFamily: FONT, marginBottom: 16 }}>Typography</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {TOC.map(item => {
            const isActive = activeSection === item.id;
            return (
              <div
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  fontSize: 13, fontFamily: FONT, cursor: 'pointer',
                  color: isActive ? c.gray160 : c.gray100,
                  fontWeight: isActive ? 700 : 400,
                  padding: '6px 12px',
                  borderLeft: isActive ? `3px solid ${c.blue100}` : '3px solid transparent',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={(e: any) => { if (!isActive) e.currentTarget.style.color = c.gray160; }}
                onMouseLeave={(e: any) => { if (!isActive) e.currentTarget.style.color = c.gray100; }}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

// ── Helper components ──────────────────────────────────────────────────────

const red5 = '#fff0f0';

/** Section wrapper with title + horizontal rule */
const Section: React.FC<{
  id: string;
  title: string;
  refs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
  children: React.ReactNode;
}> = ({ id, title, refs, children }) => (
  <div
    id={id}
    ref={(el: any) => { refs.current[id] = el; }}
    style={{ marginBottom: 56, scrollMarginTop: 32 }}
  >
    <h2 style={{ fontSize: 28, fontWeight: 700, color: c.gray160, fontFamily: FONT, marginBottom: 8 }}>{title}</h2>
    <div style={{ height: 3, backgroundColor: c.gray160, marginBottom: 24 }} />
    {children}
  </div>
);

/** Gray spec card container */
const SpecCard: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{
    backgroundColor: '#F7F7F8', borderRadius: 8,
    padding: 24, border: `1px solid ${c.gray20}`,
    ...style,
  }}>
    {children}
  </div>
);

/** Inline code/token pill */
const Code: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <code style={{
    fontSize: 13, fontFamily: "'Courier New', Consolas, monospace",
    backgroundColor: '#f1f1f2', padding: '2px 8px', borderRadius: 4,
    color: c.gray160, ...style,
  }}>
    {children}
  </code>
);

/** Token annotation pill (like Figma's token labels) */
const TokenPill: React.FC<{ label: string; token: string }> = ({ label, token }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 8,
    backgroundColor: c.white, border: `1px solid ${c.gray20}`,
    borderRadius: 6, padding: '6px 12px',
  }}>
    <span style={{ fontSize: 12, color: c.gray100, fontFamily: FONT }}>{label}</span>
    <span style={{ fontSize: 12, color: c.gray160, fontFamily: "'Courier New', monospace" }}>{token}</span>
  </div>
);
