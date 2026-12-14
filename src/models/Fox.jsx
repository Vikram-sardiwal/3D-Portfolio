
import React, { useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import foxScene from "../assets/3d/fox.glb";

export default function Fox({ currentAnimation, ...props }) {
  const group = useRef();

  const { scene, animations } = useGLTF(foxScene);

  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    console.log("Available animations:", names);
    console.log("Current animation:", currentAnimation);

    if (!currentAnimation || !actions[currentAnimation]) {
      console.log("Animation not found!");
      return;
    }

    const action = actions[currentAnimation];

    action.reset();
    action.fadeIn(0.5);
    action.play();

    return () => {
      action.fadeOut(0.5);
    };
  }, [actions, names, currentAnimation]);

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(foxScene);
