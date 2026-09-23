import type { InfographicKey } from "@/data/services";

/* ============================================================
   Service infographics — clean SVG diagrams, no human imagery.
   Each diagram is line-art + accent fills driven by `color`.
   ============================================================ */

const FADE = "rgba(255,255,255,0.10)";
const FAINT = "rgba(255,255,255,0.35)";
const TEXT = "rgba(255,255,255,0.78)";

function alpha(hex: string, a: number) {
  const c = hex.replace("#", "");
  const n = c.length === 3 ? c.split("").map((x) => x + x).join("") : c;
  const v = parseInt(n, 16);
  return `rgba(${(v >> 16) & 255}, ${(v >> 8) & 255}, ${v & 255}, ${a})`;
}

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fill={TEXT} fontSize="11" fontFamily="var(--font-heading)" textAnchor={anchor} fontWeight={500}>
      {children}
    </text>
  );
}

function MonitoringCycle({ color }: { color: string }) {
  const cx = 200, cy = 110, r = 70;
  const steps = ["Sample", "Analyse", "Interpret", "Report"];
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={FADE} strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={2} strokeDasharray="320 120" strokeLinecap="round" transform={`rotate(-90 ${cx} ${cy})`} opacity={0.7} />
      {steps.map((s, i) => {
        const a = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        return (
          <g key={s}>
            <circle cx={x} cy={y} r={7} fill={color} />
            <Label x={x} y={y + (Math.sin(a) > 0.2 ? 24 : -14)}>{s}</Label>
          </g>
        );
      })}
      <Label x={cx} y={cy - 2}>Compliance</Label>
      <Label x={cx} y={cy + 14}>Cycle</Label>
    </>
  );
}

function BoreCrossSection({ color }: { color: string }) {
  return (
    <>
      <rect x={40} y={70} width={320} height={120} fill={alpha(color, 0.06)} stroke={FADE} />
      <line x1={40} y1={70} x2={360} y2={70} stroke={FAINT} />
      <Label x={48} y={62} anchor="start">Ground surface</Label>
      {/* strata */}
      <line x1={40} y1={110} x2={360} y2={110} stroke={FADE} strokeDasharray="4 4" />
      <line x1={40} y1={150} x2={360} y2={150} stroke={FADE} strokeDasharray="4 4" />
      {/* water table */}
      <line x1={40} y1={150} x2={360} y2={150} stroke={color} strokeWidth={2} opacity={0.6} />
      <Label x={352} y={144} anchor="end">Water table</Label>
      {/* bore */}
      <rect x={195} y={70} width={10} height={110} fill="none" stroke={color} strokeWidth={2} />
      <rect x={195} y={150} width={10} height={30} fill={alpha(color, 0.4)} />
      <circle cx={200} cy={62} r={6} fill={color} />
      <Label x={200} y={205}>Monitoring bore</Label>
    </>
  );
}

function FlowMeasurement({ color }: { color: string }) {
  return (
    <>
      <path d="M30 150 Q120 110 200 140 T370 130" fill="none" stroke={color} strokeWidth={3} opacity={0.7} />
      <path d="M30 168 Q120 128 200 158 T370 148" fill="none" stroke={alpha(color, 0.4)} strokeWidth={2} />
      {[80, 160, 240, 320].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={70} x2={x} y2={135} stroke={FADE} />
          <polygon points={`${x - 5},90 ${x + 5},90 ${x},102`} fill={color} />
          <Label x={x} y={84}>{`v${i + 1}`}</Label>
        </g>
      ))}
      <Label x={200} y={200}>Discharge = velocity × area</Label>
    </>
  );
}

function DepthProfile({ color }: { color: string }) {
  return (
    <>
      <line x1={40} y1={60} x2={40} y2={185} stroke={FAINT} />
      <line x1={40} y1={60} x2={360} y2={60} stroke={color} strokeWidth={2} opacity={0.6} />
      <Label x={48} y={54} anchor="start">Water surface</Label>
      <path d="M40 60 L40 110 Q120 175 200 150 T360 165 L360 60 Z" fill={alpha(color, 0.18)} stroke="none" />
      <path d="M40 110 Q120 175 200 150 T360 165" fill="none" stroke={color} strokeWidth={2.5} />
      <Label x={200} y={120}>Sediment / bed level</Label>
      <Label x={350} y={185} anchor="end">Depth & volume model</Label>
    </>
  );
}

