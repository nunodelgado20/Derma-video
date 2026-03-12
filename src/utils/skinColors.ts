/** Color utilities for photorealistic skin rendering */

export interface SkinColor {
	r: number;
	g: number;
	b: number;
}

/** Healthy skin base tones (light-medium Caucasian skin) */
export const HEALTHY_SKIN: SkinColor = {r: 225, g: 195, b: 172};
export const HEALTHY_SKIN_SHADOW: SkinColor = {r: 205, g: 175, b: 155};
export const HEALTHY_SKIN_HIGHLIGHT: SkinColor = {r: 240, g: 215, b: 195};

/** Mild lupus rash coloring — faint pink */
export const RASH_MILD: SkinColor = {r: 235, g: 160, b: 155};
export const RASH_CENTER: SkinColor = {r: 240, g: 145, b: 140};

/** Pore / micro-detail colors */
export const PORE_DARK: SkinColor = {r: 190, g: 160, b: 140};
export const PORE_LIGHT: SkinColor = {r: 235, g: 210, b: 190};

/** Healing cream color */
export const CREAM_WHITE: SkinColor = {r: 252, g: 250, b: 245};

export function colorToRgb(c: SkinColor): string {
	return `rgb(${c.r}, ${c.g}, ${c.b})`;
}

export function colorToRgba(c: SkinColor, a: number): string {
	return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;
}

export function lerpColor(a: SkinColor, b: SkinColor, t: number): SkinColor {
	const ct = Math.max(0, Math.min(1, t));
	return {
		r: Math.round(a.r + (b.r - a.r) * ct),
		g: Math.round(a.g + (b.g - a.g) * ct),
		b: Math.round(a.b + (b.b - a.b) * ct),
	};
}
