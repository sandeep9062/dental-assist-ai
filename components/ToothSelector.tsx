"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  getArchTeeth,
  TEETH_BY_ID,
  toothLabel,
  type Arch,
  type Dentition,
  type NumberingSystem,
  type Tooth,
  type ToothSelection,
  type ToothType,
} from "@/lib/teeth";
import {
  DENTAL_PROBLEMS,
  PROBLEM_CATEGORIES,
  PROBLEMS_BY_ID,
  type ProblemCategory,
} from "@/lib/dental-problems";

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

export interface ToothSelectionChange {
  toothId: string;
  problemId: string;
  selected: boolean;
}

export interface ToothSelectorProps {
  /** Selected problems per tooth (key = FDI id). You own this state. */
  value: ToothSelection;
  /** Called on every change. `change` is set when one problem was toggled. */
  onChange: (next: ToothSelection, change?: ToothSelectionChange) => void;

  /** Adult / baby teeth. Controlled when `dentition` is passed. */
  dentition?: Dentition;
  defaultDentition?: Dentition;
  onDentitionChange?: (d: Dentition) => void;

  /** FDI or Universal numbers on the chart. Controlled when passed. */
  numbering?: NumberingSystem;
  defaultNumbering?: NumberingSystem;
  onNumberingChange?: (n: NumberingSystem) => void;

  /** Tooth whose problem picker is open. Controlled when passed. */
  activeTooth?: string | null;
  onActiveToothChange?: (id: string | null) => void;

  /** Teeth to pulse (e.g. the AI agent is pointing at them). */
  highlight?: string[];

  showSummary?: boolean;
  className?: string;
}

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

function useControllable<T>(
  prop: T | undefined,
  initial: T,
  onChange?: (v: T) => void,
): [T, (v: T) => void] {
  const [inner, setInner] = React.useState<T>(initial);
  const isControlled = prop !== undefined;
  const value = isControlled ? (prop as T) : inner;
  const set = React.useCallback(
    (v: T) => {
      if (!isControlled) setInner(v);
      onChange?.(v);
    },
    [isControlled, onChange],
  );
  return [value, set];
}

/* ------------------------------------------------------------------ */
/* Chart geometry                                                      */
/* ------------------------------------------------------------------ */

const VIEW_W = 520;
const VIEW_H = 530;
const CX = 260;
const UPPER_CY = 245;
const LOWER_CY = 285;

const ARCH = {
  adult: { rx: 185, ry: 205 },
  kid: { rx: 125, ry: 135 },
} as const;

type Size = { w: number; h: number };

const SIZES: Record<Dentition, Partial<Record<ToothType, Size>>> = {
  adult: {
    "central incisor": { w: 34, h: 36 },
    "lateral incisor": { w: 28, h: 34 },
    canine: { w: 29, h: 38 },
    "first premolar": { w: 31, h: 32 },
    "second premolar": { w: 31, h: 32 },
    "first molar": { w: 42, h: 40 },
    "second molar": { w: 39, h: 38 },
    "third molar": { w: 36, h: 34 },
  },
  kid: {
    "central incisor": { w: 30, h: 32 },
    "lateral incisor": { w: 27, h: 30 },
    canine: { w: 28, h: 34 },
    "first molar": { w: 40, h: 38 },
    "second molar": { w: 46, h: 40 },
  },
};

interface Placed {
  tooth: Tooth;
  x: number;
  y: number;
  rotate: number;
  w: number;
  h: number;
}

