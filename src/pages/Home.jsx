
import { Suspense, useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";

import Loader from "../components/Loader";
import { Island } from "../models/Island";
import Sky from "../models/Sky";
import Bird from "../models/Bird";
import Plan from "../models/Plan";
import HomeInfo from "../components/HomeInfo";

import sakura from "../assets/sakura.mp3";
import { soundoff, soundon } from "../assets/icons";

function Home() {
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const audioRef = useRef(null);

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio(sakura);
    audioRef.current.volume = 0.4;
    audioRef.current.loop = true;

    return () => {
      audioRef.current.pause();
      audioRef.current = null;
    };
  }, []);

  // Handle music play and pause
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlayingMusic) {
      audioRef.current.play().catch((error) => {
        console.log("Audio playback failed:", error);
        setIsPlayingMusic(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlayingMusic]);

  // Adjust Island according to screen size
  const adjustIslandForScreenSize = () => {
    let screenScale;
    let screenPosition = [0, -6.5, -43];
    let rotation = [0.1, 4.7, 0];

    if (window.innerWidth < 768) {
      screenScale = [0.9, 0.9, 0.9];
    } else {
      screenScale = [1, 1, 1];
    }

    return [screenScale, screenPosition, rotation];
  };

  // Adjust Plan according to screen size
  const adjustPlanForScreenSize = () => {
    let screenScale;
    let screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [1.5, 1.5, 1.5];
      screenPosition = [0, -1.5, 0];
    } else {
      screenScale = [3, 3, 3];
      screenPosition = [0, -4, -4];
    }

    return [screenScale, screenPosition];
  };

  const [islandScale, islandPosition, islandRotation] =
    adjustIslandForScreenSize();

  const [planScale, planPosition] =
    adjustPlanForScreenSize();

  return (
    <section className="w-full h-screen relative">

      {/* Home Info */}
      <div className="absolute top-28 left-0 right-0 z-10 flex items-center justify-center">
        {currentStage && (
          <HomeInfo currentStage={currentStage} />
        )}
      </div>

      {/* 3D Canvas */}
      <Canvas
        className={`w-full h-screen bg-transparent ${
          isRotating ? "cursor-grabbing" : "cursor-grab"
        }`}
        camera={{
          position: [0, 0, 5],
          near: 0.1,
          far: 1000,
        }}
      >
        <Suspense fallback={<Loader />}>

          <directionalLight
            position={[1, 1, 1]}
            intensity={2}
          />

          <ambientLight intensity={0.5} />

          <pointLight
            position={[10, 10, 10]}
            intensity={1}
          />

          <spotLight
            position={[0, 10, 10]}
            angle={0.3}
            intensity={2}
          />

          <hemisphereLight
            skyColor="#b1e1ff"
            groundColor="#000000"
            intensity={1}
          />

          <Bird />

          <Sky isRotating={isRotating} />

          <Island
            position={islandPosition}
            scale={islandScale}
            rotation={islandRotation}
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            setCurrentStage={setCurrentStage}
          />

          <Plan
            planScale={planScale}
            planPosition={planPosition}
            isRotating={isRotating}
            rotation={[0, 20, 0]}
          />

        </Suspense>
      </Canvas>

      {/* Sound Button */}
      <div className="absolute bottom-2 left-2 z-20">
        <img
          src={isPlayingMusic ? soundon : soundoff}
          alt="sound"
          className="w-10 h-10 cursor-pointer object-contain"
          onClick={() =>
            setIsPlayingMusic((prev) => !prev)
          }
        />
      </div>

    </section>
  );
}

export default Home;
