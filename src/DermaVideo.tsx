import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

export const DermaVideo: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	const opacity = Math.min(1, frame / 30);

	return (
		<AbsoluteFill
			style={{
				backgroundColor: '#0f172a',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<div
				style={{
					color: 'white',
					fontSize: 72,
					fontWeight: 'bold',
					opacity,
					fontFamily: 'sans-serif',
				}}
			>
				Derma Video
			</div>
			<div
				style={{
					color: '#94a3b8',
					fontSize: 24,
					marginTop: 16,
					opacity,
					fontFamily: 'sans-serif',
				}}
			>
				Frame {frame} / {durationInFrames}
			</div>
		</AbsoluteFill>
	);
};
