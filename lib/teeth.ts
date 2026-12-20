/**
 * Tooth data + helpers.
 *
 * Canonical tooth id = FDI two-digit number as a string ("14").
 * FDI is what most dentists in India use. The Universal number (1-32, kids A-T)
 * is stored too, so the UI can show either system.
 *
 * NOTE: FDI and Universal numbers overlap (e.g. "14" is valid in both), so
 * anything that accepts a number from outside (the AI agent) must say which
 * system it means. We tell the agent to always use FDI.
 */

export type Dentition = "adult" | "kid";
export type Arch = "upper" | "lower";
/** The PATIENT's right/left (on the chart, patient's right is the viewer's left). */
export type Side = "right" | "left";
export type NumberingSystem = "fdi" | "universal";

export type ToothType =
  | "central incisor"
  | "lateral incisor"
  | "canine"
  | "first premolar"
  | "second premolar"
  | "first molar"
  | "second molar"
  | "third molar";

export interface Tooth {
  /** FDI number as a string, e.g. "14". Use this as the key everywhere. */
  id: string;
  /** Universal number ("1".."32") or letter ("A".."T" for baby teeth). */
  universal: string;
  dentition: Dentition;
  arch: Arch;
  side: Side;
  type: ToothType;
  /** 1 = central incisor, counting back towards the molars. */
  position: number;
  /** Human readable, e.g. "Upper right first premolar". */
  name: string;
}

/** tooth id (FDI) -> list of problem ids */
export type ToothSelection = Record<string, string[]>;

export const ADULT_TYPES: ToothType[] = [
  "central incisor",
  "lateral incisor",
  "canine",
  "first premolar",
  "second premolar",
  "first molar",
  "second molar",
  "third molar",
];

export const KID_TYPES: ToothType[] = [
  "central incisor",
  "lateral incisor",
  "canine",
  "first molar",
  "second molar",
];

export const ALL_TOOTH_TYPES: ToothType[] = ADULT_TYPES;

// FDI quadrants: adult 1=UR 2=UL 3=LL 4=LR, baby 5=UR 6=UL 7=LL 8=LR
const QUADRANTS: Record<Dentition, { arch: Arch; side: Side; q: number }[]> = {
  adult: [
    { arch: "upper", side: "right", q: 1 },
    { arch: "upper", side: "left", q: 2 },
    { arch: "lower", side: "left", q: 3 },
    { arch: "lower", side: "right", q: 4 },
  ],
  kid: [
    { arch: "upper", side: "right", q: 5 },
    { arch: "upper", side: "left", q: 6 },
    { arch: "lower", side: "left", q: 7 },
    { arch: "lower", side: "right", q: 8 },
  ],
};

function universalFor(
  dentition: Dentition,
  arch: Arch,
  side: Side,
  p: number,
): string {
  if (dentition === "adult") {
    if (arch === "upper") return String(side === "right" ? 9 - p : 8 + p);
    return String(side === "left" ? 25 - p : 24 + p);
  }
  const A = 65; // "A"
  if (arch === "upper") {
    return String.fromCharCode(A + (side === "right" ? 5 - p : 4 + p));
  }
  return String.fromCharCode(
    A + (side === "left" ? 10 + (5 - p) : 15 + (p - 1)),
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function buildTeeth(): Tooth[] {
  const teeth: Tooth[] = [];
  (["adult", "kid"] as Dentition[]).forEach((dentition) => {
    const types = dentition === "adult" ? ADULT_TYPES : KID_TYPES;
    QUADRANTS[dentition].forEach(({ arch, side, q }) => {
      types.forEach((type, i) => {
        const position = i + 1;
        teeth.push({
          id: `${q}${position}`,
          universal: universalFor(dentition, arch, side, position),
          dentition,
          arch,
          side,
          type,
          position,
          name: `${capitalize(arch)} ${side} ${type}${
            dentition === "kid" ? " (baby tooth)" : ""
          }`,
        });
      });
    });
  });
  return teeth;
}

export const ALL_TEETH: Tooth[] = buildTeeth();
export const TEETH_BY_ID: Map<string, Tooth> = new Map(
  ALL_TEETH.map((t) => [t.id, t]),
);

/**
 * Teeth of one arch in the order they appear on screen, left to right.
 * The patient's right side is on the viewer's left.
 */
export function getArchTeeth(dentition: Dentition, arch: Arch): Tooth[] {
  const inArch = ALL_TEETH.filter(
    (t) => t.dentition === dentition && t.arch === arch,
  );
  const right = inArch
    .filter((t) => t.side === "right")
    .sort((a, b) => b.position - a.position);
  const left = inArch
    .filter((t) => t.side === "left")
    .sort((a, b) => a.position - b.position);
  return [...right, ...left];
}

export function toothLabel(tooth: Tooth, system: NumberingSystem): string {
  return system === "fdi" ? tooth.id : tooth.universal;
}

/** Look a tooth up by number. `system` must be explicit, see note at top. */
export function findToothByNumber(
  value: string | number,
  system: NumberingSystem = "fdi",
): Tooth | undefined {
  const v = String(value).trim();
  if (system === "fdi") return TEETH_BY_ID.get(v);
  const u = v.toUpperCase();
  return ALL_TEETH.find((t) => t.universal === u);
}

const TYPE_ALIASES: [RegExp, ToothType][] = [
  [/wisdom|third\s*molar|3rd\s*molar/, "third molar"],
  [/(second|2nd)\s*(molar)/, "second molar"],
  [/(first|1st)\s*(molar)/, "first molar"],
  [/(second|2nd)\s*(premolar|bicuspid)/, "second premolar"],
  [/(first|1st)\s*(premolar|bicuspid)/, "first premolar"],
  [/canine|cuspid|eye\s*tooth/, "canine"],
  [/lateral/, "lateral incisor"],
  [/central/, "central incisor"],
];

export function normalizeToothType(input: string): ToothType | undefined {
  const s = input.toLowerCase().trim();
  return TYPE_ALIASES.find(([re]) => re.test(s))?.[1];
}

/** e.g. { dentition: "adult", arch: "upper", side: "right", type: "first molar" } */
export function findToothByDescription(q: {
  dentition: Dentition;
  arch: Arch;
  side: Side;
  type: string;
}): Tooth | undefined {
  const type = normalizeToothType(q.type);
  if (!type) return undefined;
  return ALL_TEETH.find(
    (t) =>
      t.dentition === q.dentition &&
      t.arch === q.arch &&
      t.side === q.side &&
      t.type === type,
  );
}
