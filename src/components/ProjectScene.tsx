"use client";

import { useInView } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";

/*
 * Looping illustrations for the flagship projects and the smaller ones without a screenshot, drawn in SVG and animated in CSS (globals.css, "Scenes").
 * They explain the idea and show no real data. Without animation, each one rests on its finished frame.
 */

const wait = (seconds: number): CSSProperties => ({ animationDelay: `${seconds.toFixed(2)}s` });
const GREEN = "#34d399";
const AMBER = "#fbbf24";
const RED = "#fb7185";
const CYAN = "#22d3ee";
const DIM = "rgba(255,255,255,0.16)";
const TEXT = "#a3adbd";

function JudgeScene() {
  const languages = ["Python", "C++", "JavaScript", "Java", "Go", "Rust"];
  const odd: Record<string, string> = { "2-5": AMBER, "4-3": RED };
  const verdicts = ["AC", "AC", "WA", "AC", "RE", "AC"];
  return (
    <>
      {languages.map((language, row) => {
        const y = 36 + row * 43;
        const color = verdicts[row] === "AC" ? GREEN : verdicts[row] === "WA" ? AMBER : RED;
        return (
          <g key={language}>
            <text x="24" y={y + 17} fill={TEXT} fontSize="14">{language}</text>
            {Array.from({ length: 8 }, (_, column) => (
              <g key={column}>
                <rect x={122 + column * 34} y={y} width="26" height="26" rx="5" fill="none" stroke={DIM} />
                <rect className="s-pop" style={wait(row * 0.16 + column * 0.36)} x={122 + column * 34} y={y} width="26" height="26" rx="5" fill={odd[`${row}-${column}`] ?? GREEN} fillOpacity="0.8" />
              </g>
            ))}
            <g className="s-pop" style={wait(row * 0.16 + 3.1)}>
              <rect x="406" y={y} width="50" height="26" rx="6" fill={color} fillOpacity="0.16" stroke={color} />
              <text x="431" y={y + 18} fill={color} fontSize="13" textAnchor="middle">{verdicts[row]}</text>
            </g>
          </g>
        );
      })}
      <rect className="s-sweep-x" x="118" y="28" width="3" height="258" rx="1.5" fill={CYAN} />
    </>
  );
}

function SentinelScene() {
  const checks = [
    { label: "AI-made", width: 138, color: RED },
    { label: "Face swap", width: 46, color: GREEN },
    { label: "Edited area", width: 64, color: GREEN },
  ];
  return (
    <>
      <rect x="28" y="36" width="190" height="248" rx="10" fill="#10141c" stroke={DIM} />
      <g fill="none" stroke="#94a3f8" strokeWidth="1.5">
        <ellipse cx="123" cy="136" rx="46" ry="58" />
        <path d="M44 283c6-50 42-68 79-68s73 18 79 68M100 130h16M130 130h16M123 134v20l-7 4M106 172q17 10 34 0" />
        <path strokeOpacity="0.35" d="M77 136h92M123 78v116M84 104l78 64M162 104l-78 64" />
      </g>
      <path className="s-blink" d="M66 92V70h22M158 70h22v22M180 180v22h-22M88 202H66v-22" fill="none" stroke={CYAN} strokeWidth="2.5" />
      <g className="s-scan">
        <rect x="28" y="38" width="190" height="34" fill={CYAN} fillOpacity="0.1" />
        <rect x="28" y="71" width="190" height="2" fill={CYAN} />
      </g>
      {checks.map((check, index) => (
        <g key={check.label}>
          <text x="256" y={58 + index * 56} fill={TEXT} fontSize="14">{check.label}</text>
          <rect x="256" y={68 + index * 56} width="190" height="9" rx="4.5" fill={DIM} />
          <rect className="s-grow" style={wait(0.7 + index * 0.6)} x="256" y={68 + index * 56} width={check.width + 20} height="9" rx="4.5" fill={check.color} />
        </g>
      ))}
      <g className="s-pop" style={wait(2.9)}>
        <rect x="256" y="222" width="190" height="46" rx="9" fill={RED} fillOpacity="0.14" stroke={RED} />
        <text x="351" y="251" fill={RED} fontSize="16" textAnchor="middle">Flag for Review</text>
      </g>
    </>
  );
}

