import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
	Easing,
} from 'remotion';
import {SkinTexture} from './components/SkinTexture';
import {RashSpots} from './components/RashSpots';
import {CreamApplication} from './components/CreamApplication';
import {ClinicalLighting} from './components/ClinicalLighting';

/**
 * DERMA VIDEO — Extreme close-up macro visualization
 *
 * Timeline (18s @ 30fps = 540 frames):
 *   0–90   (0–3s)   : Rash visible, cream begins application
 *   90–180 (3–6s)   : Cream fully applied, starts absorbing
 *   180–480 (6–16s) : Time-lapse healing — spots fade, skin normalizes
 *   480–540 (16–18s): Final clear, healthy skin hold
 */
export const DermaVideo: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	// ── Cream application progress (0→1 over frames 0–210) ──
	const creamProgress = interpolate(frame, [0, 60, 210], [0, 0.35, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.inOut(Easing.ease),
	});

	// ── Healing progress (0→1 over frames 120–500) ──
	// Healing starts while cream is still absorbing — seamless transition
	const healProgress = interpolate(frame, [120, 500], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.inOut(Easing.cubic),
	});

	// ── Subtle camera drift — organic "breathing" micro-movement ──
	const driftX = Math.sin(frame * 0.008) * 3;
	const driftY = Math.cos(frame * 0.006) * 2;
	const driftScale = 1.02 + Math.sin(frame * 0.004) * 0.005;

	return (
		<AbsoluteFill style={{backgroundColor: '#1a1512', overflow: 'hidden'}}>
			{/* Macro "lens" container with subtle drift */}
			<AbsoluteFill
				style={{
					transform: `translate(${driftX}px, ${driftY}px) scale(${driftScale})`,
					willChange: 'transform',
				}}
			>
				{/* Layer 1: Base skin texture */}
				<SkinTexture />

				{/* Layer 2: Lupus rash spots — fade with healing */}
				<RashSpots healProgress={healProgress} />

				{/* Layer 3: Cream application — appears then absorbs */}
				<CreamApplication progress={creamProgress} />

				{/* Layer 4: Clinical lighting overlay */}
				<ClinicalLighting />
			</AbsoluteFill>

			{/* Depth-of-field edge softening — simulates macro lens bokeh */}
			<AbsoluteFill
				style={{
					boxShadow: 'inset 0 0 150px 60px rgba(26, 21, 18, 0.4)',
					pointerEvents: 'none',
				}}
			/>

			{/* Film grain — very subtle for medical realism */}
			<svg width="0" height="0" style={{position: 'absolute'}}>
				<defs>
					<filter id="filmGrain">
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.9"
							numOctaves={3}
							seed={frame}
							stitchTiles="stitch"
						/>
						<feColorMatrix type="saturate" values="0" />
					</filter>
				</defs>
			</svg>
			<AbsoluteFill
				style={{
					filter: 'url(#filmGrain)',
					opacity: 0.03,
					mixBlendMode: 'overlay',
					pointerEvents: 'none',
				}}
			/>
		</AbsoluteFill>
	);
};
