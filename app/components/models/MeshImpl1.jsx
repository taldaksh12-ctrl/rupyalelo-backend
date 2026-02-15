"use client";
import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const vertexShader = `
  uniform float uCurveValue;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float distFromCenterY = abs(vUv.y - 0.5);
    float distFromCenterX = abs(vUv.x - 0.5);
    pos.z += pow(distFromCenterY, 2.0) * uCurveValue;
    pos.z += pow(distFromCenterX, 2.0) * (uCurveValue * 0.15);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  varying vec2 vUv;
  void main() {
    gl_FragColor = texture2D(uTexture, vUv);
  }
`;

export default function MeshImpl1({
  image,
  progressRef,
  scrollTransition, // Expected: { start: [x,y], end: [x,y] }
  baseCurve = 5.0,
  cardWidth = 5,
  cardHeight = 9,
  followStrength = 0.15,
  rotation = [-0.2, -0.4, -0.2],
  position = [0, 0, 0],
}) {
  const meshRef = useRef();
  const materialRef = useRef();
  const texture = useTexture(image);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uCurveValue: { value: baseCurve },
    }),
    [texture, baseCurve]
  );

  useFrame((state) => {
    if (!meshRef.current || !scrollTransition) return;

    const p = progressRef.current.value;
    const { start, end } = scrollTransition;

    // Linear Interpolation for X and Y based on progress (0 to 1)
    const targetX = start[0] + (end[0] - start[0]) * p;
    const targetY = start[1] + (end[1] - start[1]) * p;

    // Maintain curve logic
    const currentCurve = baseCurve - p * (baseCurve - 2.0);

    // Mouse drift calculation
    const mX = ((state.pointer.x * viewport.width) / 2) * followStrength;
    const mY = ((state.pointer.y * viewport.height) / 2) * followStrength;

    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      targetX + mX,
      0.05
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY + mY,
      0.05
    );
    materialRef.current.uniforms.uCurveValue.value = THREE.MathUtils.lerp(
      materialRef.current.uniforms.uCurveValue.value,
      currentCurve,
      0.05
    );
  });

  return (
    <mesh ref={meshRef} rotation={rotation} position={position}>
      <planeGeometry args={[cardWidth, cardHeight, 100, 100]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
