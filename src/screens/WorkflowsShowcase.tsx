/**
 * WorkflowsShowcase — Visual node-based workflow canvas
 * Built with pure React + SVG (no external graph library needed).
 *
 * Features:
 *   - Draggable nodes
 *   - Animated bezier edge connections
 *   - Zoom in/out (+ / − controls)
 *   - Pan (drag on canvas background)
 *   - Right-side Logic panel with node details
 *   - AX/LD design tokens throughout
 */

import React, { useState, useRef, useCallback, useEffect, memo } from 'react';
import { MWHomeScenario } from '../sandbox/scenarios/MWHomeScenario';
import { TodaysPlanScenario } from '../sandbox/scenarios/TodaysPlanScenario';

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
  green: '#2a8703',
  orange: '#e07000',
  yellow: '#c87f00',
  purple: '#6b21a8',
};

const font = 'EverydaySans, -apple-system, sans-serif';

// =============================================================================
// NODE TYPE DEFINITIONS
// =============================================================================

type NodeType = 'logic' | 'statement' | 'question-short' | 'question-multi' | 'rating' | 'ending';

type BlueprintScreen = 'for-you' | 'todays-plan' | null;

interface WorkflowNode {
  id: string;
  type: NodeType;
  label: string;
  sublabel?: string;
  blueprintScreen: BlueprintScreen;
  x: number;
  y: number;
}

interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

// =============================================================================
// WORKFLOW REGISTRY — multiple named workflows
// =============================================================================

