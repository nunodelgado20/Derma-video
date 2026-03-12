import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {createRng, fbm} from '../utils/random';
import {
	HEALTHY_SKIN,
	HEALTHY_SKIN_SHADOW,
	HEALTHY_SKIN_HIGHLIGHT,
	PORE_DARK,
	colorToRgba,
	lerpColor,
	colorToRgb,
} from '../utils/skinColors';

interface Pore {
	x: number;
	y: number;
	size: number;
	depth: number;
	type: 'pore' | 'fineline' | 'microcrease';
	angle?: number;
	length?: number;
}

/**
 * Procedural skin texture layer.
 * Renders pores, fine lines, micro-creases, and subtle color variation.
 */
export const SkinTexture: React.FC = () => {
	const pores = useMemo(() => {
		const rng = createRng(42);
		const items: Pore[] = [];

		// Dense pore field — ~3000 pores for macro close-up realism
		for (let i = 0; i < 3000; i++) {
			items.push({
				x: rng() * 1920,
				y: rng() * 1080,
				size: 1.2 + rng() * 2.8,
				depth: 0.15 + rng() * 0.45,
				type: 'pore',
			});
		}

		// Fine lines — subtle creases across the skin
		for (let i = 0; i < 200; i++) {
			items.push({
				x: rng() * 1920,
				y: rng() * 1080,
				size: 0.4 + rng() * 0.6,
				depth: 0.08 + rng() * 0.2,
				type: 'fineline',
				angle: rng() * Math.PI,
				length: 8 + rng() * 30,
			});
		}

		// Micro-creases — larger, fainter texture lines
		for (let i = 0; i < 80; i++) {
			items.push({
				x: rng() * 1920,
				y: rng() * 1080,
				size: 0.3 + rng() * 0.4,
				depth: 0.04 + rng() * 0.1,
				type: 'microcrease',
				angle: rng() * Math.PI,
				length: 30 + rng() * 80,
			});
		}

		return items;
	}, []);

	// Generate subtle color variation patches using noise
	const colorPatches = useMemo(() => {
		const patches: {x: number; y: number; color: string; size: number}[] = [];
		const rng = createRng(99);

		for (let i = 0; i < 60; i++) {
			const x = rng() * 1920;
			const y = rng() * 1080;
			const noiseVal = fbm(x / 400, y / 400, 77, 3);
			const color = lerpColor(
				HEALTHY_SKIN_SHADOW,
				HEALTHY_SKIN_HIGHLIGHT,
				noiseVal,
			);
			patches.push({
				x,
				y,
				color: colorToRgba(color, 0.15 + rng() * 0.15),
				size: 80 + rng() * 200,
			});
		}

		return patches;
	}, []);

	return (
		<AbsoluteFill>
			{/* Base skin gradient — subtle warm variation */}
			<AbsoluteFill
				style={{
					background: `
						radial-gradient(ellipse at 30% 40%, ${colorToRgb(HEALTHY_SKIN_HIGHLIGHT)} 0%, transparent 50%),
						radial-gradient(ellipse at 70% 60%, ${colorToRgb(HEALTHY_SKIN_SHADOW)} 0%, transparent 50%),
						radial-gradient(ellipse at 50% 50%, ${colorToRgb(HEALTHY_SKIN)} 0%, ${colorToRgb(HEALTHY_SKIN_SHADOW)} 100%)
					`,
				}}
			/>

			{/* Color variation patches */}
			{colorPatches.map((patch, i) => (
				<div
					key={`patch-${i}`}
					style={{
						position: 'absolute',
						left: patch.x - patch.size / 2,
						top: patch.y - patch.size / 2,
						width: patch.size,
						height: patch.size,
						borderRadius: '50%',
						background: patch.color,
						filter: 'blur(30px)',
					}}
				/>
			))}

			{/* SVG layer for pores, fine lines, micro-creases */}
			<svg
				width={1920}
				height={1080}
				style={{position: 'absolute', top: 0, left: 0}}
			>
				{pores.map((p, i) => {
					if (p.type === 'pore') {
						return (
							<circle
								key={`pore-${i}`}
								cx={p.x}
								cy={p.y}
								r={p.size}
								fill={colorToRgba(PORE_DARK, p.depth)}
							/>
						);
					}
					if (p.type === 'fineline' || p.type === 'microcrease') {
						const dx = Math.cos(p.angle!) * (p.length! / 2);
						const dy = Math.sin(p.angle!) * (p.length! / 2);
						return (
							<line
								key={`line-${i}`}
								x1={p.x - dx}
								y1={p.y - dy}
								x2={p.x + dx}
								y2={p.y + dy}
								stroke={colorToRgba(PORE_DARK, p.depth)}
								strokeWidth={p.size}
								strokeLinecap="round"
							/>
						);
					}
					return null;
				})}
			</svg>

			{/* Subtle peach-fuzz texture overlay via noise filter */}
			<svg width="0" height="0" style={{position: 'absolute'}}>
				<defs>
					<filter id="skinNoise">
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.65"
							numOctaves={4}
							stitchTiles="stitch"
							result="noise"
						/>
						<feColorMatrix
							in="noise"
							type="saturate"
							values="0"
							result="grayNoise"
						/>
						<feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" />
					</filter>
				</defs>
			</svg>
			<AbsoluteFill
				style={{
					filter: 'url(#skinNoise)',
					opacity: 0.25,
					mixBlendMode: 'overlay',
				}}
			/>
		</AbsoluteFill>
	);
};
