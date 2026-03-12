import {Composition} from 'remotion';
import {DermaVideo} from './DermaVideo';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="DermaVideo"
				component={DermaVideo}
				durationInFrames={150}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
