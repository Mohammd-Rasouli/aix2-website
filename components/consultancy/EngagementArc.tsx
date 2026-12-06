import { consultancyArc as a } from '@/content/pages/consultancy';
import { SectionGuide } from '@/components/ds/SectionHead';
import styles from './EngagementArc.module.css';

/** Node centres on the rising line; the last one is the result. */
const NODES = [
  { x: 48, y: 330 },
  { x: 208, y: 266 },
  { x: 368, y: 198 },
  { x: 528, y: 128 },
];
const END = { x: 622, y: 74 };
const BAND_Y = 384;
/** Labels sit below and to the right of each node, clear of the line (it rises to the right). */
const LABELS: string[][] = [['Strategy design'], ['Evidence', 'from your data'], ['Transformation', 'design'], ['Implementation']];

/** Below-right of a node, clear of the rising line; the last phase sits above-left, by the result. */
function labelAt(n: { x: number; y: number }, i: number) {
  return i === NODES.length - 1 ? { x: n.x - 22, y: n.y - 24, textAnchor: 'end' as const } : { x: n.x + 22, y: n.y + 34 };
}

/**
 * The drawing beside the Consultancy hero: the engagement as a rising line through four phases, each
 * tied by a dotted line to the Atlas band beneath (the evidence it stands on), ending in a gold result.
 * Phones get the phases as a list under the drawing instead of the small labels in it.
 */
export function EngagementArc() {
  const points = [...NODES, END].map((p) => `${p.x},${p.y}`).join(' ');
  return (
    <figure className={styles.wrap}>
      <SectionGuide>{a.guide}</SectionGuide>
      <div className={styles.stage}>
        <svg className={styles.svg} viewBox="0 0 660 460" role="img" aria-label={a.alt}>
          <defs>
            <linearGradient id="arc-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#efdba6" />
              <stop offset="0.45" stopColor="#c9a35b" />
              <stop offset="1" stopColor="#a8823f" />
            </linearGradient>
            <linearGradient id="arc-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--plan)" stopOpacity="0.16" />
              <stop offset="1" stopColor="var(--plan)" stopOpacity="0" />
            </linearGradient>
            <clipPath id="arc-band">
              <rect x="24" y={BAND_Y} width="612" height="52" rx="26" />
            </clipPath>
          </defs>

          <text className={styles.who} x="24" y="34">
            {a.who}
          </text>
          <line className={styles.whoRule} x1="24" y1="46" x2="64" y2="46" />

          {/* The evidence links: every phase stands on the band. */}
          {NODES.map((n, i) => (
            <g key={`link-${i}`} className={styles.link} style={{ animationDelay: `${600 + i * 180}ms` }}>
              <line x1={n.x} y1={n.y + 13} x2={n.x} y2={BAND_Y} />
              <circle cx={n.x} cy={BAND_Y} r="3.5" />
            </g>
          ))}

          {/* The Atlas band, with records moving through it. */}
          <rect className={styles.band} x="24" y={BAND_Y} width="612" height="52" rx="26" />
          <g clipPath="url(#arc-band)">
            <g className={styles.flow}>
              {Array.from({ length: 22 }, (_, i) => (
                <circle key={i} cx={24 + i * 52} cy={BAND_Y + 26 + ((i % 3) - 1) * 9} r={i % 3 === 0 ? 2.6 : 1.8} />
              ))}
            </g>
          </g>
          <text className={styles.bandLabel} x="48" y={BAND_Y + 31}>
            {a.band}
          </text>

          {/* The engagement line, with a wash beneath it down to the band. */}
          <polygon className={styles.wash} points={`${points} ${END.x},${BAND_Y - 8} ${NODES[0]!.x},${BAND_Y - 8}`} fill="url(#arc-wash)" />
          <polyline className={styles.line} points={points} pathLength={1} />

          {NODES.map((n, i) => (
            <g key={`node-${i}`} className={styles.node} style={{ animationDelay: `${300 + i * 260}ms` }}>
              <circle cx={n.x} cy={n.y} r="14" />
              <text x={n.x} y={n.y + 5} textAnchor="middle">
                {i + 1}
              </text>
              <text className={styles.label} {...labelAt(n, i)}>
                {(LABELS[i] ?? []).map((l, j) => (
                  <tspan key={l} x={labelAt(n, i).x} dy={j === 0 ? 0 : 21}>
                    {l}
                  </tspan>
                ))}
              </text>
            </g>
          ))}

          <g className={styles.end}>
            <circle cx={END.x} cy={END.y} r="17" fill="url(#arc-gold)" />
            <path d={`M${END.x - 7} ${END.y + 0.5} l5 5 l9 -10`} />
            <text className={styles.endLabel} x={END.x - 28} y={END.y - 28} textAnchor="end">
              {a.end}
            </text>
          </g>
        </svg>
      </div>
      <ol className={styles.legend}>
        {a.phases.map((p) => (
          <li key={p}>{p}</li>
        ))}
        <li className={styles.legendEnd}>{a.end}</li>
      </ol>
    </figure>
  );
}
