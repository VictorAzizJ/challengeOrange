export type ThinkinBoutYouThoughtType =
  | "confession"
  | "message"
  | "distance"
  | "memory"
  | "nostalgia"
  | "loop"
  | "ambient";

export interface ThinkinBoutYouHotspotPosition {
  left: string;
  top: string;
  width: string;
  height: string;
}

export interface ThinkinBoutYouHotspot {
  id: string;
  label: string;
  type: ThinkinBoutYouThoughtType;
  position: ThinkinBoutYouHotspotPosition;
  thoughts: string[];
}

export const tornadoHotspot: ThinkinBoutYouHotspot = {
  id: "tornado",
  label: "Touch the weather",
  type: "confession",
  position: { left: "40%", top: "13%", width: "28%", height: "73%" },
  thoughts: [
    "I kept pretending it was weather, but it was you.",
    "The storm was easier to name than the longing.",
    "Some feelings do not disappear. They learn how to orbit.",
  ],
};

/** @deprecated Use tornadoHotspot. Kept for any legacy imports. */
export const thinkinBoutYouHotspots: ThinkinBoutYouHotspot[] = [tornadoHotspot];