/** Spread the teeth of one arch along a half-ellipse, by real tooth width. */
function layoutArch(dentition: Dentition, arch: Arch): Placed[] {
  const teeth = getArchTeeth(dentition, arch);
  const { rx, ry } = ARCH[dentition];
  const cy = arch === "upper" ? UPPER_CY : LOWER_CY;
  const dir = arch === "upper" ? -1 : 1;

  const N = 360;
  const pts: { x: number; y: number }[] = [];
  const cum: number[] = [0];
  for (let i = 0; i <= N; i++) {
    const phi = Math.PI - (i / N) * Math.PI;
    const p = { x: CX + rx * Math.cos(phi), y: cy + dir * ry * Math.sin(phi) };
    pts.push(p);
    if (i > 0) {
      cum.push(cum[i - 1] + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y));
    }
  }
  const total = cum[N];

  const sizeOf = (t: Tooth): Size =>
    SIZES[dentition][t.type] ?? { w: 30, h: 34 };
  const sumW = teeth.reduce((s, t) => s + sizeOf(t).w, 0);
  const scale = total / sumW;

  let acc = 0;
  return teeth.map((tooth) => {
    const { w, h } = sizeOf(tooth);
    const d = (acc + w / 2) * scale;
    acc += w;

    let k = cum.findIndex((c) => c >= d);
    if (k < 1) k = 1;
    const seg = cum[k] - cum[k - 1] || 1;
    const f = (d - cum[k - 1]) / seg;
    const x = pts[k - 1].x + (pts[k].x - pts[k - 1].x) * f;
    const y = pts[k - 1].y + (pts[k].y - pts[k - 1].y) * f;
    const rotate =
      (Math.atan2(pts[k].y - pts[k - 1].y, pts[k].x - pts[k - 1].x) * 180) /
      Math.PI;
    return { tooth, x, y, rotate, w, h };
  });
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function ToothSelector({
  value,
  onChange,
  dentition: dentitionProp,
  defaultDentition = "adult",
  onDentitionChange,
  numbering: numberingProp,
  defaultNumbering = "fdi",
  onNumberingChange,
  activeTooth: activeProp,
  onActiveToothChange,
  highlight = [],
  showSummary = true,
  className,
}: ToothSelectorProps) {
  const [dentition, setDentition] = useControllable(
    dentitionProp,
    defaultDentition,
    onDentitionChange,
  );
  const [numbering, setNumbering] = useControllable(
    numberingProp,
    defaultNumbering,
    onNumberingChange,
  );
  const [active, setActive] = useControllable<string | null>(
    activeProp,
    null,
    onActiveToothChange,
  );
  const [hovered, setHovered] = React.useState<string | null>(null);

  const placed = React.useMemo(
    () => [
      ...layoutArch(dentition, "upper"),
      ...layoutArch(dentition, "lower"),
    ],
    [dentition],
  );

  const toggleProblem = (toothId: string, problemId: string) => {
    const current = value[toothId] ?? [];
    const selected = !current.includes(problemId);
    const list = selected
      ? [...current, problemId]
      : current.filter((p) => p !== problemId);
    const next = { ...value };
    if (list.length) next[toothId] = list;
    else delete next[toothId];
    onChange(next, { toothId, problemId, selected });
  };

  const clearTooth = (toothId: string) => {
    const next = { ...value };
    delete next[toothId];
    onChange(next);
  };

  const switchDentition = (d: Dentition) => {
    if (d === dentition) return;
    setDentition(d);
    setActive(null);
  };

  const focusTooth = hovered ?? active;
  const focusInfo = focusTooth ? TEETH_BY_ID.get(focusTooth) : undefined;

  return (
    <div className={cn("w-full", className)}>
      {/* Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Teeth type"
          value={dentition}
          onChange={switchDentition}
          options={[
            { value: "adult", label: "Adult" },
            { value: "kid", label: "Kid" },
          ]}
        />
        <Segmented
          label="Numbering system"
          value={numbering}
          onChange={setNumbering}
          options={[
            { value: "fdi", label: "FDI" },
            { value: "universal", label: "Universal" },
          ]}
        />
      </div>

      {/* Chart */}
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        role="group"
        aria-label={`${dentition === "adult" ? "Adult" : "Baby"} teeth chart`}
        className="mx-auto block h-auto w-full max-w-xl select-none"
      >
        <g className="fill-slate-400 text-[13px] font-medium dark:fill-slate-500">
          <text x={CX} y={UPPER_CY - 20} textAnchor="middle">
            UPPER
          </text>
          <text x={CX} y={LOWER_CY + 32} textAnchor="middle">
            LOWER
          </text>
          <text x={14} y={VIEW_H / 2 - 6} textAnchor="start">
            RIGHT
          </text>
          <text x={VIEW_W - 14} y={VIEW_H / 2 - 6} textAnchor="end">
            LEFT
          </text>
          <text
            x={CX}
            y={VIEW_H / 2 + 8}
            textAnchor="middle"
            className="text-[10px]"
          >
            (patient&apos;s side)
          </text>
        </g>

        {placed.map((p) => (
          <ToothShape
            key={p.tooth.id}
            placed={p}
            label={toothLabel(p.tooth, numbering)}
            count={value[p.tooth.id]?.length ?? 0}
            isActive={active === p.tooth.id}
            isHighlighted={highlight.includes(p.tooth.id)}
            onSelect={() =>
              setActive(active === p.tooth.id ? null : p.tooth.id)
            }
            onHover={(on) => setHovered(on ? p.tooth.id : null)}
          />
        ))}
      </svg>

      {/* Live caption for hover / selection */}
      <p
        aria-live="polite"
        className="mt-2 min-h-5 text-center text-sm text-slate-500 dark:text-slate-400"
      >
        {focusInfo ? (
          <>
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Tooth {toothLabel(focusInfo, numbering)}
            </span>{" "}
            · {focusInfo.name}
            {numbering === "fdi" ? "" : ` (FDI ${focusInfo.id})`}
          </>
        ) : (
          "Tap a tooth to add a problem."
        )}
      </p>

      {/* Problem picker */}
      {active && TEETH_BY_ID.get(active) && (
        <ProblemPicker
          tooth={TEETH_BY_ID.get(active)!}
          numbering={numbering}
          selected={value[active] ?? []}
          onToggle={(problemId) => toggleProblem(active, problemId)}
          onClear={() => clearTooth(active)}
          onDone={() => setActive(null)}
        />
      )}

      {showSummary && (
        <Summary
          value={value}
          numbering={numbering}
          onEdit={(id) => {
            const t = TEETH_BY_ID.get(id);
            if (t && t.dentition !== dentition) setDentition(t.dentition);
            setActive(id);
          }}
          onClear={clearTooth}
          onClearAll={() => onChange({})}
        />
      )}
    </div>
  );
}

