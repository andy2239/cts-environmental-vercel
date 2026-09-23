/* CATEGORY COLOURS - UNIFIED SYSTEM */
/* This file centralises all category colours to prevent inconsistency across pages */

export const categoryColors = {
  water: "#0891b2",      // Deep teal - water
  air: "#7dd3fc",        // Pale luminous sky - air (clearly lighter than water's teal)
  soil: "#a16207",       // Earth amber-brown - soil & land
  specialist: "#a78bfa", // Purple - for specialist services
} as const;

export type CategoryKey = keyof typeof categoryColors;
