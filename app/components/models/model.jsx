import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useVideoTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";

export default function Model({ scrollProgress, isHovered,url=`https://agrim-notice.s3.ap-south-1.amazonaws.com/images/SL_3)+Rupay+lelo(2.2).mp4` }) {
  const src = url;
  const texture = useVideoTexture(src);

  const meshRef = useRef();
  const materialRef = useRef();
  const { camera, raycaster } = useThree();

  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const intersectPoint = new THREE.Vector3();
  const worldNormal = new THREE.Vector3();
  const restPosition = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  const PROXIMITY_RADIUS = 2.5;
  const MAGNET_STRENGTH = 0.85;
  const EDGE_FALLOFF = 2;
  const SNAP_SPEED = 0.2;

  // 1. Separate Uniforms for better stability
  const uniforms = useMemo(() => ({
    uTexture: { value: texture },
    uProgress: { value: 0.0 },
    uBendStrength: { value: 2.0 },
    uMouseLocal: { value: new THREE.Vector3(0, 0, 0) },
    uMagnetRadius: { value: PROXIMITY_RADIUS },
    uMagnetStrength: { value: MAGNET_STRENGTH },
    uEdgeFalloff: { value: EDGE_FALLOFF },
    uHover: { value: 0.0 },
  }), [texture]);

  // 2. Separate Shaders
  const vertexShader = `
    varying vec2 vUv;
    uniform float uProgress;
    uniform float uBendStrength;
    uniform vec3 uMouseLocal;
    uniform float uMagnetRadius;
    uniform float uMagnetStrength;
    uniform float uEdgeFalloff;
    uniform float uHover;

    mat4 rotateX(float angle) {
      float s = sin(angle);
      float c = cos(angle);
      return mat4(1.0,0.0,0.0,0.0, 0.0,c,-s,0.0, 0.0,s,c,0.0, 0.0,0.0,0.0,1.0);
    }

    mat4 rotateZ(float angle) {
      float s = sin(angle);
      float c = cos(angle);
      return mat4(c,-s,0.0,0.0, s,c,0.0,0.0, 0.0,0.0,1.0,0.0, 0.0,0.0,0.0,1.0);
    }

    void main() {
      vUv = uv;
      vec3 pos = position;

      float dist = distance(pos.xy, uMouseLocal.xy);
      float proximityEffect = smoothstep(uMagnetRadius, 0.0, dist);

      float distFromCenter = max(abs(vUv.x - 0.5), abs(vUv.y - 0.5));
      float areaMask = smoothstep(uEdgeFalloff * 0.5, 0.5, distFromCenter);

      vec3 dir = uMouseLocal - pos;
      pos += dir * proximityEffect * areaMask * uMagnetStrength * uHover;

      float currentScale = mix(0.4, 1.0, uProgress);
      pos *= currentScale;

      float H = 7.0 * currentScale; 
      float midProgress = sin(uProgress * 3.14159);
      float bend = midProgress * uBendStrength;

      if (abs(bend) > 0.01) {
         float radius = H / bend;
         float theta = pos.y / radius;
         pos.y = sin(theta) * radius;
         pos.z = -1.0 * (1.0 - cos(theta)) * radius; 
      }

      float startRotX = 3.14159 + 0.5; 
      float rotX = mix(startRotX, 0.0, uProgress);
      float startRotZ = -0.3;
      float rotZ = mix(startRotZ, 0.0, uProgress);

      mat4 combinedRotation = rotateX(rotX) * rotateZ(rotZ);
      vec4 worldPos = combinedRotation * vec4(pos, 1.0);
      worldPos.z += midProgress * 1.5;

      gl_Position = projectionMatrix * modelViewMatrix * worldPos;
    }
  `;

  const fragmentShader = `
    precision mediump float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    void main() {
      gl_FragColor = texture2D(uTexture, vUv);
    }
  `;

  useFrame((state) => {
    // 3. Add strict safety checks for the uniforms
    if (materialRef.current?.uniforms?.uProgress) {
      const val = scrollProgress.current || 0;
      materialRef.current.uniforms.uProgress.value = val;

      if (isHovered) {
        raycaster.setFromCamera(state.pointer, camera);
        worldNormal.set(0, 0, 1).applyQuaternion(meshRef.current.quaternion);
        plane.setFromNormalAndCoplanarPoint(worldNormal, meshRef.current.position);

        if (raycaster.ray.intersectPlane(plane, intersectPoint)) {
          meshRef.current.worldToLocal(intersectPoint);
          const currentScale = mix(0.4, 1.0, val);
          intersectPoint.divideScalar(currentScale);

          materialRef.current.uniforms.uMouseLocal.value.lerp(intersectPoint, SNAP_SPEED);
          materialRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
            materialRef.current.uniforms.uHover.value,
            1.0,
            SNAP_SPEED
          );
        }
      } else {
        materialRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
          materialRef.current.uniforms.uHover.value,
          0.0,
          SNAP_SPEED
        );
        materialRef.current.uniforms.uMouseLocal.value.lerp(restPosition, SNAP_SPEED);
      }
    }
  });

  return (
    <mesh ref={meshRef} style={{ pointerEvents: "pointer" }}>
      <planeGeometry args={[6.5, 12, 128, 128]} />
      {/* 4. Use direct props instead of args array */}
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={THREE.DoubleSide}
        transparent={true}
      />
    </mesh>
  );
}

function mix(a, b, t) {
  return a * (1 - t) + b * t;
}