function BurnInScene() {
  const steady = [206, 214, 221, 228, 236, 243];
  return (
    <>
      <path d="M44 28v240h408" fill="none" stroke={DIM} />
      <path d="M44 62h408" stroke={RED} strokeOpacity="0.6" strokeDasharray="5 6" />
      <text x="52" y="52" fill={RED} fontSize="13">Datasheet limit</text>
      {[["0h", 44], ["24h", 150], ["168h", 430]].map(([label, x]) => (
        <text key={label} x={x} y="290" fill={TEXT} fontSize="13" textAnchor="middle">{label}</text>
      ))}
      <path d="M150 28v240" stroke={DIM} strokeDasharray="3 5" />
      {steady.map((y, index) => (
        <path key={y} className="s-draw" style={wait(index * 0.1)} pathLength="1" d={`M44 ${y}C120 ${y - 5} 170 ${y + 4} 240 ${y - 3}S360 ${y + 3} 430 ${y - 5}`} fill="none" stroke="#94a3f8" strokeOpacity="0.55" strokeWidth="1.5" />
      ))}
      <path className="s-draw" style={wait(0.4)} pathLength="1" d="M44 224L150 200" fill="none" stroke={CYAN} strokeWidth="3" />
      <path className="s-pop" style={wait(1.5)} d="M150 200L430 82V150Z" fill={CYAN} fillOpacity="0.1" />
      <path className="s-pop" style={wait(1.7)} d="M150 200L430 112" fill="none" stroke={CYAN} strokeWidth="2.5" strokeDasharray="7 6" />
      <circle cx="150" cy="200" r="5" fill={CYAN} />
      <g className="s-pop" style={wait(2.6)}>
        <circle className="s-ping" cx="430" cy="112" r="10" fill="none" stroke={AMBER} strokeWidth="2" />
        <circle cx="430" cy="112" r="6" fill={AMBER} />
        <text x="416" y="96" fill={AMBER} fontSize="14" textAnchor="end">Passes, but drifting</text>
      </g>
    </>
  );
}

function NetworkScene() {
  const nodes = [
    { x: 240, y: 52, label: "Router" },
    { x: 130, y: 150, label: "Switch A" },
    { x: 350, y: 150, label: "Switch B" },
    { x: 60, y: 252, label: "PC 1" },
    { x: 180, y: 252, label: "PC 2" },
    { x: 300, y: 252, label: "PC 3" },
    { x: 420, y: 252, label: "PC 4" },
  ];
  const links = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] as const;
  return (
    <>
      {links.map(([from, to], index) => {
        const a = nodes[from]!;
        const b = nodes[to]!;
        const d = `M${a.x} ${a.y}L${b.x} ${b.y}`;
        const fault = index === 1;
        return (
          <g key={d} fill="none">
            <path d={d} stroke={fault ? RED : DIM} strokeWidth={fault ? 2 : 1.5} className={fault ? "s-blink" : undefined} />
            {!fault && <path d={d} className="s-flow" style={wait(index * -0.4)} stroke={CYAN} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 26" />}
          </g>
        );
      })}
      {nodes.map((node, index) => (
        <g key={node.label}>
          <rect x={node.x - 42} y={node.y - 17} width="84" height="34" rx="8" fill="#10141c" stroke={index === 2 ? AMBER : "rgba(255,255,255,0.3)"} />
          <text x={node.x} y={node.y + 5} fill="#e5e9f0" fontSize="13" textAnchor="middle">{node.label}</text>
        </g>
      ))}
      <circle className="s-ping" cx="295" cy="101" r="14" fill="none" stroke={RED} strokeWidth="2" />
      <g className="s-pop" style={wait(1.4)}>
        <rect x="308" y="66" width="164" height="42" rx="8" fill={RED} fillOpacity="0.14" stroke={RED} />
        <text x="390" y="92" fill={RED} fontSize="14" textAnchor="middle">Likely root cause</text>
      </g>
    </>
  );
}