export default ToothSelector;

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="inline-flex rounded-full bg-slate-100 p-1 dark:bg-slate-800"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-semibold transition-all focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:outline-none",
            value === o.value
              ? "bg-white text-teal-700 shadow-sm dark:bg-slate-950 dark:text-teal-300"
              : "text-slate-500 hover:text-slate-700 dark:text-slate-400",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ToothShape({
  placed,
  label,
  count,
  isActive,
  isHighlighted,
  onSelect,
  onHover,
}: {
  placed: Placed;
  label: string;
  count: number;
  isActive: boolean;
  isHighlighted: boolean;
  onSelect: () => void;
  onHover: (on: boolean) => void;
}) {
  const { tooth, x, y, rotate, w, h } = placed;
  const radius = Math.min(w, h) * 0.38;
  const hasProblems = count > 0;

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate})`}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`Tooth ${tooth.id}, ${tooth.name}${
        hasProblems ? `, ${count} problem${count > 1 ? "s" : ""} selected` : ""
      }`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      className="group/tooth cursor-pointer outline-none"
    >
      {isHighlighted && (
        <rect
          x={-w / 2 - 5}
          y={-h / 2 - 5}
          width={w + 10}
          height={h + 10}
          rx={radius + 4}
          className="animate-pulse fill-teal-400/20 stroke-teal-500"
          strokeWidth={3}
        />
      )}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={radius}
        strokeWidth={isActive ? 3 : 2}
        className={cn(
          "transition-colors duration-150",
          "group-focus-visible/tooth:stroke-teal-600",
          isActive
            ? "stroke-teal-600"
            : hasProblems
              ? "stroke-amber-500"
              : "stroke-slate-300 group-hover/tooth:stroke-teal-400 dark:stroke-slate-600",
          hasProblems
            ? "fill-amber-100 dark:fill-amber-500/20"
            : isActive
              ? "fill-teal-50 dark:fill-teal-500/20"
              : "fill-white group-hover/tooth:fill-teal-50 dark:fill-slate-900 dark:group-hover/tooth:fill-slate-800",
        )}
      />
      <text
        transform={`rotate(${-rotate})`}
        textAnchor="middle"
        dominantBaseline="central"
        className="pointer-events-none fill-slate-600 text-[12px] font-semibold dark:fill-slate-300"
      >
        {label}
      </text>
      {hasProblems && (
        <g
          transform={`translate(${w / 2 - 2} ${-h / 2 + 2}) rotate(${-rotate})`}
        >
          <circle r={9} className="fill-amber-500" />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            className="pointer-events-none fill-white text-[11px] font-bold"
          >
            {count}
          </text>
        </g>
      )}
    </g>
  );
}

function ProblemPicker({
  tooth,
  numbering,
  selected,
  onToggle,
  onClear,
  onDone,
}: {
  tooth: Tooth;
  numbering: NumberingSystem;
  selected: string[];
  onToggle: (problemId: string) => void;
  onClear: () => void;
  onDone: () => void;
}) {
  const [category, setCategory] = React.useState<ProblemCategory | "all">(
    "common",
  );
  const problems =
    category === "all"
      ? DENTAL_PROBLEMS
      : DENTAL_PROBLEMS.filter((p) => p.category === category);

  return (
    <section
      aria-label={`Problems for tooth ${toothLabel(tooth, numbering)}`}
      className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-800 dark:text-slate-100">
            Tooth {toothLabel(tooth, numbering)}
          </h3>
          <p className="text-sm text-slate-500">{tooth.name}</p>
        </div>
        <button
          type="button"
          onClick={onDone}
          className="rounded-lg bg-teal-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-teal-700 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Done
        </button>
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {[{ id: "all" as const, label: "All" }, ...PROBLEM_CATEGORIES].map(
          (c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition",
                category === c.id
                  ? "border-teal-600 bg-teal-600 text-white"
                  : "border-slate-200 text-slate-600 hover:border-teal-400 dark:border-slate-700 dark:text-slate-300",
              )}
            >
              {c.label}
            </button>
          ),
        )}
      </div>

      <div className="mt-3 grid max-h-72 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
        {problems.map((p) => {
          const on = selected.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(p.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl border-2 p-2.5 text-left text-sm font-medium transition",
                on
                  ? "border-teal-500 bg-teal-50 text-teal-900 dark:bg-teal-500/15 dark:text-teal-100"
                  : "border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800",
              )}
            >
              <span className="text-xl" aria-hidden="true">
                {p.icon}
              </span>
              {p.name}
            </button>
          );
        })}
      </div>

      {selected.length > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="mt-3 text-sm font-medium text-red-600 hover:underline"
        >
          Clear this tooth
        </button>
      )}
    </section>
  );
}

function Summary({
  value,
  numbering,
  onEdit,
  onClear,
  onClearAll,
}: {
  value: ToothSelection;
  numbering: NumberingSystem;
  onEdit: (toothId: string) => void;
  onClear: (toothId: string) => void;
  onClearAll: () => void;
}) {
  const entries = Object.entries(value).filter(([, list]) => list.length > 0);

  return (
    <section aria-label="Selected teeth" className="mt-6">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-bold tracking-wide text-slate-700 uppercase dark:text-slate-200">
          Summary
        </h3>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-medium text-slate-500 hover:text-red-600 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <p className="rounded-xl bg-slate-50 p-4 text-center text-sm text-slate-500 dark:bg-slate-900">
          No teeth selected yet.
        </p>
      ) : (
        <ul className="space-y-2">
          {entries.map(([id, list]) => {
            const tooth = TEETH_BY_ID.get(id);
            if (!tooth) return null;
            return (
              <li
                key={id}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={() => onEdit(id)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    Tooth {toothLabel(tooth, numbering)}{" "}
                    <span className="font-normal text-slate-500">
                      · {tooth.name}
                    </span>
                  </p>
                  <p className="mt-1 flex flex-wrap gap-1.5">
                    {list.map((pid) => (
                      <span
                        key={pid}
                        className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-500/20 dark:text-amber-200"
                      >
                        {PROBLEMS_BY_ID.get(pid)?.name ?? pid}
                      </span>
                    ))}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onClear(id)}
                  aria-label={`Remove tooth ${toothLabel(tooth, numbering)}`}
                  className="rounded-full p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  ✕
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
