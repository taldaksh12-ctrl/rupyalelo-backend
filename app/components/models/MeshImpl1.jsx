"use client";
import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// --- VERTEX SHADER ---
const vertexShader = `
  uniform float uCurveValue;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Inverted Paper Bend (Concave)
    float distFromCenterY = abs(vUv.y - 0.5);
    float distFromCenterX = abs(vUv.x - 0.5);
    
    pos.z += pow(distFromCenterY, 2.0) * uCurveValue;
    pos.z += pow(distFromCenterX, 2.0) * (uCurveValue * 0.15);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// --- FRAGMENT SHADER ---
const fragmentShader = `
  uniform sampler2D uTexture;
  varying vec2 vUv;

  void main() {
    vec4 color = texture2D(uTexture, vUv);
    gl_FragColor = color;
  }
`;

// --- UPDATED DIAGONAL SCROLL LOGIC ---
const defaultScrollTransform = (scrollY, baseCurve) => {
  const scrollDecay = Math.exp(-scrollY * 0.9);

  return {
    // Starts at -2.5 (Left) and moves to +2.5 (Right) + 5.0 * (1.0 - scrollDecay),
    x: -2.5 + 5.0 * (1.0 - scrollDecay),
    // Starts at -2.5 (Bottom) and moves to +2.5 (Top)
    y: 0 + 5.0 * (1.0 - scrollDecay),
    // Flattens out but strictly stops at 2.0 so it never goes completely flat
    curve: baseCurve,
  };
};

export default function MeshImpl1({
  image,
  baseCurve = 3.0, // INCREASED: Starts with a much deeper bend
  cardWidth = 3.5,
  cardHeight = 5.0,
  followStrength = 0.5,
  scrollTransform = defaultScrollTransform,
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
    if (!materialRef.current || !meshRef.current) return;

    // 1. SCROLL TRAJECTORY & CURVE
    const scrollY = window.scrollY;
    const {
      x: scrollX,
      y: scrollYTarget,
      curve: targetCurve,
    } = scrollTransform(scrollY, baseCurve);

    // 2. MOUSE FOLLOW MATH (Mapped to screen size)
    const mouseOffsetX =
      ((state.pointer.x * viewport.width) / 2) * followStrength;
    const mouseOffsetY =
      ((state.pointer.y * viewport.height) / 2) * followStrength;

    // Combine scroll targets with the mouse offset
    const targetX = scrollX + mouseOffsetX;
    const targetY = scrollYTarget + mouseOffsetY;

    // Smoothly Lerp physical position
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      targetX,
      0.05
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      0.05
    );

    // Smoothly Lerp Curve
    materialRef.current.uniforms.uCurveValue.value = THREE.MathUtils.lerp(
      materialRef.current.uniforms.uCurveValue.value,
      targetCurve,
      0.05
    );

    // NOTE: Parallax rotation logic was intentionally removed here
    // to lock the direction of the mesh!
  });

  return (
    <mesh ref={meshRef} rotation={[-0.2, -0.35, -0.5]}>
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
