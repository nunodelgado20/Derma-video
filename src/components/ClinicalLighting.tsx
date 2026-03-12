import React from 'react';
import {AbsoluteFill} from 'remotion';

/**
 * Soft, clinical, even lighting layer.
 * Simulates a ring-light / diffused medical illumination setup
 * that precisely highlights skin texture without harsh shadows.
 */
export const ClinicalLighting: React.FC = () => {
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{/* Primary soft key light — slightly warm, upper-left bias */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(
						ellipse at 40% 35%,
						rgba(255, 248, 240, 0.08) 0%,
						rgba(255, 248, 240, 0.04) 40%,
						transparent 70%
					)`,
				}}
			/>

			{/* Fill light — cool, lower-right to balance */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(
						ellipse at 65% 65%,
						rgba(240, 245, 255, 0.05) 0%,
						transparent 50%
					)`,
				}}
			/>

			{/* Vignette — very subtle darkening at edges for focus */}
			<AbsoluteFill
				style={{
					background: `radial-gradient(
						ellipse at 50% 50%,
						transparent 55%,
						rgba(0, 0, 0, 0.08) 100%
					)`,
				}}
			/>

			{/* Specular micro-highlights — simulates skin sheen under clinical light */}
			<AbsoluteFill
				style={{
					background: `
						radial-gradient(ellipse at 38% 32%, rgba(255,255,255,0.035) 0%, transparent 20%),
						radial-gradient(ellipse at 62% 45%, rgba(255,255,255,0.025) 0%, transparent 15%),
						radial-gradient(ellipse at 48% 58%, rgba(255,255,255,0.02) 0%, transparent 18%)
					`,
				}}
			/>
		</AbsoluteFill>
	);
};
