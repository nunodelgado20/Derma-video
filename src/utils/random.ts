/**
 * Seeded pseudo-random number generator (Mulberry32).
 * Deterministic: same seed always produces the same sequence.
 */
export function createRng(seed: number) {
	let s = seed | 0;
	return (): number => {
		s = (s + 0x6d2b79f5) | 0;
		let t = Math.imul(s ^ (s >>> 15), 1 | s);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * Simple 2D value noise for organic texture.
 * Returns a value between 0 and 1.
 */
export function valueNoise2D(
	x: number,
	y: number,
	seed: number,
	scale: number = 1,
): number {
	const sx = x * scale;
	const sy = y * scale;
	const ix = Math.floor(sx);
	const iy = Math.floor(sy);
	const fx = sx - ix;
	const fy = sy - iy;

	const smoothX = fx * fx * (3 - 2 * fx);
	const smoothY = fy * fy * (3 - 2 * fy);

	const hash = (px: number, py: number) => {
		const rng = createRng(px * 374761393 + py * 668265263 + seed);
		return rng();
	};

	const v00 = hash(ix, iy);
	const v10 = hash(ix + 1, iy);
	const v01 = hash(ix, iy + 1);
	const v11 = hash(ix + 1, iy + 1);

	const top = v00 + smoothX * (v10 - v00);
	const bot = v01 + smoothX * (v11 - v01);

	return top + smoothY * (bot - top);
}

/** Fractal Brownian Motion for richer noise */
export function fbm(
	x: number,
	y: number,
	seed: number,
	octaves: number = 4,
	lacunarity: number = 2,
	gain: number = 0.5,
): number {
	let value = 0;
	let amplitude = 1;
	let frequency = 1;
	let maxValue = 0;

	for (let i = 0; i < octaves; i++) {
		value += amplitude * valueNoise2D(x, y, seed + i * 1000, frequency);
		maxValue += amplitude;
		amplitude *= gain;
		frequency *= lacunarity;
	}

	return value / maxValue;
}
