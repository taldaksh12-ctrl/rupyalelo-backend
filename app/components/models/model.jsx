import React, { useMemo, useRef } from "react";
import * as THREE from 'three';
import { useVideoTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function Model({ scrollProgress }) {
  const src = "https://follow.art/uploads/fa_homepage_comp.mp4";
  const texture = useVideoTexture(src);
  const meshRef = useRef();
  const materialRef = useRef();

  const shaderArgs = useMemo(() => ({
    uniforms: {
      uTexture: { value: texture },
      uProgress: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      uniform float uProgress;
      void main() {
        vUv = uv;
        vec3 pos = position;

        // Map the plane onto an arc to create a folding effect without
        // stretching the texture. Interpolate with the original position
        // so at uProgress=0 the plane remains flat (no collapse).
        float H = 7.0; // geometry height (matches planeGeometry)
        float p = clamp(uProgress, 0.0, 1.0);
        float thetaMax = p * 3.1415926; // up to PI (180deg)
        float eps = 0.0001;

        float bentY;
        float bentZ;
        // if (thetaMax < eps) {
        //   // avoid huge radius when thetaMax is ~0
        //   bentY = pos.y;
        //   bentZ = 0.0;
        // } else {
          float radius = H / thetaMax;
          float a = (pos.y / H) * thetaMax;
          bentY = sin(a) * radius;
          bentZ = (1.0 - cos(a)) * radius;
        // }

        pos.y = mix(pos.y, bentY, p);
        pos.z = pos.z + mix(0.0, bentZ, p);

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 vUv;
      uniform sampler2D uTexture;
      void main() {
        gl_FragColor = texture2D(uTexture, vUv);
      }
    `,
  }), [texture]);

  useFrame(() => {
    const value = scrollProgress?.current ?? (typeof scrollProgress === 'number' ? scrollProgress : 0);
    if (materialRef.current && materialRef.current.uniforms) {
      materialRef.current.uniforms.uProgress.value = value;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[5, 7, 100, 100]} />
      <shaderMaterial
        ref={materialRef}
        args={[shaderArgs]}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}