
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";

import birdScene from "../assets/3d/bird.glb";

export default function Bird() {
  const birdRef = useRef();

  const { scene, animations } = useGLTF(birdScene);
  const { actions } = useAnimations(animations, birdRef);

  // Play bird animation
  useEffect(() => {
    const animation = actions["Take 001"];

    if (animation) {
      animation.reset().fadeIn(0.5).play();
    } else {
      console.warn("Animation not found:", Object.keys(actions));
    }

    return () => {
      animation?.fadeOut(0.5);
    };
  }, [actions]);

  // Bird flying movement
  useFrame(({ clock, camera }) => {
    if (!birdRef.current) return;

    const bird = birdRef.current;

    // Smooth up and down movement
    bird.position.y = 2 + Math.sin(clock.elapsedTime * 2) * 0.2;

    // Fly left to right
    const speed = 0.03;

    if (bird.rotation.y === 0) {
      bird.position.x += speed;
      bird.position.z -= speed * 0.2;
    } else {
      bird.position.x -= speed;
      bird.position.z += speed * 0.2;
    }

    // Change direction
    if (bird.position.x > camera.position.x + 10) {
      bird.rotation.y = Math.PI;
    }

    if (bird.position.x < camera.position.x - 10) {
      bird.rotation.y = 0;
    }
  });

  return (
    <mesh
      ref={birdRef}
      position={[-5, 2, 1]}
      scale={[0.003, 0.003, 0.003]}
    >
      <primitive object={scene} />
    </mesh>
  );
}

useGLTF.preload(birdScene);
