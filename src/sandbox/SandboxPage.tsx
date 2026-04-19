/**
 * SandboxPage — Scenario Runner with Phone Frame Preview
 * ─────────────────────────────────────────────────────────────────────
 * The main Sandbox & QA page. Lets designers:
 *   1. Pick a scenario (screen/workflow) from a dropdown
 *   2. Choose device size (iPhone 15 Pro, SE, Pixel 7, iPad Mini)
 *   3. Switch theme (Walmart, Sam's Club, Bodega)
 *   4. Preview language (English, Spanish)
 *   5. See the scenario rendered in a pixel-accurate phone frame
 *
 * Scenarios are self-contained .tsx files that import from the 3205
 * canonical component library — one source, many arrangements.
 */

import React, { useState, useCallback, Component } from 'react';
import { PhoneFrame, DEVICES, DeviceId } from './PhoneFrame';

// ═══════════════════════════════════════════════════════════════════════
// ERROR BOUNDARY — catches scenario render crashes, shows error instead
// of blank page
// ═══════════════════════════════════════════════════════════════════════

interface EBState { error: Error | null; }
class ScenarioErrorBoundary extends Component<{ scenarioId: string; onReset: () => void; children: React.ReactNode }, EBState> {
  state: EBState = { error: null };
  static getDerivedStateFromError(error: Error): EBState { return { error }; }
  componentDidUpdate(prev: { scenarioId: string }) {
    if (prev.scenarioId !== this.props.scenarioId && this.state.error) {
      this.setState({ error: null });
    }
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 20, background: '#fff1f2', height: '100%', overflow: 'auto', fontFamily: 'monospace' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#c50f1f', marginBottom: 8 }}>
            ⚠️ Scenario "{this.props.scenarioId}" crashed
          </div>
          <div style={{ fontSize: 11, color: '#c50f1f', whiteSpace: 'pre-wrap', wordBreak: 'break-word', marginBottom: 12 }}>
            {this.state.error.message}
          </div>
          <button
            onClick={this.props.onReset}
            style={{ fontSize: 11, padding: '4px 10px', background: '#c50f1f', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}
          >
            ← Go back to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Scenarios ────────────────────────────────────────────────────────
import { TodaysPlanScenario } from './scenarios/TodaysPlanScenario';

// ── Phase 3 Inventory Scenarios ──────────────────────────────────────
import { ItemInformationScenario } from './scenarios/ItemInformationScenario';
import { PriceChangesScenario } from './scenarios/PriceChangesScenario';
import { ShelfAvailabilityScenario } from './scenarios/ShelfAvailabilityScenario';
import { VizPickScenario } from './scenarios/VizPickScenario';
import { ReceivingScenario } from './scenarios/ReceivingScenario';
import { TopstockScenario } from './scenarios/TopstockScenario';
import { AisleLocationScenario } from './scenarios/AisleLocationScenario';
import { PinpointScenario } from './scenarios/PinpointScenario';
import { RFIDScanningScenario } from './scenarios/RFIDScanningScenario';
import { ModularsScenario } from './scenarios/ModularsScenario';
import { FeaturesScenario } from './scenarios/FeaturesScenario';
import { ManagerApprovalsScenario } from './scenarios/ManagerApprovalsScenario';
import { MWHomeScenario } from './scenarios/MWHomeScenario';
import { StepScenario } from './scenarios/StepScenario';

// ═══════════════════════════════════════════════════════════════════════
// TOKENS (matches App.tsx sidebar tokens)
// ═══════════════════════════════════════════════════════════════════════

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

// ═══════════════════════════════════════════════════════════════════════
// SCENARIO REGISTRY
// ═══════════════════════════════════════════════════════════════════════

type ThemeId = 'walmart' | 'sams' | 'bodega';
type LangId = 'en' | 'es' | 'fr';

interface ScenarioMeta {
  id: string;
  label: string;
  description: string;
  category: 'screen' | 'workflow' | 'component';
}

const SCENARIOS: ScenarioMeta[] = [
  // ── For You ───────────────────────────────────────────────────────
  {
    id: 'for-you',
    label: 'For You',
    description: 'The complete For You screen: AX App Header, AX Clocking Widget, 7 personalized action items, 3 Things to know cards, and the AX Bottom Nav with floating AI assistant.',
    category: 'screen',
  },
  // ── Step ──────────────────────────────────────────────────────────
  {
    id: 'step',
    label: 'Step',
    description: 'Default build template with AX App Header and button group. Use as a starting point for step/flow screens.',
    category: 'screen',
  },
];

const THEMES: { id: ThemeId; label: string; accent: string }[] = [
  { id: 'walmart', label: 'Walmart', accent: '#0071DC' },
  { id: 'sams',    label: "Sam's Club", accent: '#0060A9' },
  { id: 'bodega',  label: 'Bodega', accent: '#E8490F' },
];

const LANGUAGES: { id: LangId; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Spanish' },
  { id: 'fr', label: 'French' },
];

// ═══════════════════════════════════════════════════════════════════════
// SANDBOX PAGE
// ═══════════════════════════════════════════════════════════════════════

export const SandboxPage: React.FC = () => {
  const [scenarioId, setScenarioId] = useState('for-you');
  const [deviceId, setDeviceId] = useState<DeviceId>('blueprint');
  const [themeId, setThemeId] = useState<ThemeId>('walmart');
  const [langId, setLangId] = useState<LangId>('en');

  const [zoom, setZoom] = useState(1);

  const device = DEVICES.find(d => d.id === deviceId) || DEVICES[0];
  const scenario = SCENARIOS.find(s => s.id === scenarioId) || SCENARIOS[0];
  const theme = THEMES.find(t => t.id === themeId) || THEMES[0];

  const zoomIn = useCallback(() => setZoom(z => Math.min(z + 0.1, 2)), []);
  const zoomOut = useCallback(() => setZoom(z => Math.max(z - 0.1, 0.3)), []);
  const zoomReset = useCallback(() => setZoom(1), []);
  const zoomPercent = Math.round(zoom * 100);

  const handleScenarioChange = (id: string) => {
    setScenarioId(id);
    if (id === 'for-you' && deviceId !== 'blueprint') setDeviceId('blueprint');
  };

  // Navigation between scenarios (from bottom nav taps, MegaNav links, etc.)
  const handleNavigate = (screen: string) => {
    console.log('[Sandbox] navigate →', screen);
    if (screen === 'home' || screen === 'foryou') {
      setScenarioId('for-you');
      return;
    }
    if (screen === 'todays-plan' || screen === 'plan') { setScenarioId('todays-plan'); return; }
    // Phase 3 inventory screens — map MegaNav slug → scenario id
    if (screen === 'aisle-locations') { setScenarioId('aisle-locations'); return; }
    if (screen === 'features') { setScenarioId('features'); return; }
    if (screen === 'item-information') { setScenarioId('item-information'); return; }
    if (screen === 'manager-approvals') { setScenarioId('manager-approvals'); return; }
    if (screen === 'modulars') { setScenarioId('modulars'); return; }
    if (screen === 'pinpoint') { setScenarioId('pinpoint'); return; }
    if (screen === 'price-changes') { setScenarioId('price-changes'); return; }
    if (screen === 'receiving') { setScenarioId('receiving'); return; }
    if (screen === 'rfid-scanning') { setScenarioId('rfid-scanning'); return; }
    if (screen === 'shelf-availability') { setScenarioId('shelf-availability'); return; }
    if (screen === 'topstock') { setScenarioId('topstock'); return; }
    if (screen === 'vizpick') { setScenarioId('vizpick'); return; }
  };

  // Render the active scenario
  const renderScenario = () => {
    const goBack = () => setScenarioId('for-you');

    switch (scenarioId) {
      // ── For You ────────────────────────────────────────────────────
      case 'for-you':
        return <MWHomeScenario onNavigate={handleNavigate} />;
      // ── Step ───────────────────────────────────────────────────────
      case 'step':
        return <StepScenario onNavigate={handleNavigate} />;
      // ── Inventory screens (reachable via MegaNav from Base) ────────
      case 'todays-plan':
        return <TodaysPlanScenario onNavigate={handleNavigate} />;
      case 'item-information':
        return <ItemInformationScenario onBack={goBack} />;
      case 'price-changes':
        return <PriceChangesScenario onBack={goBack} />;
      case 'shelf-availability':
        return <ShelfAvailabilityScenario onBack={goBack} />;
      case 'vizpick':
        return <VizPickScenario onBack={goBack} />;
      case 'receiving':
        return <ReceivingScenario onBack={goBack} />;
      case 'topstock':
        return <TopstockScenario onBack={goBack} />;
      case 'aisle-locations':
        return <AisleLocationScenario onBack={goBack} />;
      case 'pinpoint':
        return <PinpointScenario onBack={goBack} />;
      case 'rfid-scanning':
        return <RFIDScanningScenario onBack={goBack} />;
      case 'modulars':
        return <ModularsScenario onBack={goBack} />;
      case 'features':
        return <FeaturesScenario onBack={goBack} />;
      case 'manager-approvals':
        return <ManagerApprovalsScenario onBack={goBack} />;
      default:
        return (
          <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
            <p style={{ color: c.gray100, fontSize: 14, textAlign: 'center' }}>
              Scenario "{scenarioId}" not yet migrated.
            </p>
          </div>
        );
    }
  };

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      fontFamily: 'EverydaySans, -apple-system, sans-serif',
      minHeight: '100vh',
    }}>
      {/* ── Page Header ───────────────────────────────────────────── */}
      <div style={{
        padding: '24px 32px 0',
        borderBottom: `1px solid ${c.gray20}`,
        backgroundColor: c.white,
      }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: c.navy, margin: '0 0 4px' }}>
          Sandbox
        </h1>
        <p style={{ fontSize: 14, color: c.gray100, margin: '0 0 20px', lineHeight: '1.5' }}>
          Preview scenarios on different devices, themes, and languages. Each scenario pulls from the single component library.
        </p>

