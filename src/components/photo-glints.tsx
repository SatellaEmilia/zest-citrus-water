'use client';

import { Canvas } from '@react-three/fiber';
import { Component, type ReactNode } from 'react';

const positions = new Float32Array([
  -.73, .56, 0,
  .67, .63, 0,
  -.61, -.32, 0,
  .73, -.27, 0,
  -.43, .75, 0,
]);

const sizes = new Float32Array([20, 13, 12, 17, 7]);

const vertexShader = `
  attribute float size;
  void main() {
    gl_Position = vec4(position, 1.0);
    gl_PointSize = size;
  }
`;

const fragmentShader = `
  void main() {
    vec2 fromCenter = abs(gl_PointCoord - 0.5) * 2.0;
    float rays = sqrt(fromCenter.x) + sqrt(fromCenter.y);
    gl_FragColor = vec4(0.95, 1.0, 0.98, 0.8 * (1.0 - smoothstep(0.62, 1.03, rays)));
  }
`;

class GlintBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function PhotoGlints() {
  return (
    <div className="stage-glints" aria-hidden="true">
      <GlintBoundary>
        <Canvas dpr={1} frameloop="demand" gl={{ alpha: true, antialias: false }}>
          <points frustumCulled={false}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[positions, 3]} />
              <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
            </bufferGeometry>
            <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} transparent depthWrite={false} />
          </points>
        </Canvas>
      </GlintBoundary>
    </div>
  );
}
