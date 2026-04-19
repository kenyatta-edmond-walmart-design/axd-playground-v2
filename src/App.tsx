import React, { useState } from 'react';

// ── Page imports ──
import { CurrentScreen } from './screens/CurrentScreen';
import { ColorsShowcase } from './screens/ColorsShowcase';
import { TypographyShowcase } from './screens/TypographyShowcase';
import { LdIconShowcase } from './screens/LdIconShowcase';
import { IllustrationShowcase } from './screens/IllustrationShowcase';
import { ScreensShowcase } from './screens/ScreensShowcase';
import { WorkflowsShowcase } from './screens/WorkflowsShowcase';
import { ComponentsShowcase } from './screens/ComponentsShowcase';
import { SandboxPage } from './sandbox/SandboxPage';

// =============================================================================
// TYPES
// =============================================================================

type PageId =
  // Materials
  | 'design-systems-colors'
  | 'design-systems-typography'
  | 'design-systems-icons'
  | 'design-systems-illustrations'
  | 'patterns'
  | 'components'
  // Model
  | 'blueprint'
  // Workflows
  | 'workflows-canvas'
  | 'workflows-registry'
  // Proto-build
  | 'sandbox-qa'
  | 'walkthrough';

interface NavItem {
  id: PageId;
  label: string;
  icon: string; // SVG path d
}

interface NavSection {
  id: string;
  label: string;
  icon: string; // SVG path d for collapsed state
  items: NavItem[];
}

// =============================================================================
// DESIGN TOKENS
// =============================================================================

const c = {
  white: '#ffffff',
  blue5: '#f0f5ff',
  blue10: '#e9f1fe',
  blue100: '#0053E2',
  navy: '#001E60',
  gray5: '#f8f8f8',
  gray10: '#f1f1f2',
  gray20: '#e3e4e5',
  gray40: '#abacad',
  gray100: '#74767c',
  gray120: '#46474a',
  gray160: '#2e2f32',
};

// =============================================================================
// SUB-NAVIGATION MAP
// =============================================================================

interface SubNavItem { id: string; label: string; }

const PAGE_SUB_NAV: Partial<Record<PageId, SubNavItem[]>> = {
  'patterns': [
    { id: 'figma',         label: 'For You' },
    { id: 'todays-plan',   label: "Today's Plan" },
    { id: 'nav',           label: 'Navigation' },
    { id: 'data',          label: 'Data Display' },
    { id: 'page-elements', label: 'Page Elements' },
    { id: 'list',          label: 'List Items' },
    { id: 'messaging',     label: 'Messaging & Insight' },
    { id: 'overlays',      label: 'Overlays & Sheets' },
    { id: 'states',        label: 'Empty & Loading States' },
    { id: 'icons',         label: 'Icons' },
  ],
  'blueprint': [
    { id: 'for-you',     label: 'For You' },
    { id: 'todays-plan', label: "Today's Plan" },
  ],
};

// =============================================================================
// NAVIGATION STRUCTURE
// =============================================================================

const NAV_SECTIONS: NavSection[] = [
  {
    id: 'materials',
    label: 'Design Systems',
    // Palette/swatch icon
    icon: 'M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z',
    items: [
      {
        id: 'design-systems-colors',
        label: 'Colors',
        icon: 'M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z',
      },
      {
        id: 'design-systems-typography',
        label: 'Typography',
        icon: 'M9.93 13.5h4.14L12 7.98 9.93 13.5zM20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-4.05 16.5l-1.14-3H9.17l-1.12 3H5.96l5.11-13h1.86l5.11 13h-2.09z',
      },
      {
        id: 'design-systems-icons',
        label: 'Icons',
        icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
      },
      {
        id: 'design-systems-illustrations',
        label: 'Illustrations',
        icon: 'M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
      },
      {
        id: 'components',
        label: 'Components',
        icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z',
      },
      {
        id: 'patterns',
        label: 'Patterns',
        icon: 'M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z',
      },
    ],
  },
  {
    id: 'model',
    label: 'Model',
    // Blueprint/layers icon
    icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 17h2v-7H7v7zm4 0h2V7h-2v10zm4 0h2v-4h-2v4z',
    items: [
      {
        id: 'blueprint',
        label: 'Blueprint',
        icon: 'M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z',
      },
      {
        id: 'workflows-canvas',
        label: 'Workflow Canvas',
        // Artboard/canvas icon
        icon: 'M3 5v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2zm4 0h10v14H7V5z',
      },
      {
        id: 'workflows-registry',
        label: 'Workflow Registry',
        // List/registry icon
        icon: 'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
      },
    ],
  },
  {
    id: 'proto-build',
    label: 'Proto-build',
    // Beaker/flask icon
    icon: 'M7 2v2h1v7.15L4.75 17.5A2.5 2.5 0 007 21h10a2.5 2.5 0 002.25-3.5L16 11.15V4h1V2H7zm7 9.85L17.23 18H6.77L10 11.85V4h4v7.85z',
    items: [
      {
        id: 'sandbox-qa',
        label: 'Sandbox',
        icon: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM6 10h2v2H6v-2zm0 4h8v2H6v-2zm10 0h2v2h-2v-2zm-6-4h8v2h-8v-2z',
      },
      {
        id: 'walkthrough',
        label: 'Walkthrough',
        icon: 'M10 8v8l5-4-5-4zm9-5H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z',
      },
    ],
  },
];

