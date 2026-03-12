import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {createRng} from '../utils/random';
import {CREAM_WHITE, colorToRgba} from '../utils/skinColors';

interface CreamBlob {
	x: number;
	y: number;
	width: number;
	height: number;
	rotation: number;
	/** Staggered appearance timing (0-1) */
	appearAt: number;
	borderRadius: string;
}

interface CreamApplicationProps {
	/** 0 = no cream visible, 0→0.4 = cream appears, 0.4→1 = cream absorbs */
	progress: number;
}

/**
 * Simulates a smooth white healing cream being gently applied and absorbed.
 * The cream appears as soft, organic blobs that spread slightly and then
 * fade into the skin (absorption).
 */
export const CreamApplication: React.FC<CreamApplicationProps> = ({
	progress,
}) => {
	const blobs = useMemo(() => {
		const rng = createRng(7777);
		const items: CreamBlob[] = [];

		// Main cream application swath — organic spreading shapes
		for (let i = 0; i < 14; i++) {
			const angle = rng() * Math.PI * 2;
			const dist = rng() * 300;
			items.push({
				x: 960 + Math.cos(angle) * dist * 1.2,
				y: 540 + Math.sin(angle) * dist * 0.8,
				width: 100 + rng() * 200,
				height: 60 + rng() * 120,
				rotation: rng() * 360,
				appearAt: rng() * 0.25,
				borderRadius: `${40 + rng() * 20}% ${45 + rng() * 20}% ${40 + rng() * 25}% ${50 + rng() * 15}%`,
			});
		}

		// Thinner spread tendrils
		for (let i = 0; i < 20; i++) {
			const angle = rng() * Math.PI * 2;
			const dist = 100 + rng() * 450;
			items.push({
				x: 960 + Math.cos(angle) * dist,
				y: 540 + Math.sin(angle) * dist * 0.7,
				width: 40 + rng() * 100,
				height: 20 + rng() * 50,
				rotation: rng() * 360,
				appearAt: 0.05 + rng() * 0.3,
				borderRadius: `${35 + rng() * 25}% ${40 + rng() * 25}% ${45 + rng() * 20}% ${35 + rng() * 20}%`,
			});
		}

		return items;
	}, []);

	if (progress <= 0) return null;

	return (
		<AbsoluteFill>
			{blobs.map((blob, i) => {
				// Stagger appearance
				const appearProgress = interpolate(
					progress,
					[blob.appearAt, blob.appearAt + 0.2],
					[0, 1],
					{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
				);

				// Absorption starts after appearance, full fade by end
				const absorbProgress = interpolate(
					progress,
					[0.35, 0.95],
					[0, 1],
					{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
				);

				const opacity =
					appearProgress * (1 - absorbProgress) * (i < 14 ? 0.85 : 0.55);

				if (opacity < 0.01) return null;

				// Slight spreading as cream is rubbed in
				const spread = 1 + appearProgress * 0.15;
				// Cream flattens as it absorbs
				const flatten = 1 - absorbProgress * 0.3;

				return (
					<div
						key={`cream-${i}`}
						style={{
							position: 'absolute',
							left: blob.x - (blob.width * spread) / 2,
							top: blob.y - (blob.height * spread * flatten) / 2,
							width: blob.width * spread,
							height: blob.height * spread * flatten,
							borderRadius: blob.borderRadius,
							transform: `rotate(${blob.rotation}deg)`,
							background: `radial-gradient(
								ellipse at 45% 40%,
								${colorToRgba(CREAM_WHITE, opacity)} 0%,
								${colorToRgba(CREAM_WHITE, opacity * 0.8)} 40%,
								${colorToRgba(CREAM_WHITE, opacity * 0.4)} 70%,
								transparent 100%
							)`,
							filter: `blur(${6 + absorbProgress * 12}px)`,
						}}
					/>
				);
			})}

			{/* Sheen / gloss from cream — catches light */}
			{progress > 0.05 && progress < 0.8 && (
				<AbsoluteFill
					style={{
						background: `radial-gradient(
							ellipse at 45% 42%,
							${colorToRgba({r: 255, g: 255, b: 255}, 0.06 * Math.min(1, progress * 4) * (1 - interpolate(progress, [0.4, 0.8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})))} 0%,
							transparent 35%
						)`,
					}}
				/>
			)}
		</AbsoluteFill>
	);
};