        {/* ── Control Bar ───────────────────────────────────────────── */}
        <div style={{
          display: 'flex', gap: 16, flexWrap: 'wrap' as const, paddingBottom: 16,
          alignItems: 'flex-end', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' as const, alignItems: 'flex-end' }}>
            {/* Scenario picker */}
            <ControlGroup label="Scenario">
              <select
                value={scenarioId}
                onChange={e => handleScenarioChange(e.target.value)}
                style={selectStyle}
              >
                {SCENARIOS.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </ControlGroup>

            {/* Device picker */}
            <ControlGroup label="Device">
              <select
                value={deviceId}
                onChange={e => setDeviceId(e.target.value as DeviceId)}
                style={selectStyle}
              >
                {DEVICES.map(d => (
                  <option key={d.id} value={d.id}>{d.label}</option>
                ))}
              </select>
            </ControlGroup>

            {/* Theme picker */}
            <ControlGroup label="Theme">
              <select
                value={themeId}
                onChange={e => setThemeId(e.target.value as ThemeId)}
                style={selectStyle}
              >
                {THEMES.map(t => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </ControlGroup>

            {/* Language */}
            <ControlGroup label="Language">
              <select
                value={langId}
                onChange={e => setLangId(e.target.value as LangId)}
                style={selectStyle}
              >
                {LANGUAGES.map(l => (
                  <option key={l.id} value={l.id}>{l.label}</option>
                ))}
              </select>
            </ControlGroup>
          </div>

          {/* Add new scenario */}
          <button
            onClick={() => alert('Add new scenario coming soon!')}
            style={{
              fontFamily: 'EverydaySans, -apple-system, sans-serif',
              fontSize: 13,
              fontWeight: 700,
              padding: '9px 18px',
              borderRadius: 8,
              border: 'none',
              backgroundColor: c.blue100,
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              whiteSpace: 'nowrap' as const,
            }}
          >
            <span style={{ fontSize: 18, lineHeight: 1, marginTop: -1 }}>+</span>
            Add new scenario
          </button>
        </div>
      </div>

      {/* ── Preview Area ──────────────────────────────────────────── */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#EBF2FF',
        overflow: 'hidden',
        position: 'relative' as const,
      }}>
        {/* Canvas — scrollable, centers the device */}
        <div style={{
          flex: 1,
          overflow: 'auto',
          display: 'flex',
          padding: '40px 24px',
        }}>
          {/*
           * Sizer — explicit dimensions matching the final visual size.
           * We override PhoneFrame's internal scale (pass scale:1) and apply
           * the combined scale (device.scale × zoom) here so the scroll
           * container knows the true rendered size.
           */}
          <div style={{
            margin: 'auto',
            width: device.width * device.scale * zoom,
            height: device.height * device.scale * zoom,
            flexShrink: 0,
            position: 'relative' as const,
            transition: 'width 0.15s ease, height 0.15s ease',
          }}>
            <div style={{
              position: 'absolute' as const,
              top: 0,
              left: 0,
              transform: `scale(${device.scale * zoom})`,
              transformOrigin: 'top left',
              transition: 'transform 0.15s ease',
            }}>
              <PhoneFrame device={{ ...device, scale: 1 }}>
                <ScenarioErrorBoundary
                  scenarioId={scenarioId}
                  onReset={() => setScenarioId(scenarioId === 'for-you' ? 'for-you' : 'base')}
                >
                  {renderScenario()}
                </ScenarioErrorBoundary>
              </PhoneFrame>
            </div>
          </div>
        </div>

        {/* Zoom controls — bottom-right */}
        <div style={{
          position: 'absolute' as const,
          bottom: 20,
          right: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          backgroundColor: c.white,
          borderRadius: 10,
          boxShadow: '0 2px 12px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)',
          padding: '4px 6px',
          zIndex: 100,
        }}>
          <ZoomButton label="−" title="Zoom out" onClick={zoomOut} />
          <button
            onClick={zoomReset}
            title="Reset zoom"
            style={{
              ...zoomBtnBase,
              width: 48,
              fontSize: 11,
              fontWeight: 600,
              color: c.gray160,
            }}
          >
            {zoomPercent}%
          </button>
          <ZoomButton label="+" title="Zoom in" onClick={zoomIn} />
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════════════════════════════════

const ControlGroup: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <label style={{
      display: 'block', fontSize: 11, fontWeight: 600, color: c.gray100,
      textTransform: 'uppercase' as const, letterSpacing: 0.6, marginBottom: 6,
    }}>
      {label}
    </label>
    {children}
  </div>
);

const MetaRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
    <span style={{ fontSize: 12, color: c.gray100 }}>{label}</span>
    <span style={{ fontSize: 12, fontWeight: 600, color: c.gray160, textTransform: 'capitalize' as const }}>{value}</span>
  </div>
);

// ── Zoom button ──────────────────────────────────────────────────────

const zoomBtnBase: React.CSSProperties = {
  fontFamily: 'EverydaySans, -apple-system, sans-serif',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 32,
  height: 32,
  borderRadius: 6,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontSize: 16,
  fontWeight: 600,
  color: c.gray160,
  lineHeight: 1,
};

const ZoomButton: React.FC<{ label: string; title: string; onClick: () => void }> = ({ label, title, onClick }) => (
  <button onClick={onClick} title={title} style={zoomBtnBase}>
    {label}
  </button>
);

// ═══════════════════════════════════════════════════════════════════════
// SHARED STYLES
// ═══════════════════════════════════════════════════════════════════════

const selectStyle: React.CSSProperties = {
  fontFamily: 'EverydaySans, -apple-system, sans-serif',
  fontSize: 13,
  fontWeight: 600,
  padding: '8px 32px 8px 12px',
  borderRadius: 8,
  border: `1.5px solid ${c.gray20}`,
  backgroundColor: c.white,
  color: c.gray160,
  cursor: 'pointer',
  appearance: 'none' as const,
  backgroundImage: `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#74767c"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>')}")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 10px center',
  minWidth: 220,
};


