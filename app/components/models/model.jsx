import React, { useMemo } from "react";
import * as THREE from 'three'
import { useVideoTexture, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
// Add basic shaders (place these outside your component)
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    gl_FragColor = tex;
  }
`;

export default function Model() {
  const src = "https://follow.art/uploads/fa_homepage_comp.mp4";
  const texture = useVideoTexture(src);

  const shaderArgs = useMemo(() => ({
    uniforms: {
      uTexture: { value: texture },
      uScroll: { value: 0 },
    },
    vertexShader,   // Must be provided
    fragmentShader, // Must be provided
  }), [texture]);

  return (
    <mesh>
      <planeGeometry args={[5, 5, 50, 50]} />
      {/* 1. Wrap shaderArgs in an array [] */}
      {/* 2. Remove the red meshBasicMaterial */}
      <shaderMaterial args={[shaderArgs]} side={THREE.DoubleSide} />
    </mesh>
  );
}