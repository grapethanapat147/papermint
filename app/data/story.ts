import type { Accent, PhotoFilter, StoryKind, Tone } from "../types";

export const kinds: Array<{ id: StoryKind; label: string; icon: string; prompt: string }> = [
  // Listed first for the year-end season: one receipt about two people, partner or best friend.
  { id: "us", label: "Our Year", icon: "∞", prompt: "Us, this year" },
  { id: "friendship", label: "Our Friendship", icon: "♡", prompt: "Mook & Ploy" },
  { id: "month", label: "My Month", icon: "◷", prompt: "August was a beautiful mess" },
  { id: "trip", label: "Our Trip", icon: "⌁", prompt: "Chiang Mai with the best people" },
  { id: "work", label: "Work Survival", icon: "⌘", prompt: "Launch week, somehow survived" },
  { id: "era", label: "My Current Era", icon: "✦", prompt: "Learning to choose myself" },
  { id: "year", label: "My Year", icon: "◴", prompt: "This year, all of it" },
];

/** What "＋ Add" puts on the receipt before the person types anything. */
export const newLine = { label: "A new memory", quantity: "× +1" };

export const storyLines: Record<StoryKind, Record<Tone, Array<[string, string]>>> = {
  us: {
    warm: [["Photos of us I kept", "× 214"], ["Meals we shared", "× 96"], ["Inside jokes added", "× 12"], ["Days I was glad it was you", "× ALL"]],
    funny: [["Anything is fine dinners", "× 148"], ["Shows we never finished", "× 9"], ["Photos you made me retake", "× 63"], ["Arguments won by me", "× 0"]],
    honest: [["Hard days you sat with me", "× 7"], ["Apologies that meant it", "× 5"], ["Things we figured out", "× 11"], ["Times we chose us again", "× EVERY TIME"]],
  },
  friendship: {
    warm: [["Late-night calls", "× 47"], ["Times you showed up", "× ∞"], ["Tiny things you remembered", "× 28"], ["Years of choosing each other", "× MORE"]],
    funny: [["Plans we cancelled", "× 12"], ["Bad jokes that still worked", "× 999"], ["Screenshots without context", "× 84"], ["Meals we said we'd split", "× NEVER"]],
    honest: [["Hard truths said gently", "× 9"], ["Silences that felt safe", "× 31"], ["Arguments we came back from", "× 4"], ["Reasons I still call you", "× ALL"]],
  },
  month: {
    warm: [["Small wins I almost missed", "× 11"], ["Slow mornings", "× 7"], ["People who made it lighter", "× 5"], ["Proof I kept going", "× DAILY"]],
    funny: [["Tabs left open", "× 63"], ["I deserve a treat moments", "× 19"], ["Plans moved to next week", "× 8"], ["Main character minutes", "× 404"]],
    honest: [["Days I felt behind", "× 6"], ["Boundaries I finally kept", "× 3"], ["Things I outgrew", "× 4"], ["Courage nobody saw", "× ENOUGH"]],
  },
  trip: {
    warm: [["New roads taken", "× 14"], ["Golden-hour stops", "× 6"], ["Meals worth remembering", "× 9"], ["Stories brought home", "× FOREVER"]],
    funny: [["Wrong turns that became lore", "× 5"], ["Photos nobody can post", "× 38"], ["Where should we eat debates", "× 17"], ["Actual itinerary followed", "× 0"]],
    honest: [["Moments we felt free", "× 8"], ["Things the road taught us", "× 5"], ["Quiet views shared", "× 12"], ["Distance from the old us", "× FAR"]],
  },
  work: {
    warm: [["Tiny progress made", "× 23"], ["Teammates who had my back", "× 4"], ["Ideas worth protecting", "× 7"], ["Reasons to keep building", "× MANY"]],
    funny: [["Meetings that could be texts", "× 11"], ["Coffee-based decisions", "× 27"], ["Final_v8_REAL files", "× 16"], ["Times we said quick sync", "× TOO MANY"]],
    honest: [["Things I carried quietly", "× 6"], ["No's I needed to say", "× 3"], ["Work I'm genuinely proud of", "× 5"], ["Energy left in the tank", "× 2%"]],
  },
  era: {
    warm: [["Soft choices made", "× 8"], ["Things that feel like home", "× 12"], ["Versions of me welcomed", "× 4"], ["Hope currently in stock", "× PLENTY"]],
    funny: [["Personality rebrands", "× 3"], ["New hobbies hyperfixated", "× 7"], ["Signs from the universe", "× 22"], ["Explanations I owe", "× 0"]],
    honest: [["Old patterns noticed", "× 9"], ["People-pleasing returned", "× 2"], ["Times I chose myself", "× 6"], ["Becoming who I needed", "× NOW"]],
  },
  year: {
    warm: [["Months that flew by", "× 12"], ["New places, new people", "× 26"], ["Plans that changed", "× MANY"], ["Moments I'd do again", "× ALL"]],
    funny: [["Resolutions actually kept", "× 0"], ["Times I said next year", "× 47"], ["Group chats muted", "× 9"], ["Main character months", "× 12"]],
    honest: [["Things I let go of", "× 5"], ["Hard days I got through", "× 41"], ["People I'm grateful for", "× 8"], ["Who I'm becoming", "× MORE"]],
  },
};

