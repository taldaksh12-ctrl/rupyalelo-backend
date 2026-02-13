import React, { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { useVideoTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";

export default function Model({ scrollProgress }) {
  const src = "https://follow.art/uploads/fa_homepage_comp.mp4";
  const texture = useVideoTexture(src);

  const meshRef = useRef();
  const materialRef = useRef();
  const { camera, raycaster } = useThree();

  // Mouse tracking
  const mouseNDC = useRef(new THREE.Vector2(0, 0));
  const plane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
    []
  );
  const intersectPoint = new THREE.Vector3();

  // Settings
  const PROXIMITY_RADIUS = 3.0;
  const MAGNET_STRENGTH = 0.5; // Lowered slightly for smoother control

  useEffect(() => {
    const handleMouseMove = (event) => {
      mouseNDC.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseNDC.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const shaderArgs = useMemo(() => {
    return {
      uniforms: {
        uTexture: { value: texture },
        uProgress: { value: 0.0 },
        uBendStrength: { value: 2.0 },
        uMouseLocal: { value: new THREE.Vector3(100, 100, 0) }, // Start far away
        uMagnetRadius: { value: PROXIMITY_RADIUS },
        uMagnetStrength: { value: MAGNET_STRENGTH },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uProgress;
        uniform float uBendStrength;
        uniform vec3 uMouseLocal;
        uniform float uMagnetRadius;
        uniform float uMagnetStrength;

        // --- ROTATION MATRICES ---
        mat4 rotateX(float angle) {
          float s = sin(angle);
          float c = cos(angle);
          return mat4(
            1.0, 0.0, 0.0, 0.0,
            0.0, c,   -s,  0.0,
            0.0, s,    c,   0.0,
            0.0, 0.0, 0.0, 1.0
          );
        }

        mat4 rotateZ(float angle) {
          float s = sin(angle);
          float c = cos(angle);
          return mat4(
            c,  -s,  0.0, 0.0,
            s,   c,  0.0, 0.0,
            0.0, 0.0, 1.0, 0.0,
            0.0, 0.0, 0.0, 1.0
          );
        }

        void main() {
          vUv = uv;
          vec3 pos = position;

          // --- 1. MAGNET EFFECT ---
          float dist = distance(pos.xy, uMouseLocal.xy);
          float influence = smoothstep(uMagnetRadius, 0.0, dist);
          vec3 dir = uMouseLocal - pos;
          vec3 move = dir * influence * uMagnetStrength;
          pos.x += move.x;
          pos.y += move.y;
          pos.z += move.z * 0.5; 

          // --- 2. SCALE ANIMATION ---
          float currentScale = mix(0.4, 1.0, uProgress);
          pos *= currentScale;

          // --- 3. BEND LOGIC ---
          float H = 7.0 * currentScale; 
          float midProgress = sin(uProgress * 3.14159);
          float bend = midProgress * uBendStrength;

          if (abs(bend) > 0.01) {
             float radius = H / bend;
             float theta = pos.y / radius;
             pos.y = sin(theta) * radius;
             pos.z = -1.0 * (1.0 - cos(theta)) * radius; 
          }

          // --- 4. TILT & ROTATE LOGIC (Updated) ---
          
          // X-Axis: Start flipped (PI) + tilted back a bit (0.5 rad) -> End 0
          float startRotX = 3.14159 + 0.5; 
          float rotX = mix(startRotX, 0.0, uProgress);

          // Z-Axis: Start tilted sideways (-0.3 rad / ~17 degrees) -> End 0
          float startRotZ = -0.3;
          float rotZ = mix(startRotZ, 0.0, uProgress);

          // Combine Rotations: First tilt Z, then flip X
          mat4 combinedRotation = rotateX(rotX) * rotateZ(rotZ);
          
          vec4 worldPos = combinedRotation * vec4(pos, 1.0);

          // --- 5. TRAJECTORY ---
          // Push Z slightly towards camera during the flip
          worldPos.z += midProgress * 1.5;

          gl_Position = projectionMatrix * modelViewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        precision mediump float;
        varying vec2 vUv;
        uniform sampler2D uTexture;

        void main() {
          vec4 color = texture2D(uTexture, vUv);
          gl_FragColor = color;
        }
      `,
    };
  }, [texture]);

  useFrame(() => {
    if (materialRef.current && meshRef.current) {
      // 1. Sync Scroll
      const val = scrollProgress.current || 0;
      materialRef.current.uniforms.uProgress.value = Math.max(
        0,
        Math.min(1, val)
      );

      // 2. Raycasting (Magnet Logic)
      raycaster.setFromCamera(mouseNDC.current, camera);

      // Infinite plane logic for consistent mouse tracking
      const normal = new THREE.Vector3(0, 0, 1).applyQuaternion(
        meshRef.current.quaternion
      );
      const coplanarPoint = meshRef.current.position;
      plane.setFromNormalAndCoplanarPoint(normal, coplanarPoint);

      raycaster.ray.intersectPlane(plane, intersectPoint);

      if (intersectPoint) {
        meshRef.current.worldToLocal(intersectPoint);
        materialRef.current.uniforms.uMouseLocal.value.copy(intersectPoint);
      }
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[5, 7, 128, 128]} />
      <shaderMaterial
        ref={materialRef}
        args={[shaderArgs]}
        side={THREE.DoubleSide}
        transparent={true}
      />
    </mesh>
  );
}
