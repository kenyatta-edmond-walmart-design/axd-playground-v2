/**
 * PhoneFrame — iPhone 15 Pro shell for Sandbox preview
 * ─────────────────────────────────────────────────────────────────────
 * Replicates the phone frame from preview-app/public/style.css:
 *   - iPhone 15 Pro: 393×852px, 54px border-radius, Dynamic Island
 *   - iPad Mini: 744×1133px
 *   - Pixel 7: 412×915px
 *
 * Children render inside the "screen" area with overflow hidden.
 */

import React from 'react';

// ═══════════════════════════════════════════════════════════════════════
// DEVICE PRESETS
// ═══════════════════════════════════════════════════════════════════════

export type DeviceId = 'iphone-15-pro' | 'iphone-se' | 'pixel-7' | 'ipad-mini' | 'blueprint';

export interface DevicePreset {
  id: DeviceId;
  label: string;
  width: number;
  height: number;
  borderRadius: number;
  screenInset: number;
  screenRadius: number;
  hasDynamicIsland: boolean;
  hasNotch: boolean;
  scale: number; // scale factor if frame is too tall for viewport
  dark?: boolean; // simple dark shell (Blueprint style) instead of titanium
}

export const DEVICES: DevicePreset[] = [
  {
    id: 'iphone-15-pro',
    label: 'iPhone 15 Pro',
    width: 393, height: 852,
    borderRadius: 54, screenInset: 6, screenRadius: 48,
    hasDynamicIsland: true, hasNotch: false, scale: 1,
  },
  {
    id: 'iphone-se',
    label: 'iPhone SE',
    width: 375, height: 667,
    borderRadius: 0, screenInset: 0, screenRadius: 0,
    hasDynamicIsland: false, hasNotch: false, scale: 1,
  },
  {
    id: 'pixel-7',
    label: 'Pixel 7',
    width: 412, height: 915,
    borderRadius: 40, screenInset: 4, screenRadius: 36,
    hasDynamicIsland: false, hasNotch: false, scale: 0.9,
  },
  {
    id: 'ipad-mini',
    label: 'iPad Mini',
    width: 744, height: 1133,
    borderRadius: 24, screenInset: 4, screenRadius: 20,
    hasDynamicIsland: false, hasNotch: false, scale: 0.65,
  },
  {
    id: 'blueprint',
    label: 'Blueprint',
    width: 440, height: 932,
    borderRadius: 40, screenInset: 0, screenRadius: 40,
    hasDynamicIsland: false, hasNotch: false, scale: 1,
    dark: true,
  },
];

// ═══════════════════════════════════════════════════════════════════════
// PHONE FRAME COMPONENT
// ═══════════════════════════════════════════════════════════════════════

interface PhoneFrameProps {
  device: DevicePreset;
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ device, children }) => {
  const { width, height, borderRadius, screenInset, screenRadius, hasDynamicIsland, scale, dark } = device;

  // ── Dark (Blueprint) shell — simple black rounded rect ──────────────
  if (dark) {
    return (
      <div style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        flexShrink: 0,
      }}>
        <div style={{
          borderRadius: borderRadius + 8,
          padding: 8,
          backgroundColor: '#1a1a1a',
          boxShadow: '0 25px 80px rgba(0,0,0,0.22)',
        }}>
          <div style={{
            width, height,
            borderRadius,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column' as const,
            fontFamily: 'EverydaySans, -apple-system, BlinkMacSystemFont, sans-serif',
          }}>
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      transform: `scale(${scale})`,
      transformOrigin: 'top center',
      flexShrink: 0,
    }}>
      {/* Titanium shell */}
      <div style={{
        width, height, borderRadius,
        background: 'linear-gradient(160deg, #D4D4D4 0%, #B8B8B8 50%, #C8C8C8 100%)',
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.6), 0 0 0 1px rgba(0,0,0,0.18), 0 0 0 3px #C0C0C0, 0 32px 80px rgba(0,0,0,0.22)',
        position: 'relative' as const,
        overflow: 'hidden',
      }}>

        {/* Power button (right side) */}
        {borderRadius > 0 && (
          <>
            <div style={{
              position: 'absolute' as const, right: -3, top: 160,
              width: 4, height: 76, background: '#A8A8A8',
              borderRadius: '0 3px 3px 0',
            }} />
            <div style={{
              position: 'absolute' as const, right: -3, top: 260,
              width: 4, height: 76, background: '#A8A8A8',
              borderRadius: '0 3px 3px 0',
            }} />
            {/* Volume buttons (left side) */}
            <div style={{
              position: 'absolute' as const, left: -3, top: 130,
              width: 4, height: 42, background: '#A8A8A8',
              borderRadius: '3px 0 0 3px',
            }} />
            <div style={{
              position: 'absolute' as const, left: -3, top: 192,
              width: 4, height: 42, background: '#A8A8A8',
              borderRadius: '3px 0 0 3px',
            }} />
            <div style={{
              position: 'absolute' as const, left: -3, top: 246,
              width: 4, height: 42, background: '#A8A8A8',
              borderRadius: '3px 0 0 3px',
            }} />
          </>
        )}

        {/* Screen area */}
        <div style={{
          position: 'absolute' as const,
          inset: screenInset,
          borderRadius: screenRadius,
          overflow: 'hidden',
          background: '#fff',
        }}>
          {/* Dynamic Island */}
          {hasDynamicIsland && (
            <div style={{
              position: 'absolute' as const,
              top: 12,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 120, height: 34,
              background: '#000',
              borderRadius: 20,
              zIndex: 200,
              pointerEvents: 'none' as const,
            }} />
          )}

          {/* App content — fills entire screen */}
          <div style={{
            width: '100%', height: '100%',
            display: 'flex', flexDirection: 'column' as const,
            fontFamily: 'EverydaySans, -apple-system, BlinkMacSystemFont, sans-serif',
          }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
