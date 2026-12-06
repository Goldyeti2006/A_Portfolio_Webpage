import { Canvas } from '@react-three/fiber';
import EyeballModel from './EyeballModel';

export default function EyeCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 4] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <EyeballModel />
    </Canvas>
  );
}
