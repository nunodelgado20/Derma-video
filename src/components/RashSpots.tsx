import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {createRng} from '../utils/random';
import {RASH_MILD, RASH_CENTER, colorToRgba, lerpColor} from '../utils/skinColors';

interface RashSpot {
	x: number;
	y: number;
	radiusOuter: number;
	radiusInner: number;
	intensity: number;
	/** Each spot heals at a slightly different rate */
	healOffset: number;
}

interface RashSpotsProps {
	/** 0 = full rash, 1 = fully healed */
	healProgress: number;
}

/**
 * Renders the mild cutaneous lupus rash as faint pink patches
 * that fade with healProgress.
 */
export const RashSpots: React.FC<RashSpotsProps> = ({healProgress}) => {
	const frame = useCurrentFrame();

	const spots = useMemo(() => {
		const rng = createRng(2024);
		const items: RashSpot[] = [];

		// Primary rash cluster — center-weighted distribution
		for (let i = 0; i < 12; i++) {
			const angle = rng() * Math.PI * 2;
			const dist = 100 + rng() * 350;
			items.push({
				x: 960 + Math.cos(angle) * dist * (0.6 + rng() * 0.8),
				y: 540 + Math.sin(angle) * dist * (0.5 + rng() * 0.6),
				radiusOuter: 60 + rng() * 120,
				radiusInner: 20 + rng() * 50,
				intensity: 0.35 + rng() * 0.35,
				healOffset: rng() * 0.25,
			});
		}

		// Scattered smaller satellite spots
		for (let i = 0; i < 20; i++) {
			items.push({
				x: 200 + rng() * 1520,
				y: 150 + rng() * 780,
				radiusOuter: 25 + rng() * 55,
				radiusInner: 8 + rng() * 20,
				intensity: 0.2 + rng() * 0.3,
				healOffset: rng() * 0.35,
			});
		}

		// Tiny pinpoint lesions
		for (let i = 0; i < 30; i++) {
			items.push({
				x: 100 + rng() * 1720,
				y: 80 + rng() * 920,
				radiusOuter: 8 + rng() * 18,
				radiusInner: 3 + rng() * 8,
				intensity: 0.15 + rng() * 0.25,
				healOffset: rng() * 0.4,
			});
		}

		return items;
	}, []);

	return (
		<AbsoluteFill style={{mixBlendMode: 'multiply'}}>
			{spots.map((spot, i) => {
				// Each spot heals on its own schedule
				const spotHeal = Math.max(
					0,
					Math.min(1, (healProgress - spot.healOffset) / (1 - spot.healOffset)),
				);

				// Fade opacity and shrink radius as healing progresses
				const opacity = spot.intensity * (1 - spotHeal);
				const scale = 1 - spotHeal * 0.6;

				if (opacity < 0.01) return null;

				// Subtle breathing animation — very gentle pulsation
				const breathe =
					1 + Math.sin(frame * 0.03 + i * 0.7) * 0.015 * (1 - spotHeal);

				const outerR = spot.radiusOuter * scale * breathe;
				const innerR = spot.radiusInner * scale * breathe;

				const rashColor = lerpColor(
					RASH_MILD,
					RASH_CENTER,
					spot.intensity,
				);

				return (
					<div
						key={`rash-${i}`}
						style={{
							position: 'absolute',
							left: spot.x - outerR,
							top: spot.y - outerR,
							width: outerR * 2,
							height: outerR * 2,
							borderRadius: '50%',
							background: `
								radial-gradient(
									ellipse at 50% 50%,
									${colorToRgba(rashColor, opacity)} 0%,
									${colorToRgba(rashColor, opacity * 0.7)} ${(innerR / outerR) * 100}%,
									${colorToRgba(rashColor, opacity * 0.3)} 70%,
									transparent 100%
								)
							`,
							filter: `blur(${4 + spotHeal * 8}px)`,
						}}
					/>
				);
			})}

			{/* Overall redness wash — very subtle diffuse flush */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(
						ellipse at 50% 48%,
						${colorToRgba(RASH_MILD, 0.12 * (1 - healProgress))} 0%,
						${colorToRgba(RASH_MILD, 0.06 * (1 - healProgress))} 40%,
						transparent 70%
					)`,
					filter: 'blur(40px)',
				}}
			/>
		</AbsoluteFill>
	);
};