/* Shaped like a caesium-137 spectrum: falling background, Compton shoulder, then the 662 keV peak. */
const spectrum = (() => {
  const background = (x: number) => 26 + 120 * Math.exp(-x / 95) + 34 / (1 + Math.exp((x - 215) / 9));
  const peak = (x: number) => 165 * Math.exp(-((x - 300) ** 2) / 170) + 45 * Math.exp(-((x - 34) ** 2) / 60);
  const line = (height: (x: number) => number) =>
    Array.from({ length: 101 }, (_, index) => index * 4).map((x, index) => `${index ? "L" : "M"}${44 + x} ${(268 - height(x)).toFixed(1)}`).join("");
  return { counts: line((x) => background(x) + peak(x) + Math.sin(x * 1.7) * 2.5), background: line(background) };
})();

function SpectrumScene() {
  return (
    <>
      <path d="M44 28v240h408" fill="none" stroke={DIM} />
      <text x="248" y="292" fill={TEXT} fontSize="13" textAnchor="middle">Energy</text>
      <path className="s-pop" style={wait(1.6)} d={`${spectrum.counts}L444 268L44 268Z`} fill={CYAN} fillOpacity="0.08" />
      <path className="s-draw" pathLength="1" d={spectrum.counts} fill="none" stroke={CYAN} strokeWidth="2.2" />
      <path className="s-pop" style={wait(2)} d={spectrum.background} fill="none" stroke="#94a3f8" strokeWidth="1.8" strokeDasharray="5 5" />
      <text className="s-pop" style={wait(2)} x="136" y="152" fill="#94a3f8" fontSize="13">Background</text>
      <g className="s-pop" style={wait(2.6)}>
        <path d="M344 72V268" stroke={AMBER} strokeDasharray="3 5" />
        <circle className="s-ping" cx="344" cy="76" r="9" fill="none" stroke={AMBER} strokeWidth="2" />
        <text x="344" y="42" fill={AMBER} fontSize="15" textAnchor="middle">Cs-137</text>
        <text x="344" y="58" fill={TEXT} fontSize="12" textAnchor="middle">662 keV</text>
      </g>
    </>
  );
}

function BankingScene() {
  return (
    <>
      <text x="240" y="66" fill={TEXT} fontSize="16" textAnchor="middle">One-time code</text>
      {Array.from({ length: 6 }, (_, index) => (
        <g key={index}>
          <rect x={69 + index * 58} y="92" width="48" height="60" rx="8" fill="none" stroke={DIM} />
          <g className="s-pop" style={wait(index * 0.35)}>
            <rect x={69 + index * 58} y="92" width="48" height="60" rx="8" fill={CYAN} fillOpacity="0.1" stroke={CYAN} />
            <circle cx={93 + index * 58} cy="122" r="7" fill={CYAN} />
          </g>
        </g>
      ))}
      <g className="s-pop" style={wait(2.4)}>
        <rect x="150" y="192" width="180" height="48" rx="10" fill={GREEN} fillOpacity="0.14" stroke={GREEN} />
        <path d="M176 217l7 7 13-15" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="212" y="222" fill={GREEN} fontSize="16">Signed in</text>
      </g>
    </>
  );
}

