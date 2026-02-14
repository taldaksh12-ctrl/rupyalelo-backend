import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import MeshImpl1 from "./models/MeshImpl1";

export default function InteractiveCanvas() {
  return (
    // Outer div provides the physical scrolling height for the webpage
    <div className="absolute inset-0 top-0 left-0 w-screen h-screen border-amber-400 border-2" style={{  backgroundColor: "#1a1a1a", pointerEvents: "auto" }}>
      {/* Inner div is fixed, covering the ENTIRE screen. 
        This eliminates clipping/cropping completely! 
      */}
      {/* <div style={{ inset: 0, pointerEvents: "auto" }}> */}
        {/* We pull the camera back a bit to z: 7 to account for the fullscreen view */}
        <Canvas camera={{ position: [0, 0, 9], fov: 105 }}>
          <Suspense fallback={null}>
            <MeshImpl1
              image="/card-1.png"
              baseCurve={2}
              cardWidth={5}
              cardHeight={9.0}
              followStrength={0.1} // Increase this to make it chase the cursor faster/further
            />
          </Suspense>
        </Canvas>
      {/* </div> */}
    </div>
  );
}
