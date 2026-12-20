export type ProblemCategory =
  | "common"
  | "gum"
  | "jaw"
  | "tooth"
  | "cosmetic"
  | "treatment"
  | "kids"
  | "oral"
  | "other";

export interface DentalProblem {
  id: string;
  name: string;
  icon: string;
  category: ProblemCategory;
}

export const PROBLEM_CATEGORIES: { id: ProblemCategory; label: string }[] = [
  { id: "common", label: "Common" },
  { id: "gum", label: "Gums" },
  { id: "jaw", label: "Jaw" },
  { id: "tooth", label: "Tooth" },
  { id: "cosmetic", label: "Cosmetic" },
  { id: "treatment", label: "Treatment" },
  { id: "kids", label: "Kids" },
  { id: "oral", label: "Oral health" },
  { id: "other", label: "Other" },
];

// [id, name, icon, category]
const RAW: [string, string, string, ProblemCategory][] = [
  // Common
  ["toothache", "Toothache", "😣", "common"],
  ["tooth-cavities", "Tooth Cavities", "🦷", "common"],
  ["bleeding-gums", "Bleeding Gums", "🩸", "common"],
  ["missing-tooth", "Missing Tooth", "🦷", "common"],
  ["broken-chipped", "Broken/Chipped Tooth", "💔", "common"],
  ["crooked-teeth", "Crooked Teeth", "↪️", "common"],
  ["yellow-teeth", "Yellow Teeth", "🟡", "common"],
  ["gaps-between-teeth", "Gaps Between Teeth", "↔️", "common"],
  // Gums
  ["gum-disease", "Gum Disease", "🦷", "gum"],
  ["swollen-gums", "Swollen Gums", "🔴", "gum"],
  ["receding-gums", "Receding Gums", "⬇️", "gum"],
  ["gum-infection", "Severe Gum Infection", "🦠", "gum"],
  ["gum-pocket", "Gum Pocket", "🕳️", "gum"],
  ["bad-breath", "Bad Breath", "💨", "gum"],
  // Jaw
  ["jaw-pain", "Jaw Pain", "😖", "jaw"],
  ["tmj-disorder", "TMJ Disorder", "⚙️", "jaw"],
  ["jaw-lock", "Jaw Lock", "🔒", "jaw"],
  ["teeth-grinding", "Teeth Grinding", "😬", "jaw"],
  ["jaw-clenching", "Jaw Clenching", "💪", "jaw"],
  // Tooth
  ["tooth-sensitivity", "Tooth Sensitivity", "❄️", "tooth"],
  ["wisdom-tooth", "Wisdom Tooth Problems", "🦷", "tooth"],
  ["tooth-wear", "Tooth Wear", "⚡", "tooth"],
  ["loose-tooth", "Loose Tooth", "🪫", "tooth"],
  ["fractured-tooth", "Fractured Tooth", "💥", "tooth"],
  ["tooth-pain", "Severe Tooth Pain", "⚡", "tooth"],
  // Cosmetic
  ["smile-makeover", "Smile Makeover", "✨", "cosmetic"],
  ["teeth-whitening", "Teeth Whitening", "⚪", "cosmetic"],
  ["gummy-smile", "Gummy Smile", "😊", "cosmetic"],
  ["front-tooth-gap", "Front Tooth Gap", "↔️", "cosmetic"],
  ["dental-jewellery", "Dental Jewellery", "💎", "cosmetic"],
  ["white-spots", "White Spots on Teeth", "⚪", "cosmetic"],
  // Treatment
  ["root-canal", "Root Canal Treatment", "🔧", "treatment"],
  ["dental-implants", "Dental Implants", "🦷", "treatment"],
  ["dental-braces", "Dental Braces", "🦷", "treatment"],
  ["tooth-extraction", "Tooth Extraction", "🔧", "treatment"],
  ["dental-crown", "Dental Crown", "👑", "treatment"],
  ["tooth-filling", "Tooth Filling", "🔧", "treatment"],
  // Kids
  ["kids-cavities", "Children's Cavities", "👶", "kids"],
  ["thumb-sucking", "Thumb Sucking", "👍", "kids"],
  ["mouth-breathing", "Mouth Breathing", "💨", "kids"],
  ["baby-teeth", "Baby Teeth Problems", "🍼", "kids"],
  // Oral health
  ["dry-mouth", "Dry Mouth", "🏜️", "oral"],
  ["mouth-sores", "Mouth Sores", "🔴", "oral"],
  ["burning-sensation", "Burning Sensation", "🔥", "oral"],
  ["oral-cancer", "Oral Cancer Screening", "🔍", "oral"],
  // Other
  ["other", "Other", "📝", "other"],
];

export const DENTAL_PROBLEMS: DentalProblem[] = RAW.map(
  ([id, name, icon, category]) => ({ id, name, icon, category }),
);

export const PROBLEMS_BY_ID: Map<string, DentalProblem> = new Map(
  DENTAL_PROBLEMS.map((p) => [p.id, p]),
);

/** Match an id or a name (case-insensitive). Used for agent input. */
export function resolveProblem(input: string): DentalProblem | undefined {
  const s = input.trim().toLowerCase();
  return (
    PROBLEMS_BY_ID.get(s) ??
    DENTAL_PROBLEMS.find((p) => p.name.toLowerCase() === s) ??
    DENTAL_PROBLEMS.find((p) => p.id === s.replace(/\s+/g, "-"))
  );
}
