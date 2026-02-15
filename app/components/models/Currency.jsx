import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import { CurrencyModel } from './CurrencyModel';

export default function Currency() {
  return (
    // The container needs a defined width and height for the Canvas to show up
    <div style={{ width: '100%', height: '100vh', backgroundColor: '#f0f0f0' }}>
      <Canvas 
        camera={{ position: [0, 5, 12], fov: 45 }}
        shadows
      >
        {/* Basic lighting so the materials aren't pitch black */}
        <ambientLight intensity={0.6} />
        <directionalLight 
          position={[5, 10, 5]} 
          intensity={1.5} 
          castShadow 
        />

        {/* Suspense is required for lazy-loading the GLTF model */}
        <Suspense fallback={<Html center>Loading 3D Model...</Html>}>
          
          <CurrencyModel />
          
          {/* Environment maps give metallic/shiny materials realistic reflections */}
          <Environment preset="city" />
          
          {/* Adds a nice soft shadow directly under the model */}
          <ContactShadows 
            position={[0, -0.5, 0]} 
            opacity={0.6} 
            scale={20} 
            blur={2} 
            far={4} 
          />
        </Suspense>

        {/* Allows the user to rotate, pan, and zoom the camera */}
        <OrbitControls 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={1} 
        />
      </Canvas>
    </div>
  );
}