function CleanerScene() {
  const rows = [
    { label: "Old temp files", result: "Cleared", color: GREEN, width: 150 },
    { label: "npm cache", result: "Cleared", color: GREEN, width: 112 },
    { label: "pip cache", result: "Cleared", color: GREEN, width: 84 },
    { label: "Files in use", result: "Skipped", color: AMBER, width: 60 },
    { label: "Documents", result: "Kept", color: CYAN, width: 132 },
  ];
  return (
    <>
      {rows.map((row, index) => {
        const y = 38 + index * 50;
        return (
          <g key={row.label}>
            <text x="24" y={y + 20} fill={TEXT} fontSize="14">{row.label}</text>
            <rect x="166" y={y + 10} width="160" height="10" rx="5" fill={DIM} />
            <rect className="s-grow" style={wait(index * 0.4)} x="166" y={y + 10} width={row.width} height="10" rx="5" fill={row.color} />
            <g className="s-pop" style={wait(0.8 + index * 0.4)}>
              <rect x="352" y={y} width="104" height="30" rx="7" fill={row.color} fillOpacity="0.14" stroke={row.color} />
              <text x="404" y={y + 20} fill={row.color} fontSize="14" textAnchor="middle">{row.result}</text>
            </g>
          </g>
        );
      })}
    </>
  );
}

function SurplusScene() {
  const people = [
    { label: "Donor", x: 80, color: CYAN },
    { label: "Agent", x: 240, color: AMBER },
    { label: "NGO", x: 400, color: GREEN },
  ];
  const steps = ["Listed", "Collected", "Delivered", "Distributed"];
  return (
    <>
      <path d="M116 86H204M276 86H364" stroke={DIM} strokeWidth="2" />
      <path className="s-draw" pathLength="1" d="M116 86H204" fill="none" stroke={CYAN} strokeWidth="2.5" />
      <path className="s-draw" style={wait(0.8)} pathLength="1" d="M276 86H364" fill="none" stroke={AMBER} strokeWidth="2.5" />
      {people.map((person) => (
        <g key={person.label}>
          <circle cx={person.x} cy="86" r="36" fill={person.color} fillOpacity="0.12" stroke={person.color} />
          <text x={person.x} y="91" fill={person.color} fontSize="15" textAnchor="middle">{person.label}</text>
        </g>
      ))}
      {steps.map((step, index) => (
        <g key={step}>
          <rect x={20 + index * 112} y="180" width="104" height="72" rx="8" fill="none" stroke={DIM} />
          <g className="s-pop" style={wait(0.4 + index * 0.6)}>
            <rect x={20 + index * 112} y="180" width="104" height="72" rx="8" fill={GREEN} fillOpacity="0.12" stroke={GREEN} />
            <path d={`M${64 + index * 112} 204l6 6 11-13`} fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x={72 + index * 112} y="236" fill={GREEN} fontSize="13" textAnchor="middle">{step}</text>
          </g>
        </g>
      ))}
    </>
  );
}

const scenes: Record<string, { label: string; art: ReactNode }> = {
  codejudge: { label: "Illustration: tests in six languages running and receiving verdicts", art: <JudgeScene /> },
  "sentinel-vision": { label: "Illustration: a photo being scanned by three checks, then flagged for review", art: <SentinelScene /> },
  "burn-in-intelligence": { label: "Illustration: one component drifting away from its lot, with a forecast to 168 hours", art: <BurnInScene /> },
  "netsage-ai": { label: "Illustration: a network with a failing link marked as the likely root cause", art: <NetworkScene /> },
  nuclid: { label: "Illustration: a gamma spectrum with a peak identified as caesium-137", art: <SpectrumScene /> },
  "resource-surplus": { label: "Illustration: a donation passing from donor to delivery agent to NGO, with each step confirmed", art: <SurplusScene /> },
  "drive-cleaner": { label: "Illustration: temp files and caches being cleared while documents are kept", art: <CleanerScene /> },
  "online-banking": { label: "Illustration: a one-time code being entered to sign in", art: <BankingScene /> },
};

export function ProjectScene({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const scene = scenes[slug];
  if (!scene) return null;
  return (
    <div ref={ref} data-idle={!visible || undefined} className="scene overflow-hidden rounded-xl border border-line bg-bg">
      <svg viewBox="0 0 480 312" role="img" aria-label={scene.label} className="block h-auto w-full font-mono">
        {scene.art}
      </svg>
    </div>
  );
}