export const totals: Record<Tone, string[]> = {
  warm: ["Still adding up.", "Worth every moment.", "More than I can count."],
  funny: ["Emotionally over budget.", "No refunds, obviously.", "Somehow still iconic."],
  honest: ["It mattered anyway.", "Not perfect. Still mine.", "Paid in becoming."],
};

export const accentHex: Record<Accent, string> = { coral: "#c05940", sage: "#477c69", ink: "#292b27", mustard: "#c08a2c", lavender: "#7663a5", blue: "#3e6f91" };
export const stickerAssets = [
  { symbol: "♡", label: "Heart" }, { symbol: "✦", label: "Spark" }, { symbol: "✿", label: "Flower" }, { symbol: "☻", label: "Smile" },
  { symbol: "OURS", label: "Ours" }, { symbol: "+ YOU", label: "You" }, { symbol: "GOOD DAY", label: "Good day" }, { symbol: "PAID", label: "Paid" },
];
export const photoFilters: Array<{ id: PhotoFilter; label: string; css: string }> = [
  { id: "original", label: "Original", css: "" },
  { id: "warm", label: "Warm", css: "sepia(.18) saturate(1.14) hue-rotate(-8deg)" },
  { id: "film", label: "Film", css: "sepia(.22) contrast(1.08) saturate(.86)" },
  { id: "mono", label: "B&W", css: "grayscale(1) contrast(1.08)" },
  { id: "dream", label: "Dream", css: "brightness(1.06) saturate(1.22) contrast(.94)" },
];

/**
 * Fixed copy printed on every receipt. Kept here so the on-screen receipt and
 * the PNG export cannot drift apart — they previously did: the note the user
 * writes was shown on screen and silently dropped from the export.
 */
export const receiptChrome = {
  brand: "PAPERMINT STORIES",
  issuedLabel: "ISSUED WITH FEELINGS",
  /** Only for receipts saved or shared before the date became editable; new ones start on the day they are made. */
  issuedOn: "24 AUG 2026",
  photoCaption: "THE MOMENT, AS IT FELT",
  totalLabel: "TOTAL",
  stamp: ["STILL", "ADDING", "UP"],
  disclaimer: "NOT A FINANCIAL DOCUMENT · JUST PROOF IT MATTERED",
  fallbackNote: "Not perfect. Still ours.",
  fallbackNames: "Your story",
} as const;

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** "03 NOV 2026" — spelled out by hand: locale short months vary ("Sept" in en-GB). */
export function formatIssued(date: Date): string {
  return `${String(date.getDate()).padStart(2, "0")} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}