function EmissionDispersion({ color }: { color: string }) {
  return (
    <>
      <rect x={60} y={120} width={50} height={60} fill={alpha(color, 0.12)} stroke={FADE} />
      <rect x={95} y={70} width={12} height={55} fill={FAINT} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M107 ${78 + i * 4} Q200 ${50 + i * 18} 350 ${70 + i * 26}`} fill="none" stroke={color} strokeWidth={2} opacity={0.55 - i * 0.12} />
      ))}
      {[150, 220, 290].map((x, i) => (
        <circle key={x} cx={x} cy={62 + i * 12} r={3} fill={color} opacity={0.6} />
      ))}
      <Label x={85} y={196}>Source</Label>
      <Label x={320} y={196}>Receptors</Label>
    </>
  );
}

function HierarchyOfControls({ color }: { color: string }) {
  const tiers = ["Elimination", "Substitution", "Engineering", "Administrative", "PPE"];
  return (
    <>
      {tiers.map((t, i) => {
        const w = 90 + i * 50;
        const x = 200 - w / 2;
        const y = 70 + i * 24;
        return (
          <g key={t}>
            <rect x={x} y={y} width={w} height={20} rx={3} fill={alpha(color, 0.5 - i * 0.08)} stroke={FADE} />
            <text x={200} y={y + 14} fill="#0a0c0f" fontSize="10" fontWeight={600} textAnchor="middle" fontFamily="var(--font-heading)">{t}</text>
          </g>
        );
      })}
      <Label x={200} y={200}>Most → least effective</Label>
    </>
  );
}

function DroneCoverage({ color }: { color: string }) {
  return (
    <>
      <rect x={50} y={90} width={300} height={90} fill={alpha(color, 0.06)} stroke={FADE} />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={50} y1={90 + i * 18} x2={350} y2={90 + i * 18} stroke={FADE} strokeDasharray="3 5" />
      ))}
      <path d="M60 70 L120 70 M150 70 L210 70 M240 70 L300 70" stroke={color} strokeWidth={2} strokeDasharray="2 6" opacity={0.6} />
      <g>
        <line x1={195} y1={48} x2={205} y2={48} stroke={color} strokeWidth={2} />
        <circle cx={195} cy={48} r={4} fill={color} />
        <circle cx={205} cy={48} r={4} fill={color} />
        {[60, 120, 280, 340].map((x) => (
          <line key={x} x1={200} y1={52} x2={x} y2={90} stroke={alpha(color, 0.3)} />
        ))}
      </g>
      <Label x={200} y={200}>Orthomosaic & terrain model</Label>
    </>
  );
}

function CoolingLoop({ color }: { color: string }) {
  return (
    <>
      <rect x={60} y={70} width={80} height={70} rx={4} fill={alpha(color, 0.12)} stroke={color} strokeWidth={1.5} />
      <path d="M70 70 L100 50 L130 70" fill="none" stroke={color} strokeWidth={1.5} />
      <Label x={100} y={155}>Cooling tower</Label>
      <rect x={260} y={80} width={70} height={50} rx={4} fill={FADE} stroke={FADE} />
      <Label x={295} y={150}>Plant / load</Label>
      <path d="M140 90 H260" stroke={color} strokeWidth={2} markerEnd="url(#cl-arrow)" />
      <path d="M260 120 H140" stroke={alpha(color, 0.5)} strokeWidth={2} markerEnd="url(#cl-arrow)" />
      <defs>
        <marker id="cl-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={color} />
        </marker>
      </defs>
      <Label x={200} y={185}>Legionella risk monitored across the loop</Label>
    </>
  );
}

function SourcePathwayReceptor({ color }: { color: string }) {
  return (
    <>
      <circle cx={80} cy={120} r={30} fill={alpha(color, 0.2)} stroke={color} strokeWidth={1.5} />
      <Label x={80} y={124}>Source</Label>
      <path d="M112 120 H180" stroke={color} strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#spr-a)" />
      <rect x={180} y={100} width={70} height={40} rx={4} fill={FADE} stroke={FADE} />
      <Label x={215} y={124}>Pathway</Label>
      <path d="M252 120 H316" stroke={color} strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#spr-a)" />
      <circle cx={345} cy={120} r={28} fill="none" stroke={color} strokeWidth={1.5} />
      <Label x={345} y={124}>Receptor</Label>
      <defs>
        <marker id="spr-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={color} />
        </marker>
      </defs>
      <Label x={200} y={185}>Linkage assessed to manage risk</Label>
    </>
  );
}

function WastePathways({ color }: { color: string }) {
  return (
    <>
      <rect x={150} y={60} width={100} height={34} rx={4} fill={alpha(color, 0.18)} stroke={color} strokeWidth={1.5} />
      <Label x={200} y={81}>Material</Label>
      {[
        { x: 70, l: "Reuse" },
        { x: 200, l: "Recovery" },
        { x: 330, l: "Disposal" },
      ].map((b) => (
        <g key={b.l}>
          <path d={`M200 94 Q200 120 ${b.x} 140`} fill="none" stroke={alpha(color, 0.5)} strokeWidth={2} markerEnd="url(#wp-a)" />
          <rect x={b.x - 45} y={142} width={90} height={30} rx={4} fill={FADE} stroke={FADE} />
          <Label x={b.x} y={161}>{b.l}</Label>
        </g>
      ))}
      <defs>
        <marker id="wp-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={color} />
        </marker>
      </defs>
      <Label x={200} y={196}>Classification determines the pathway</Label>
    </>
  );
}

const MAP: Record<InfographicKey, (p: { color: string }) => React.ReactNode> = {
  "monitoring-cycle": MonitoringCycle,
  "bore-cross-section": BoreCrossSection,
  "flow-measurement": FlowMeasurement,
  "depth-profile": DepthProfile,
  "emission-dispersion": EmissionDispersion,
  "hierarchy-of-controls": HierarchyOfControls,
  "drone-coverage": DroneCoverage,
  "cooling-loop": CoolingLoop,
  "source-pathway-receptor": SourcePathwayReceptor,
  "waste-pathways": WastePathways,
};

export default function ServiceInfographic({
  type,
  color,
}: {
  type: InfographicKey;
  color: string;
}) {
  const Draw = MAP[type];
  return (
    <svg viewBox="0 0 400 220" width="100%" role="img" aria-label={`${type} diagram`} style={{ maxWidth: 520, display: "block" }}>
      {Draw({ color })}
    </svg>
  );
}
