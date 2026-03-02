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
    scrollTransition, 
    baseCurve = 5.0,
    cardWidth = 4,
    cardHeight = 6,
    followStrength = 0.15,
    rotation = [-0.2, -0.4, -0.2]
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
        const pRange = (p - 0.5) * 2; 

        
        const leftX = 0;
        const centerX = 0;
        const minY = 0;
        const maxY = 15;

        const exponent = 4;
        const pExp = (Math.pow(exponent, p) - 1) / (exponent - 1);
        const targetY = minY + (maxY - minY) * pExp;
        
        const targetX = 0 + (leftX - centerX) * (pRange * pRange);
        

        
        
        const baseScale = 1.0;

        const scaleMultiplier = 0.5 + p; 
        const targetScale = baseScale

        
        
        
        const rotationIntensity = Math.PI * 0.35; 
        const targetRotationX = rotation[0] + (p * rotationIntensity);

        
        const mX = ((state.pointer.x * viewport.width) / 2) * followStrength;
        const mY = ((state.pointer.y * viewport.height) / 2) * followStrength;

        
        
        meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX + mX, 0.05);
        meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY + mY, 0.05);

        
        meshRef.current.scale.setScalar(
            THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.05)
        );

        
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.05);

        
        const currentCurve = baseCurve - (1.0 - Math.abs(pRange)) * (baseCurve - 2.0);
        materialRef.current.uniforms.uCurveValue.value = THREE.MathUtils.lerp(
            materialRef.current.uniforms.uCurveValue.value,
            currentCurve,
            0.05
        );
    });
    return (
        <mesh ref={meshRef} rotation={rotation}>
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
