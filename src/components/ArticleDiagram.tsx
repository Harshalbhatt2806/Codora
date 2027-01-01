"use client";

import type { DiagramKind } from "@/types/extras";

/**
 * Clean, responsive inline SVG diagrams matched automatically to light & dark theme vars.
 * Zero external image requests and gentle motion that respects `prefers-reduced-motion`.
 */
export function ArticleDiagram({ kind, caption }: { kind: DiagramKind; caption: string }) {
  return (
    <figure className="surface-card overflow-hidden p-5 sm:p-6">
      <div className="flex items-center justify-center overflow-x-auto py-2">
        {kind === "array-linked-list" && (
          <svg viewBox="0 0 640 190" className="w-full max-w-2xl" role="img" aria-label="Array versus Linked List diagram">
            <text x="20" y="28" fill="var(--color-muted)" fontSize="12" fontWeight="700">ARRAY (Contiguous Memory)</text>
            {[10, 20, 30, 40].map((v, i) => (
              <g key={v} transform={`translate(${20 + i * 90}, 40)`}>
                <rect width="84" height="44" rx="8" fill="var(--color-surface-elevated)" stroke="var(--color-primary)" strokeWidth="2" />
                <text x="42" y="27" textAnchor="middle" fill="var(--color-text)" fontSize="14" fontWeight="700">{v}</text>
                <text x="42" y="60" textAnchor="middle" fill="var(--color-muted)" fontSize="10">idx {i}</text>
              </g>
            ))}
            <text x="20" y="124" fill="var(--color-muted)" fontSize="12" fontWeight="700">LINKED LIST (Nodes + Pointers)</text>
            {[10, 20, 30].map((v, i) => (
              <g key={v} transform={`translate(${20 + i * 165}, 136)`}>
                <rect width="106" height="40" rx="8" fill="var(--color-surface-elevated)" stroke="var(--color-secondary)" strokeWidth="2" />
                <line x1="66" y1="0" x2="66" y2="40" stroke="var(--color-secondary)" strokeWidth="1.5" />
                <text x="33" y="25" textAnchor="middle" fill="var(--color-text)" fontSize="14" fontWeight="700">{v}</text>
                <text x="86" y="24" textAnchor="middle" fill="var(--color-muted)" fontSize="10">next</text>
                <line x1="106" y1="20" x2="155" y2="20" stroke="var(--color-primary)" strokeWidth="2" markerEnd="url(#arr)" />
              </g>
            ))}
            <text x="520" y="161" fill="var(--color-muted)" fontSize="13" fontWeight="700">NULL</text>
            <defs>
              <marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="var(--color-primary)" />
              </marker>
            </defs>
          </svg>
        )}

        {kind === "bst-traversal" && (
          <svg viewBox="0 0 520 220" className="w-full max-w-lg" role="img" aria-label="Binary Search Tree diagram">
            <g stroke="var(--color-border)" strokeWidth="2.5">
              <line x1="260" y1="40" x2="150" y2="105" />
              <line x1="260" y1="40" x2="370" y2="105" />
              <line x1="150" y1="105" x2="90" y2="175" />
              <line x1="150" y1="105" x2="210" y2="175" />
              <line x1="370" y1="105" x2="310" y2="175" />
              <line x1="370" y1="105" x2="430" y2="175" />
            </g>
            {[
              [260, 40, 40, "var(--color-primary)"],
              [150, 105, 20, "var(--color-secondary)"],
              [370, 105, 60, "var(--color-secondary)"],
              [90, 175, 10, "var(--color-surface-elevated)"],
              [210, 175, 30, "var(--color-surface-elevated)"],
              [310, 175, 50, "var(--color-surface-elevated)"],
              [430, 175, 70, "var(--color-surface-elevated)"],
            ].map(([cx, cy, label, fill]) => (
              <g key={String(label)}>
                <circle cx={Number(cx)} cy={Number(cy)} r="24" fill={String(fill)} stroke="var(--color-border)" strokeWidth="2" />
                <text
                  x={Number(cx)}
                  y={Number(cy) + 5}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill={fill === "var(--color-surface-elevated)" ? "var(--color-text)" : "var(--color-primary-fg)"}
                >
                  {label}
                </text>
              </g>
            ))}
          </svg>
        )}

        {kind === "binary-search" && (
          <svg viewBox="0 0 600 130" className="w-full max-w-xl" role="img" aria-label="Binary search halving range">
            {[2, 5, 9, 14, 21, 34, 55, 89].map((v, i) => {
              const isMid = i === 3;
              const isTarget = i === 4;
              const dimmed = i < 3;
              return (
                <g key={v} transform={`translate(${24 + i * 70}, 36)`} opacity={dimmed ? 0.35 : 1}>
                  <rect
                    width="60"
                    height="46"
                    rx="10"
                    fill={isTarget ? "var(--color-primary)" : isMid ? "var(--color-secondary)" : "var(--color-surface-elevated)"}
                    stroke="var(--color-border)"
                    strokeWidth="1.5"
                  />
                  <text
                    x="30"
                    y="28"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="700"
                    fill={isTarget || isMid ? "var(--color-primary-fg)" : "var(--color-text)"}
                  >
                    {v}
                  </text>
                  {isMid && <text x="30" y="-8" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-secondary)">mid</text>}
                  {isTarget && <text x="30" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-primary)">target</text>}
                </g>
              );
            })}
            <text x="300" y="122" textAnchor="middle" fontSize="11" fill="var(--color-muted)">
              21 &gt; 14 → Discard left half immediately (O(log n))
            </text>
          </svg>
        )}

        {kind === "sorting-bars" && (
          <svg viewBox="0 0 540 160" className="w-full max-w-xl" role="img" aria-label="Merge sort bar comparison">
            {[
              { x: 30, title: "Unsorted", vals: [70, 25, 90, 45, 55], col: "var(--color-secondary)" },
              { x: 290, title: "Merged Sorted", vals: [25, 45, 55, 70, 90], col: "var(--color-primary)" },
            ].map((grp) => (
              <g key={grp.title}>
                <text x={grp.x + 100} y="20" textAnchor="middle" fill="var(--color-muted)" fontSize="12" fontWeight="700">{grp.title}</text>
                {grp.vals.map((h, i) => (
                  <rect key={i} x={grp.x + i * 40} y={135 - h} width="30" height={h} rx="6" fill={grp.col} opacity={0.4 + i * 0.14} />
                ))}
              </g>
            ))}
            <text x="260" y="92" textAnchor="middle" fill="var(--color-text)" fontSize="22" fontWeight="700">→</text>
          </svg>
        )}

        {kind === "oop-pillars" && (
          <svg viewBox="0 0 600 170" className="w-full max-w-2xl" role="img" aria-label="Four pillars of OOP">
            {[
              ["Encapsulation", "Hide internal state", "var(--color-primary)"],
              ["Abstraction", "Simple contracts", "var(--color-secondary)"],
              ["Inheritance", "Reuse base types", "var(--color-accent)"],
              ["Polymorphism", "Swap behavior", "var(--color-primary)"],
            ].map(([title, sub, col], i) => (
              <g key={title} transform={`translate(${18 + i * 144}, 42)`}>
                <rect width="132" height="96" rx="14" fill="var(--color-surface-elevated)" stroke={col} strokeWidth="2" />
                <text x="66" y="42" textAnchor="middle" fill="var(--color-text)" fontSize="12.5" fontWeight="700">{title}</text>
                <text x="66" y="64" textAnchor="middle" fill="var(--color-muted)" fontSize="10.5">{sub}</text>
              </g>
            ))}
          </svg>
        )}

        {kind === "design-patterns" && (
          <svg viewBox="0 0 560 150" className="w-full max-w-xl" role="img" aria-label="Strategy pattern diagram">
            <rect x="20" y="50" width="130" height="52" rx="12" fill="var(--color-primary)" />
            <text x="85" y="81" textAnchor="middle" fill="var(--color-primary-fg)" fontSize="13" fontWeight="700">Checkout</text>
            <line x1="150" y1="76" x2="220" y2="76" stroke="var(--color-muted)" strokeWidth="2" />
            <rect x="220" y="46" width="130" height="60" rx="12" fill="var(--color-surface-elevated)" stroke="var(--color-secondary)" strokeWidth="2" strokeDasharray="5 3" />
            <text x="285" y="72" textAnchor="middle" fill="var(--color-secondary)" fontSize="10" fontWeight="700">«interface»</text>
            <text x="285" y="90" textAnchor="middle" fill="var(--color-text)" fontSize="13" fontWeight="700">Discount</text>
            <line x1="350" y1="62" x2="415" y2="38" stroke="var(--color-muted)" strokeWidth="2" />
            <line x1="350" y1="90" x2="415" y2="112" stroke="var(--color-muted)" strokeWidth="2" />
            <rect x="415" y="16" width="125" height="44" rx="10" fill="var(--color-surface-elevated)" stroke="var(--color-border)" strokeWidth="2" />
            <text x="477" y="43" textAnchor="middle" fill="var(--color-text)" fontSize="12" fontWeight="700">Flat $10</text>
            <rect x="415" y="90" width="125" height="44" rx="10" fill="var(--color-surface-elevated)" stroke="var(--color-border)" strokeWidth="2" />
            <text x="477" y="117" textAnchor="middle" fill="var(--color-text)" fontSize="12" fontWeight="700">20% Off</text>
          </svg>
        )}

        {kind === "acid-flow" && (
          <svg viewBox="0 0 600 140" className="w-full max-w-xl" role="img" aria-label="ACID transaction commit or rollback">
            <rect x="16" y="46" width="110" height="46" rx="10" fill="var(--color-surface-elevated)" stroke="var(--color-primary)" strokeWidth="2" />
            <text x="71" y="74" textAnchor="middle" fill="var(--color-text)" fontSize="12" fontWeight="700">BEGIN</text>
            <line x1="126" y1="69" x2="180" y2="69" stroke="var(--color-muted)" strokeWidth="2" />
            <rect x="180" y="38" width="160" height="62" rx="12" fill="var(--color-surface-elevated)" stroke="var(--color-secondary)" strokeWidth="2" />
            <text x="260" y="64" textAnchor="middle" fill="var(--color-text)" fontSize="12" fontWeight="700">Debit + Credit</text>
            <text x="260" y="84" textAnchor="middle" fill="var(--color-muted)" fontSize="10.5">All checks valid?</text>
            <line x1="340" y1="54" x2="430" y2="34" stroke="#10b981" strokeWidth="2" />
            <line x1="340" y1="84" x2="430" y2="104" stroke="#ef4444" strokeWidth="2" />
            <rect x="430" y="14" width="150" height="38" rx="10" fill="#10b981" />
            <text x="505" y="38" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">COMMIT (Durable)</text>
            <rect x="430" y="86" width="150" height="38" rx="10" fill="#ef4444" />
            <text x="505" y="110" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">ROLLBACK (Undo)</text>
          </svg>
        )}

        {kind === "db-indexing" && (
          <svg viewBox="0 0 560 175" className="w-full max-w-xl" role="img" aria-label="B-Tree index routing diagram">
            <rect x="195" y="16" width="170" height="40" rx="10" fill="var(--color-primary)" />
            <text x="280" y="41" textAnchor="middle" fill="var(--color-primary-fg)" fontSize="12" fontWeight="700">Root: [ 30 | 70 ]</text>
            <line x1="230" y1="56" x2="95" y2="105" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="280" y1="56" x2="280" y2="105" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="330" y1="56" x2="465" y2="105" stroke="var(--color-border)" strokeWidth="2" />
            {[
              [20, "10 · 20 · 29"],
              [205, "30 · 45 · 69"],
              [390, "70 · 85 · 99"],
            ].map(([x, txt]) => (
              <g key={String(txt)}>
                <rect x={Number(x)} y="105" width="150" height="44" rx="10" fill="var(--color-surface-elevated)" stroke="var(--color-secondary)" strokeWidth="2" />
                <text x={Number(x) + 75} y="132" textAnchor="middle" fill="var(--color-text)" fontSize="12" fontWeight="700">{txt}</text>
              </g>
            ))}
          </svg>
        )}

        {kind === "process-states" && (
          <svg viewBox="0 0 600 130" className="w-full max-w-2xl" role="img" aria-label="OS process lifecycle states">
            {[
              [14, "New"],
              [136, "Ready"],
              [258, "Running"],
              [380, "Waiting"],
              [502, "Done"],
            ].map(([x, label], i) => (
              <g key={String(label)}>
                <rect
                  x={Number(x)}
                  y="36"
                  width="92"
                  height="46"
                  rx="23"
                  fill={label === "Running" ? "var(--color-primary)" : "var(--color-surface-elevated)"}
                  stroke={label === "Running" ? "var(--color-primary)" : "var(--color-border)"}
                  strokeWidth="2"
                />
                <text
                  x={Number(x) + 46}
                  y="64"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={label === "Running" ? "var(--color-primary-fg)" : "var(--color-text)"}
                >
                  {label}
                </text>
                {i < 4 && (
                  <text x={Number(x) + 107} y="64" textAnchor="middle" fill="var(--color-muted)" fontSize="16">→</text>
                )}
              </g>
            ))}
            <path d="M426,84 Q304,126 182,84" fill="none" stroke="var(--color-secondary)" strokeWidth="2" strokeDasharray="4 3" />
            <text x="304" y="122" textAnchor="middle" fontSize="10.5" fill="var(--color-secondary)">I/O complete → back to Ready</text>
          </svg>
        )}

        {kind === "cpu-scheduling" && (
          <svg viewBox="0 0 560 120" className="w-full max-w-xl" role="img" aria-label="Round Robin Gantt chart">
            {[
              { w: 90, label: "P1", col: "var(--color-primary)" },
              { w: 90, label: "P2", col: "var(--color-secondary)" },
              { w: 90, label: "P3", col: "var(--color-accent)" },
              { w: 90, label: "P1", col: "var(--color-primary)" },
              { w: 50, label: "P2", col: "var(--color-secondary)" },
              { w: 50, label: "P1", col: "var(--color-primary)" },
            ].reduce<{ x: number; nodes: React.ReactNode[] }>(
              (acc, seg, i) => {
                acc.nodes.push(
                  <g key={i}>
                    <rect x={acc.x} y="32" width={seg.w - 4} height="44" rx="8" fill={seg.col} />
                    <text x={acc.x + (seg.w - 4) / 2} y="59" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">{seg.label}</text>
                  </g>
                );
                acc.x += seg.w;
                return acc;
              },
              { x: 40, nodes: [] }
            ).nodes}
            <text x="280" y="102" textAnchor="middle" fontSize="11" fill="var(--color-muted)">Time Quantum = 2 units · Fair rotation prevents starvation</text>
          </svg>
        )}

        {kind === "tcp-handshake" && (
          <svg viewBox="0 0 520 190" className="w-full max-w-lg" role="img" aria-label="TCP 3-way handshake">
            <rect x="40" y="10" width="110" height="36" rx="8" fill="var(--color-primary)" />
            <text x="95" y="33" textAnchor="middle" fill="var(--color-primary-fg)" fontSize="12" fontWeight="700">Client</text>
            <rect x="370" y="10" width="110" height="36" rx="8" fill="var(--color-secondary)" />
            <text x="425" y="33" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Server</text>
            <line x1="95" y1="46" x2="95" y2="178" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="425" y1="46" x2="425" y2="178" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="95" y1="68" x2="420" y2="92" stroke="var(--color-primary)" strokeWidth="2.5" />
            <text x="260" y="72" textAnchor="middle" fill="var(--color-text)" fontSize="11.5" fontWeight="700">1. SYN (seq=100) →</text>
            <line x1="425" y1="108" x2="100" y2="132" stroke="var(--color-secondary)" strokeWidth="2.5" />
            <text x="260" y="112" textAnchor="middle" fill="var(--color-text)" fontSize="11.5" fontWeight="700">← 2. SYN-ACK (seq=300, ack=101)</text>
            <line x1="95" y1="148" x2="420" y2="168" stroke="#10b981" strokeWidth="2.5" />
            <text x="260" y="150" textAnchor="middle" fill="#10b981" fontSize="11.5" fontWeight="700">3. ACK (ack=301) → CONNECTED</text>
          </svg>
        )}

        {kind === "http-lifecycle" && (
          <svg viewBox="0 0 600 120" className="w-full max-w-2xl" role="img" aria-label="HTTP request lifecycle">
            {["Browser", "DNS", "TCP/TLS", "Server", "Cache/UI"].map((step, i) => (
              <g key={step}>
                <rect x={16 + i * 116} y="34" width="94" height="48" rx="12" fill="var(--color-surface-elevated)" stroke={i % 2 === 0 ? "var(--color-primary)" : "var(--color-secondary)"} strokeWidth="2" />
                <text x={63 + i * 116} y="63" textAnchor="middle" fill="var(--color-text)" fontSize="12" fontWeight="700">{step}</text>
                {i < 4 && <text x={118 + i * 116} y="64" textAnchor="middle" fill="var(--color-muted)" fontSize="16">→</text>}
              </g>
            ))}
          </svg>
        )}

        {kind === "load-balancer" && (
          <svg viewBox="0 0 560 180" className="w-full max-w-xl" role="img" aria-label="Load balancer architecture">
            <rect x="18" y="68" width="96" height="44" rx="10" fill="var(--color-surface-elevated)" stroke="var(--color-border)" strokeWidth="2" />
            <text x="66" y="95" textAnchor="middle" fill="var(--color-text)" fontSize="12" fontWeight="700">Clients</text>
            <line x1="114" y1="90" x2="188" y2="90" stroke="var(--color-primary)" strokeWidth="2.5" />
            <rect x="188" y="58" width="144" height="64" rx="14" fill="var(--color-primary)" />
            <text x="260" y="95" textAnchor="middle" fill="var(--color-primary-fg)" fontSize="12.5" fontWeight="700">Load Balancer</text>
            <line x1="332" y1="74" x2="420" y2="34" stroke="var(--color-secondary)" strokeWidth="2" />
            <line x1="332" y1="90" x2="420" y2="90" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="332" y1="106" x2="420" y2="146" stroke="var(--color-secondary)" strokeWidth="2" />
            {[
              [14, "Node 1 · OK", "var(--color-secondary)"],
              [70, "Node 2 · DOWN", "#ef4444"],
              [126, "Node 3 · OK", "var(--color-secondary)"],
            ].map(([y, txt, col]) => (
              <g key={String(txt)}>
                <rect x="420" y={Number(y)} width="124" height="40" rx="10" fill="var(--color-surface-elevated)" stroke={String(col)} strokeWidth="2" />
                <text x="482" y={Number(y) + 25} textAnchor="middle" fill="var(--color-text)" fontSize="11.5" fontWeight="700">{txt}</text>
              </g>
            ))}
          </svg>
        )}

        {kind === "cache-aside" && (
          <svg viewBox="0 0 560 155" className="w-full max-w-xl" role="img" aria-label="Cache-aside flow">
            <rect x="20" y="54" width="110" height="48" rx="12" fill="var(--color-surface-elevated)" stroke="var(--color-border)" strokeWidth="2" />
            <text x="75" y="83" textAnchor="middle" fill="var(--color-text)" fontSize="12" fontWeight="700">App API</text>
            <rect x="220" y="18" width="130" height="46" rx="12" fill="var(--color-primary)" />
            <text x="285" y="46" textAnchor="middle" fill="var(--color-primary-fg)" fontSize="12" fontWeight="700">Fast Cache</text>
            <rect x="220" y="94" width="130" height="46" rx="12" fill="var(--color-secondary)" />
            <text x="285" y="122" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Database</text>
            <line x1="130" y1="68" x2="220" y2="42" stroke="var(--color-primary)" strokeWidth="2" />
            <line x1="130" y1="88" x2="220" y2="116" stroke="var(--color-secondary)" strokeWidth="2" />
            <text x="455" y="46" textAnchor="middle" fill="#10b981" fontSize="11.5" fontWeight="700">1. Hit → Return fast</text>
            <text x="455" y="122" textAnchor="middle" fill="var(--color-muted)" fontSize="11.5" fontWeight="600">2. Miss → Fetch + TTL</text>
          </svg>
        )}

        {kind === "time-speed-distance" && (
          <svg viewBox="0 0 420 190" className="w-full max-w-md" role="img" aria-label="Distance Speed Time triangle">
            <polygon points="210,16 60,170 360,170" fill="var(--color-surface-elevated)" stroke="var(--color-primary)" strokeWidth="2.5" />
            <line x1="130" y1="98" x2="290" y2="98" stroke="var(--color-primary)" strokeWidth="2" />
            <line x1="210" y1="98" x2="210" y2="170" stroke="var(--color-primary)" strokeWidth="2" />
            <text x="210" y="76" textAnchor="middle" fill="var(--color-text)" fontSize="17" fontWeight="700">Distance</text>
            <text x="152" y="142" textAnchor="middle" fill="var(--color-secondary)" fontSize="16" fontWeight="700">Speed</text>
            <text x="268" y="142" textAnchor="middle" fill="var(--color-accent)" fontSize="16" fontWeight="700">Time</text>
          </svg>
        )}

        {kind === "probability-tree" && (
          <svg viewBox="0 0 480 175" className="w-full max-w-md" role="img" aria-label="Coin toss probability tree">
            <circle cx="50" cy="88" r="16" fill="var(--color-primary)" />
            <text x="50" y="92" textAnchor="middle" fill="var(--color-primary-fg)" fontSize="10" fontWeight="700">Start</text>
            <line x1="66" y1="80" x2="180" y2="42" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="66" y1="96" x2="180" y2="132" stroke="var(--color-border)" strokeWidth="2" />
            <text x="116" y="50" fill="var(--color-muted)" fontSize="10">0.5</text>
            <text x="116" y="128" fill="var(--color-muted)" fontSize="10">0.5</text>
            {[[180, 42, "H"], [180, 132, "T"]].map(([cx, cy, t]) => (
              <g key={String(t)}>
                <circle cx={Number(cx)} cy={Number(cy)} r="15" fill="var(--color-secondary)" />
                <text x={Number(cx)} y={Number(cy) + 4} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">{t}</text>
              </g>
            ))}
            {[
              [195, 36, 330, 22, "HH (0.25)"],
              [195, 48, 330, 62, "HT (0.25)"],
              [195, 126, 330, 112, "TH (0.25)"],
              [195, 138, 330, 152, "TT (0.25)"],
            ].map(([x1, y1, x2, y2, label]) => (
              <g key={String(label)}>
                <line x1={Number(x1)} y1={Number(y1)} x2={Number(x2)} y2={Number(y2)} stroke="var(--color-border)" strokeWidth="2" />
                <text x={Number(x2) + 10} y={Number(y2) + 4} fill="var(--color-text)" fontSize="12" fontWeight="700">{label}</text>
              </g>
            ))}
          </svg>
        )}
      </div>
      <figcaption className="mt-3 border-t border-border/70 pt-3 text-center text-xs text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