interface WorkflowDef {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'active' | 'archived';
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

const WORKFLOWS: WorkflowDef[] = [
  {
    id: 'for-you-onboarding',
    name: 'For You — Personalization',
    description: 'Branching welcome flow based on associate role, with rating and completion.',
    status: 'active',
    nodes: [
      { id: 'start',   type: 'logic',          blueprintScreen: null,          label: 'Starting logic',   sublabel: 'based on role',                        x: 40,   y: 460 },
      { id: 'welcome', type: 'statement',      blueprintScreen: 'for-you',     label: 'WS.',              sublabel: 'Welcome!',                             x: 270,  y: 230 },
      { id: 's1',      type: 'question-short', blueprintScreen: 'for-you',     label: 'S1.',              sublabel: 'Hello, good to see you',               x: 550,  y: 60  },
      { id: 'q1',      type: 'question-multi', blueprintScreen: 'todays-plan', label: '1.',               sublabel: "Hello stranger! What's your name?",    x: 550,  y: 560 },
      { id: 'rate',    type: 'rating',         blueprintScreen: 'todays-plan', label: '2.',               sublabel: 'How would you rate this experience?',   x: 840,  y: 230 },
      { id: 'ending',  type: 'ending',         blueprintScreen: 'for-you',     label: 'A.',               sublabel: 'All done! Thanks for your time.',       x: 1120, y: 230 },
    ],
    edges: [
      { id: 'e1', source: 'start',   target: 'welcome' },
      { id: 'e2', source: 'welcome', target: 's1'      },
      { id: 'e3', source: 'welcome', target: 'q1'      },
      { id: 'e4', source: 's1',      target: 'rate'    },
      { id: 'e5', source: 'q1',      target: 'rate'    },
      { id: 'e6', source: 'rate',    target: 'ending'  },
    ],
  },
  {
    id: 'shift-goals',
    name: 'Shift Goals — Get Started',
    description: 'Guide associates from action card to completing their first shift goal.',
    status: 'active',
    nodes: [
      { id: 'trigger',  type: 'logic',          blueprintScreen: null,      label: 'Trigger',    sublabel: 'Action card tap',          x: 40,  y: 360 },
      { id: 'intro',    type: 'statement',      blueprintScreen: 'for-you', label: 'Intro.',     sublabel: 'Here are your shift goals', x: 270, y: 360 },
      { id: 'goal-a',   type: 'question-short', blueprintScreen: 'for-you', label: 'Goal A.',    sublabel: 'Stock Fresh produce',       x: 540, y: 180 },
      { id: 'goal-b',   type: 'question-multi', blueprintScreen: 'for-you', label: 'Goal B.',    sublabel: 'Review freight manifests',  x: 540, y: 540 },
      { id: 'complete', type: 'ending',         blueprintScreen: 'for-you', label: 'Done.',      sublabel: 'Great work today!',         x: 820, y: 360 },
    ],
    edges: [
      { id: 'e1', source: 'trigger',  target: 'intro'    },
      { id: 'e2', source: 'intro',    target: 'goal-a'   },
      { id: 'e3', source: 'intro',    target: 'goal-b'   },
      { id: 'e4', source: 'goal-a',   target: 'complete' },
      { id: 'e5', source: 'goal-b',   target: 'complete' },
    ],
  },
  {
    id: 'todays-plan-check-in',
    name: "Today's Plan — Daily Check-in",
    description: "Morning check-in flow routing TLs through today's freight and team metrics.",
    status: 'draft',
    nodes: [
      { id: 'open',    type: 'logic',          blueprintScreen: null,           label: 'Open app',   sublabel: 'MyWalmart launch',              x: 40,  y: 360 },
      { id: 'plan',    type: 'statement',      blueprintScreen: 'todays-plan',  label: 'TP.',        sublabel: "Today's Plan overview",         x: 270, y: 360 },
      { id: 'freight', type: 'question-short', blueprintScreen: 'todays-plan',  label: 'F.',         sublabel: 'Review freight arrivals',        x: 540, y: 180 },
      { id: 'metrics', type: 'rating',         blueprintScreen: 'todays-plan',  label: 'M.',         sublabel: 'Customer outcome metrics',       x: 540, y: 540 },
      { id: 'done',    type: 'ending',         blueprintScreen: 'todays-plan',  label: 'Done.',      sublabel: 'Shift briefing complete',        x: 820, y: 360 },
    ],
    edges: [
      { id: 'e1', source: 'open',    target: 'plan'    },
      { id: 'e2', source: 'plan',    target: 'freight' },
      { id: 'e3', source: 'plan',    target: 'metrics' },
      { id: 'e4', source: 'freight', target: 'done'    },
      { id: 'e5', source: 'metrics', target: 'done'    },
    ],
  },
];

// Legacy exports kept for edge/node initial state references
const INITIAL_NODES = WORKFLOWS[0].nodes;
const INITIAL_EDGES = WORKFLOWS[0].edges;


// Node dimensions
const NODE_W     = 190;
const NODE_H_BASE  = 52;                          // header-only (logic node)
const THUMB_W    = NODE_W - 8;                    // 182px
const THUMB_SCALE  = THUMB_W / 390;               // ≈ 0.467 — iPhone (390px) → thumb
const IPHONE_H   = 844;                           // natural iPhone screen height
const THUMB_H    = Math.round(IPHONE_H * THUMB_SCALE); // ≈ 394px — full screen visible
const NODE_H_THUMB = NODE_H_BASE + THUMB_H + 4;  // ≈ 450px total node height

// =============================================================================
// NODE COLOUR / ICON MAP
// =============================================================================

const NODE_META: Record<NodeType, { bg: string; iconPath: string; iconColor: string; badgeColor: string }> = {
  'logic': {
    bg: c.gray10,
    iconColor: c.gray100,
    badgeColor: c.gray40,
    iconPath: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z',
  },
  'statement': {
    bg: '#1a1a2e',
    iconColor: '#ffffff',
    badgeColor: '#4a4a6a',
    iconPath: 'M3 3h18v2H3V3zm0 4h12v2H3V7zm0 4h18v2H3v-2zm0 4h12v2H3v-2zm0 4h18v2H3v-2z',
  },
  'question-short': {
    bg: '#f97316',
    iconColor: '#ffffff',
    badgeColor: '#ea6500',
    iconPath: 'M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z',
  },
  'question-multi': {
    bg: '#3b82f6',
    iconColor: '#ffffff',
    badgeColor: '#2563eb',
    iconPath: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  },
  'rating': {
    bg: '#eab308',
    iconColor: '#ffffff',
    badgeColor: '#ca8a04',
    iconPath: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  },
  'ending': {
    bg: '#1a1a2e',
    iconColor: '#ffffff',
    badgeColor: '#4a4a6a',
    iconPath: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  },
};

// =============================================================================
// BEZIER EDGE PATH HELPER
// =============================================================================

function getBezierPath(
  x1: number, y1: number,
  x2: number, y2: number,
): string {
  const dx = Math.abs(x2 - x1) * 0.5;
  return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
}

// Dynamic node height
function nodeHeight(node: WorkflowNode) {
  return node.blueprintScreen ? NODE_H_THUMB : NODE_H_BASE;
}

// Output handle position (right-center of node)
function outputHandle(node: WorkflowNode) {
  return { x: node.x + NODE_W, y: node.y + nodeHeight(node) / 2 };
}

// Input handle position (left-center of node)
function inputHandle(node: WorkflowNode) {
  return { x: node.x, y: node.y + nodeHeight(node) / 2 };
}

// =============================================================================
// BLUEPRINT THUMBNAIL — renders the actual screen at small scale, memoised
// =============================================================================

const NodeThumbnail = memo(({ screen }: { screen: BlueprintScreen }) => {
  if (!screen) return null;
  return (
    <div style={{
      width: THUMB_W,
      height: THUMB_H,
      overflow: 'hidden',
      borderRadius: '0 0 8px 8px',
      position: 'relative',
      pointerEvents: 'none',
      flexShrink: 0,
    }}>
      {/* Fixed-size iPhone container scaled to thumb width */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 390,
        height: IPHONE_H,
        transform: `scale(${THUMB_SCALE})`,
        transformOrigin: 'top left',
        pointerEvents: 'none',
        overflow: 'hidden',
        willChange: 'transform',
      }}>
        {screen === 'for-you'
          ? <MWHomeScenario onNavigate={() => {}} />
          : <TodaysPlanScenario onNavigate={() => {}} />
        }
      </div>
    </div>
  );
});