// =============================================================================
// SVG ICON HELPER
// =============================================================================

const NavIcon: React.FC<{ d: string; color?: string; size?: number }> = ({ d, color = c.gray100, size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill={color}>
    <path d={d} />
  </svg>
);

// Collapse/expand toggle icon (chevron)
const CollapseIcon: React.FC<{ collapsed: boolean; color?: string }> = ({ collapsed, color = c.gray100 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={18} height={18} fill={color}
    style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
  </svg>
);

// Section expand/collapse chevron
const ChevronDown: React.FC<{ expanded: boolean; color?: string }> = ({ expanded, color = c.gray100 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={16} height={16} fill={color}
    style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
  </svg>
);

// =============================================================================
// COMING SOON PAGE
// =============================================================================

const ComingSoon: React.FC<{ title: string; description: string; icon: string }> = ({ title, description, icon }) => (
  <div style={{
    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    padding: 48, fontFamily: 'EverydaySans, -apple-system, sans-serif',
  }}>
    <div style={{
      width: 80, height: 80, borderRadius: 20, backgroundColor: c.blue10,
      display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24,
    }}>
      <NavIcon d={icon} color={c.blue100} size={36} />
    </div>
    <h2 style={{ fontSize: 28, fontWeight: 700, color: c.gray160, margin: '0 0 8px', textAlign: 'center' }}>{title}</h2>
    <p style={{ fontSize: 16, color: c.gray100, maxWidth: 420, textAlign: 'center', lineHeight: '1.6', margin: 0 }}>{description}</p>
    <div style={{
      marginTop: 24, padding: '8px 20px', borderRadius: 999,
      backgroundColor: c.gray10, border: `1px solid ${c.gray20}`,
      fontSize: 13, fontWeight: 600, color: c.gray120,
    }}>
      Coming Soon
    </div>
  </div>
);

// =============================================================================
// APP — COLLAPSIBLE SIDEBAR + PAGE ROUTER
// =============================================================================

export const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    materials: true,
    model: true,
    'proto-build': true,
  });
  const [activeSubSection, setActiveSubSection] = useState<string | null>(null);
  const [activePage, setActivePage] = useState<PageId>(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '';
    // Map old hashes to new page IDs
    if (hash === 'colors') return 'design-systems-colors';
    if (hash === 'typography') return 'design-systems-typography';
    if (hash === 'icons') return 'design-systems-icons';
    if (hash === 'illustrations') return 'design-systems-illustrations';
    if (hash === 'screens') return 'blueprint';
    if (hash === 'workflows') return 'workflows-canvas';
    if (hash === 'components') return 'patterns';
    if (hash) return (hash as PageId) || 'patterns';
    return 'patterns';
  });

  // Search state for pages that need it
  const [colorSearch, setColorSearch] = useState('');
  const [iconSearch, setIconSearch] = useState('');
  const [illustSearch, setIllustSearch] = useState('');
  const [iconSet, setIconSet] = useState<'ld' | 'ax'>('ld');

  const navigate = (page: PageId) => {
    setActivePage(page);
    setActiveSubSection(null);
    if (typeof window !== 'undefined') window.location.hash = page;
  };

  const scrollToSubSection = (subId: string) => {
    setActiveSubSection(subId);
    // Small delay so the content has painted before scrolling
    requestAnimationFrame(() => {
      document.getElementById(subId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  const sidebarWidth = collapsed ? 64 : 260;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'EverydaySans, -apple-system, sans-serif' }}>

      {/* ══════════════════════════════════════════════════════════════
          SIDEBAR
      ══════════════════════════════════════════════════════════════ */}
      <div style={{
        width: sidebarWidth,
        flexShrink: 0,
        borderRight: `1px solid ${c.gray20}`,
        position: 'sticky' as const,
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column' as const,
        backgroundColor: c.white,
        transition: 'width 0.2s ease',
        overflow: 'hidden',
      }}>

        {/* ── Logo ── */}
        <div style={{
          padding: collapsed ? '24px 0' : '24px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-start',
          gap: 10,
          minHeight: 72,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, backgroundColor: c.blue100,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: c.white, fontWeight: 700, fontSize: 14, flexShrink: 0,
          }}>AX</div>
          {!collapsed && (
            <div style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: c.navy, lineHeight: '1.2' }}>Patterns</div>
              <div style={{ fontSize: 11, color: c.gray120, lineHeight: '1.3' }}>PORTABLE KIT</div>
            </div>
          )}
        </div>

        {/* ── Nav Sections ── */}
        <div style={{ flex: 1, overflowY: 'auto', padding: collapsed ? '8px 0' : '8px 0' }}>
          {NAV_SECTIONS.map(section => {
            const isExpanded = expandedSections[section.id] !== false;
            const sectionActive = section.items.some(item => item.id === activePage);

            return (
              <div key={section.id} style={{ marginBottom: 4 }}>
                {/* Section header */}
                <div
                  onClick={() => {
                    if (collapsed) {
                      // In collapsed mode, clicking a section icon navigates to the first item
                      navigate(section.items[0].id);
                    } else {
                      toggleSection(section.id);
                    }
                  }}
                  title={collapsed ? section.label : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: collapsed ? 'center' : 'space-between',
                    padding: collapsed ? '10px 0' : '10px 16px',
                    cursor: 'pointer',
                    userSelect: 'none' as const,
                    borderLeft: sectionActive && collapsed ? `3px solid ${c.blue100}` : '3px solid transparent',
                    backgroundColor: sectionActive && collapsed ? c.blue5 : 'transparent',
                    transition: 'background-color 0.15s',
                  }}
                  onMouseEnter={(e: any) => { if (!sectionActive || !collapsed) e.currentTarget.style.backgroundColor = c.gray5; }}
                  onMouseLeave={(e: any) => { e.currentTarget.style.backgroundColor = sectionActive && collapsed ? c.blue5 : 'transparent'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <NavIcon d={section.icon} color={sectionActive ? c.blue100 : c.gray100} size={20} />
                    {!collapsed && (
                      <span style={{
                        fontSize: 12, fontWeight: 700, color: sectionActive ? c.blue100 : c.gray120,
                        textTransform: 'uppercase' as const, letterSpacing: 0.8,
                        whiteSpace: 'nowrap',
                      }}>
                        {section.label}
                      </span>
                    )}
                  </div>
                  {!collapsed && <ChevronDown expanded={isExpanded} color={c.gray100} />}
                </div>

                {/* Section items — hidden when collapsed or section not expanded */}
                {!collapsed && isExpanded && (
                  <div style={{ padding: '0 8px 4px' }}>
                    {section.items.map(item => {
                      const isActive = item.id === activePage;
                      return (
                        <div
                          key={item.id}
                          onClick={() => navigate(item.id)}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 10,
                            padding: '8px 12px 8px 28px', borderRadius: 8,
                            cursor: 'pointer', transition: 'all 0.15s',
                            backgroundColor: isActive ? c.blue5 : 'transparent',
                            borderLeft: isActive ? `3px solid ${c.blue100}` : '3px solid transparent',
                          }}
                          onMouseEnter={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = c.gray5; }}
                          onMouseLeave={(e: any) => { if (!isActive) e.currentTarget.style.backgroundColor = isActive ? c.blue5 : 'transparent'; }}
                        >
                          <NavIcon d={item.icon} color={isActive ? c.blue100 : c.gray100} size={16} />
                          <span style={{
                            fontSize: 13, fontWeight: isActive ? 700 : 400,
                            color: isActive ? c.blue100 : c.gray120,
                            whiteSpace: 'nowrap',
                          }}>
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* ── Context Sub-Nav Panel (inside scrollable nav) ── */}
          {(() => {
            const subItems = !collapsed ? PAGE_SUB_NAV[activePage] : null;
            if (!subItems) return null;
            return (
              <div style={{ borderTop: `1px solid ${c.gray20}`, marginTop: 8, paddingTop: 12, paddingBottom: 8 }}>
                <div style={{
                  padding: '0 20px 6px',
                  fontSize: 10, fontWeight: 700,
                  color: c.gray40,
                  textTransform: 'uppercase' as const,
                  letterSpacing: 0.8,
                }}>
                  Sections
                </div>
                {subItems.map(sub => {
                  const isSubActive = activeSubSection === sub.id;
                  return (
                    <div
                      key={sub.id}
                      onClick={() => scrollToSubSection(sub.id)}
                      style={{
                        padding: '5px 20px',
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: isSubActive ? 600 : 400,
                        color: isSubActive ? c.blue100 : c.gray120,
                        backgroundColor: isSubActive ? c.blue5 : 'transparent',
                        borderLeft: isSubActive ? `3px solid ${c.blue100}` : '3px solid transparent',
                        transition: 'all 0.12s',
                        userSelect: 'none' as const,
                      }}
                      onMouseEnter={(e: any) => { if (!isSubActive) e.currentTarget.style.backgroundColor = c.gray5; }}
                      onMouseLeave={(e: any) => { e.currentTarget.style.backgroundColor = isSubActive ? c.blue5 : 'transparent'; }}
                    >
                      {sub.label}
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>

        {/* ── Footer: Walmart + Collapse toggle ── */}
        <div style={{ borderTop: `1px solid ${c.gray20}` }}>
          {/* Walmart AI + Product + Design */}
          <div style={{
            padding: collapsed ? '12px 0' : '12px 20px',
            display: 'flex',
            alignItems: collapsed ? 'center' : 'flex-start',
            justifyContent: collapsed ? 'center' : 'flex-start',
            flexDirection: 'column' as const,
          }}>
            {collapsed ? (
              <span style={{ fontSize: 9, fontWeight: 700, color: c.gray100, textAlign: 'center' }}>WM</span>
            ) : (
              <>
                <span style={{ fontSize: 11, color: c.gray100 }}>Walmart · AI + Product + Design</span>
                <span style={{ fontSize: 10, color: c.gray40, marginTop: 2 }}>Version 2.0 · Port 3205</span>
              </>
            )}
          </div>

          {/* Collapse toggle button */}
          <div
            onClick={() => setCollapsed(!collapsed)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
              gap: 8, padding: collapsed ? '10px 0' : '10px 20px',
              cursor: 'pointer', borderTop: `1px solid ${c.gray20}`,
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={(e: any) => { e.currentTarget.style.backgroundColor = c.gray5; }}
            onMouseLeave={(e: any) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <CollapseIcon collapsed={collapsed} color={c.gray100} />
            {!collapsed && <span style={{ fontSize: 12, color: c.gray100 }}>Collapse</span>}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════════════════════════════ */}
      <div style={{ flex: 1, overflowY: 'auto', backgroundColor: c.white, display: 'flex', flexDirection: 'column' as const, minHeight: '100vh' }}>
        {activePage === 'design-systems-colors' && (
          <ColorsShowcase searchQuery={colorSearch} onSearchChange={setColorSearch} />
        )}
        {activePage === 'design-systems-typography' && (
          <TypographyShowcase />
        )}
        {activePage === 'design-systems-icons' && (
          <LdIconShowcase searchQuery={iconSearch} onSearchChange={setIconSearch} iconSet={iconSet} onIconSetChange={setIconSet} />
        )}
        {activePage === 'design-systems-illustrations' && (
          <IllustrationShowcase searchQuery={illustSearch} onSearchChange={setIllustSearch} />
        )}
        {activePage === 'patterns' && (
          <CurrentScreen activePage="components" />
        )}
        {activePage === 'components' && (
          <ComponentsShowcase />
        )}
        {activePage === 'blueprint' && (
          <ScreensShowcase />
        )}
        {activePage === 'workflows-canvas' && (
          <WorkflowsShowcase />
        )}
        {activePage === 'workflows-registry' && (
          <ComingSoon
            title="Workflow Registry"
            description="Browse, search, and manage published workflow templates. Share reusable workflows across teams and projects."
            icon="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"
          />
        )}
        {activePage === 'sandbox-qa' && (
          <SandboxPage />
        )}
        {activePage === 'walkthrough' && (
          <ComingSoon
            title="Walkthrough"
            description="Present blueprints and workflows to 4ITB partners and stakeholders. Interactive presentation mode with clickable prototype demos."
            icon="M10 8v8l5-4-5-4zm9-5H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"
          />
        )}
      </div>
    </div>
  );
};