// =============================================================================
// NODE COMPONENT
// =============================================================================

const WFNode = memo(({
  node, selected, onSelect, onDragStart,
}: {
  node: WorkflowNode;
  selected: boolean;
  onSelect: (id: string) => void;
  onDragStart: (e: React.MouseEvent, id: string) => void;
}) => {
  const meta = NODE_META[node.type];
  const hasThumbnail = !!node.blueprintScreen;
  const h = nodeHeight(node);

  return (
    <div
      onMouseDown={e => { onDragStart(e, node.id); onSelect(node.id); }}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        // GPU-composited translate — no layout reflow, no repaints of children
        transform: `translate(${node.x}px, ${node.y}px)`,
        willChange: 'transform',
        width: NODE_W,
        height: h,
        borderRadius: 10,
        backgroundColor: c.white,
        border: selected ? `2px solid ${c.blue100}` : `1.5px solid ${c.gray20}`,
        boxShadow: selected
          ? `0 0 0 3px ${c.blue10}, 0 4px 16px rgba(0,0,0,0.16)`
          : '0 2px 8px rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'grab',
        userSelect: 'none',
        transition: 'box-shadow 0.15s, border-color 0.15s',
        overflow: 'hidden',
      }}
    >
      {/* ── Header row ── */}
      <div style={{
        display: 'flex',
        alignItems: 'stretch',
        height: NODE_H_BASE,
        flexShrink: 0,
        borderBottom: hasThumbnail ? `1px solid ${c.gray20}` : 'none',
      }}>
        {/* Coloured left badge */}
        <div style={{
          width: 36,
          backgroundColor: meta.bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <svg width={16} height={16} viewBox="0 0 24 24" fill={meta.iconColor}>
            <path d={meta.iconPath} />
          </svg>
        </div>

        {/* Text */}
        <div style={{
          flex: 1,
          padding: '6px 10px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minWidth: 0,
        }}>
          <span style={{
            fontSize: 11, fontWeight: 700,
            color: c.gray160, fontFamily: font, lineHeight: '15px',
          }}>
            {node.label}
          </span>
          {node.sublabel && (
            <span style={{
              fontSize: 10, color: c.gray100, fontFamily: font,
              lineHeight: '14px', overflow: 'hidden',
              textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {node.sublabel}
            </span>
          )}
        </div>
      </div>

      {/* ── Blueprint thumbnail ── */}
      {hasThumbnail && <NodeThumbnail screen={node.blueprintScreen} />}

      {/* ── Right-side add handle ── */}
      <div style={{
        position: 'absolute',
        right: -8,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: c.gray160,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `2px solid ${c.white}`,
        zIndex: 2,
      }}>
        <svg width={8} height={8} viewBox="0 0 24 24" fill={c.white}>
          <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
        </svg>
      </div>
    </div>
  );
}); // end memo(WFNode)

// =============================================================================
// LOGIC PANEL (right sidebar)
// =============================================================================

const LogicPanel: React.FC<{ node: WorkflowNode | null }> = ({ node }) => {
  const [logicTab, setLogicTab] = useState<'simple' | 'advanced'>('simple');

  return (
    <div style={{
      width: 280,
      flexShrink: 0,
      borderLeft: `1px solid ${c.gray20}`,
      backgroundColor: c.white,
      display: 'flex',
      flexDirection: 'column',
      fontFamily: font,
    }}>
      {/* Tab bar */}
      <div style={{
        display: 'flex',
        borderBottom: `1px solid ${c.gray20}`,
        padding: '12px 16px 0',
        gap: 20,
      }}>
        {(['Question', 'Design', 'Logic'] as const).map(tab => (
          <span
            key={tab}
            style={{
              fontSize: 13,
              fontWeight: tab === 'Logic' ? 700 : 400,
              color: tab === 'Logic' ? c.gray160 : c.gray100,
              paddingBottom: 10,
              borderBottom: tab === 'Logic' ? `2px solid ${c.gray160}` : '2px solid transparent',
              cursor: 'pointer',
            }}
          >
            {tab}
          </span>
        ))}
        <div style={{ marginLeft: 'auto' }}>
          <svg width={16} height={16} viewBox="0 0 24 24" fill={c.gray100}>
            <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
          </svg>
        </div>
      </div>

      {/* Simple / Advanced toggle */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          display: 'flex',
          backgroundColor: c.gray10,
          borderRadius: 8,
          padding: 3,
          gap: 2,
        }}>
          {(['simple', 'advanced'] as const).map(t => (
            <button
              key={t}
              onClick={() => setLogicTab(t)}
              style={{
                flex: 1,
                padding: '6px 0',
                borderRadius: 6,
                border: 'none',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 600,
                fontFamily: font,
                backgroundColor: logicTab === t ? c.gray160 : 'transparent',
                color: logicTab === t ? c.white : c.gray100,
                transition: 'all 0.15s',
                textTransform: 'capitalize',
              }}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Panel body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 16px' }}>

        {/* Content section */}
        <PanelSection label="Content">
          <div style={{ fontSize: 13, color: c.gray100, fontStyle: 'italic' }}>
            {node ? `"${node.sublabel || node.label}"` : 'Select a node to inspect'}
          </div>
        </PanelSection>

        {/* Branching */}
        <PanelSection label="Branching and calculations">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill={c.green}>
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
            <span style={{ fontSize: 12, color: c.green, fontWeight: 600 }}>Logic set</span>
          </div>
          <div style={{
            marginTop: 10, padding: '8px 12px', borderRadius: 8,
            backgroundColor: c.gray5, border: `1px solid ${c.gray20}`,
            fontSize: 12, color: c.gray120,
          }}>
            {node?.type === 'logic' && 'Routes by associate role'}
            {node?.type === 'statement' && 'Always continues to next step'}
            {node?.type === 'question-short' && 'If known → branch S1'}
            {node?.type === 'question-multi' && 'If unknown → branch 1'}
            {node?.type === 'rating' && 'Collects rating 1–5'}
            {node?.type === 'ending' && 'Terminal node — no branches'}
            {!node && 'No node selected'}
          </div>
        </PanelSection>

        {/* Endings */}
        <div style={{ marginBottom: 4 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: c.gray160 }}>Endings</span>
        </div>

        <PanelSection label="Outcome quiz">
          <span style={{ fontSize: 12, color: c.gray100 }}>Link answers to endings</span>
          <svg width={14} height={14} viewBox="0 0 24 24" fill={c.gray100} style={{ marginLeft: 'auto' }}>
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </PanelSection>

        <PanelSection label="Score quiz">
          <span style={{ fontSize: 12, color: c.gray100 }}>Assign points to answers</span>
          <svg width={14} height={14} viewBox="0 0 24 24" fill={c.gray100} style={{ marginLeft: 'auto' }}>
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </PanelSection>
      </div>
    </div>
  );
};

const PanelSection: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{
      fontSize: 13, fontWeight: 700, color: c.gray160,
      marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6,
    }}>
      {label}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' as const }}>
      {children}
    </div>
  </div>
);

// =============================================================================
// MAIN WORKFLOW CANVAS
// =============================================================================

export const WorkflowsShowcase: React.FC = () => {
  const [activeWorkflowId, setActiveWorkflowId] = useState(WORKFLOWS[0].id);
  const [nodes, setNodes] = useState<WorkflowNode[]>(INITIAL_NODES);
  const [edges, setEdges] = useState<WorkflowEdge[]>(INITIAL_EDGES);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 40, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const switchWorkflow = (id: string) => {
    const wf = WORKFLOWS.find(w => w.id === id)!;
    setNodes(wf.nodes);
    setEdges(wf.edges);
    setSelectedId(null);
    setScale(1);
    setPan({ x: 40, y: 0 });
    setActiveWorkflowId(id);
  };

  // Refs hold mutable drag/pan state so mousemove never needs stale closures
  const dragging = useRef<{ id: string; startX: number; startY: number; nodeX: number; nodeY: number } | null>(null);
  const panning  = useRef<{ startX: number; startY: number; panX: number; panY: number } | null>(null);
  const scaleRef = useRef(scale);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Keep scaleRef in sync so the global mousemove handler uses the latest value
  useEffect(() => { scaleRef.current = scale; }, [scale]);

  // ── Node drag ────────────────────────────────────────────────────────
  const handleNodeDragStart = useCallback((e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // prevents canvas pan from also starting
    const node = nodes.find(n => n.id === id)!;
    dragging.current = { id, startX: e.clientX, startY: e.clientY, nodeX: node.x, nodeY: node.y };
  }, [nodes]);

  // ── Canvas pan — starts on any mousedown that reaches the canvas ──────
  // (nodes stop propagation, so only background clicks arrive here)
  const handleCanvasMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsPanning(true);
    panning.current = { startX: e.clientX, startY: e.clientY, panX: pan.x, panY: pan.y };
  }, [pan]);

  // ── Global mousemove + mouseup ────────────────────────────────────────
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (dragging.current) {
        const dx = (e.clientX - dragging.current.startX) / scaleRef.current;
        const dy = (e.clientY - dragging.current.startY) / scaleRef.current;
        setNodes(prev => prev.map(n =>
          n.id === dragging.current!.id
            ? { ...n, x: dragging.current!.nodeX + dx, y: dragging.current!.nodeY + dy }
            : n
        ));
      }
      if (panning.current) {
        const dx = e.clientX - panning.current.startX;
        const dy = e.clientY - panning.current.startY;
        setPan({ x: panning.current.panX + dx, y: panning.current.panY + dy });
      }
    };
    const onMouseUp = () => {
      dragging.current = null;
      panning.current = null;
      setIsPanning(false);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []); // stable — uses refs, no stale closures

  // ── Wheel-to-zoom ─────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setScale(s => Math.min(2, Math.max(0.3, s - e.deltaY * 0.0008)));
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, []);

  const zoom = (delta: number) => setScale(s => Math.min(2, Math.max(0.3, s + delta)));

  const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));
  const selectedNode = selectedId ? nodeMap[selectedId] ?? null : null;

  // SVG canvas size (large enough to hold all nodes at any position)
  const svgW = 2000;
  const svgH = 1200;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', fontFamily: font }}>

      {/* ── Page Header ── */}
      <div style={{
        padding: '24px 32px 0',
        borderBottom: `1px solid ${c.gray20}`,
        backgroundColor: c.white,
        flexShrink: 0,
      }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: c.navy, margin: '0 0 4px' }}>
          Workflows
        </h1>
        <p style={{ fontSize: 14, color: c.gray100, margin: '0 0 20px', lineHeight: '1.5' }}>
          Connect action cards, branching logic, and endings into interactive associate journeys.
        </p>

        {/* ── Control Bar ── */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' as const, paddingBottom: 16, alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
            {/* Workflow picker */}
            <WFControlGroup label="Workflow">
              <select
                value={activeWorkflowId}
                onChange={e => switchWorkflow(e.target.value)}
                style={wfSelectStyle}
              >
                {WORKFLOWS.map(wf => (
                  <option key={wf.id} value={wf.id}>{wf.name}</option>
                ))}
              </select>
            </WFControlGroup>
          </div>

          {/* Add new workflow button */}
          <button
            onClick={() => alert('Add new workflow coming soon!')}
            style={{
              fontFamily: font,
              fontSize: 13,
              fontWeight: 700,
              padding: '9px 18px',
              borderRadius: 8,
              border: 'none',
              backgroundColor: c.blue100,
              color: c.white,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              whiteSpace: 'nowrap' as const,
            }}
          >
            <span style={{ fontSize: 18, lineHeight: 1, marginTop: -1 }}>+</span>
            Add new workflow
          </button>
        </div>
      </div>

      {/* ── Main area ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* ── Canvas ── */}
        <div
          ref={canvasRef}
          onMouseDown={handleCanvasMouseDown}
          style={{
            flex: 1,
            position: 'relative',
            backgroundColor: '#f0f2f5',
            overflow: 'hidden',
            backgroundImage: 'radial-gradient(circle, #c8cdd6 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            cursor: isPanning ? 'grabbing' : 'grab',
            userSelect: 'none',
          }}
        >
          {/* Zoom controls */}
          <div style={{
            position: 'absolute', bottom: 24, left: 24, zIndex: 10,
            display: 'flex', flexDirection: 'column', gap: 4,
          }}>
            {[{ label: '+', delta: 0.1 }, { label: '−', delta: -0.1 }].map(btn => (
              <button
                key={btn.label}
                onClick={() => zoom(btn.delta)}
                style={{
                  width: 32, height: 32, borderRadius: 8,
                  border: `1px solid ${c.gray20}`,
                  backgroundColor: c.white,
                  cursor: 'pointer',
                  fontSize: 18, fontWeight: 700, color: c.gray120,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
                  fontFamily: font,
                }}
              >
                {btn.label}
              </button>
            ))}
            <button
              onClick={() => { setScale(1); setPan({ x: 40, y: 0 }); }}
              title="Fit to screen"
              style={{
                width: 32, height: 32, borderRadius: 8,
                border: `1px solid ${c.gray20}`,
                backgroundColor: c.white,
                cursor: 'pointer',
                fontSize: 11, color: c.gray120,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
              }}
            >
              <svg width={14} height={14} viewBox="0 0 24 24" fill={c.gray120}>
                <path d="M15 3l2.3 2.3-2.89 2.87 1.42 1.42L18.7 6.7 21 9V3h-6zM3 9l2.3-2.3 2.87 2.89 1.42-1.42L6.7 5.3 9 3H3v6zm6 12l-2.3-2.3 2.89-2.87-1.42-1.42L5.3 17.3 3 15v6h6zm12-6l-2.3 2.3-2.87-2.89-1.42 1.42 2.89 2.87L15 21h6v-6z"/>
              </svg>
            </button>
          </div>

          {/* Scale indicator */}
          <div style={{
            position: 'absolute', bottom: 24, left: 68, zIndex: 10,
            backgroundColor: c.white, borderRadius: 8, padding: '6px 10px',
            fontSize: 11, fontWeight: 600, color: c.gray100,
            border: `1px solid ${c.gray20}`,
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
          }}>
            {Math.round(scale * 100)}%
          </div>

          {/* Transformed canvas content */}
          <div style={{
            position: 'absolute',
            transformOrigin: '0 0',
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
            width: svgW,
            height: svgH,
          }}>
            {/* SVG layer for edges */}
            <svg
              width={svgW}
              height={svgH}
              style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', overflow: 'visible' }}
            >
              <defs>
                <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill={c.gray40} />
                </marker>
              </defs>
              {edges.map(edge => {
                const src = nodeMap[edge.source];
                const tgt = nodeMap[edge.target];
                if (!src || !tgt) return null;
                const { x: x1, y: y1 } = outputHandle(src);
                const { x: x2, y: y2 } = inputHandle(tgt);
                const isSelected = selectedId === edge.source || selectedId === edge.target;
                return (
                  <path
                    key={edge.id}
                    d={getBezierPath(x1, y1, x2, y2)}
                    fill="none"
                    stroke={isSelected ? c.blue100 : c.gray40}
                    strokeWidth={isSelected ? 2 : 1.5}
                    strokeDasharray={isSelected ? undefined : undefined}
                    markerEnd="url(#arrowhead)"
                    style={{ transition: 'stroke 0.15s' }}
                  />
                );
              })}
            </svg>

            {/* Node layer */}
            {nodes.map(node => (
              <WFNode
                key={node.id}
                node={node}
                selected={selectedId === node.id}
                onSelect={setSelectedId}
                onDragStart={handleNodeDragStart}
              />
            ))}
          </div>
        </div>

        {/* ── Logic Panel ── */}
        <LogicPanel node={selectedNode} />
      </div>
    </div>
  );
};

// =============================================================================
// SHARED STYLES — mirrors SandboxPage selectStyle / ControlGroup
// =============================================================================

const wfSelectStyle: React.CSSProperties = {
  fontFamily: font,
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
  minWidth: 280,
};

const WFControlGroup: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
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
