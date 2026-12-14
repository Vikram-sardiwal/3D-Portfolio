
import React, { useEffect, useRef, useCallback } from "react";

import { useGLTF } from "@react-three/drei";
import { a } from "@react-spring/three";
import { useFrame, useThree } from "@react-three/fiber";

import islandScene from "../assets/3d/island.glb";

export function Island({
  isRotating,
  setIsRotating,
  setCurrentStage,
  ...props
}) {
  const islandRef = useRef();

  const { gl, viewport } = useThree();

  const lastX = useRef(0);
  const rotationSpeed = useRef(0);

  const dampingFactor = 0.95;

  // Pointer Down
  const handlePointerDown = useCallback((e) => {
    e.preventDefault();

    setIsRotating(true);

    lastX.current = e.clientX;
  }, [setIsRotating]);

  // Pointer Up
  const handlePointerUp = useCallback(() => {
    setIsRotating(false);
  }, [setIsRotating]);

  // Pointer Move
  const handlePointerMove = useCallback((e) => {
    if (!isRotating || !islandRef.current) return;

    e.preventDefault();

    const clientX = e.clientX;

    const delta = (clientX - lastX.current) / viewport.width;

    islandRef.current.rotation.y += delta * 0.01 * Math.PI;

    lastX.current = clientX;

    rotationSpeed.current = delta * 0.01 * Math.PI;
  }, [isRotating, viewport.width]);

  // Keyboard Down
  const handleKeyDown = useCallback((e) => {
    if (!islandRef.current) return;

    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();

      if (!isRotating) {
        setIsRotating(true);
      }

      const direction = e.key === "ArrowLeft" ? 1 : -1;

      islandRef.current.rotation.y += direction * 0.01 * Math.PI;
    }
  }, [isRotating, setIsRotating]);

  // Keyboard Up
  const handleKeyUp = useCallback((e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      setIsRotating(false);
    }
  }, [setIsRotating]);

  // Animation Frame
  useFrame(() => {
    if (!islandRef.current) return;

    if (!isRotating) {
      rotationSpeed.current *= dampingFactor;

      if (Math.abs(rotationSpeed.current) < 0.001) {
        rotationSpeed.current = 0;
      }

      islandRef.current.rotation.y += rotationSpeed.current;
    }

    const rotation = islandRef.current.rotation.y;

    const normalizedRotation =
      ((rotation % (2 * Math.PI)) + 2 * Math.PI) %
      (2 * Math.PI);

    let stage = null;

    if (
      normalizedRotation >= 5.45 &&
      normalizedRotation <= 5.85
    ) {
      stage = 4;
    } else if (
      normalizedRotation >= 0.85 &&
      normalizedRotation <= 1.3
    ) {
      stage = 3;
    } else if (
      normalizedRotation >= 2.4 &&
      normalizedRotation <= 2.6
    ) {
      stage = 2;
    } else if (
      normalizedRotation >= 4.25 &&
      normalizedRotation <= 4.75
    ) {
      stage = 1;
    }

    setCurrentStage((prev) => prev === stage ? prev : stage);
  });

  // Event Listeners
  useEffect(() => {
    const canvas = gl.domElement;

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointermove", handlePointerMove);

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointermove", handlePointerMove);

      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, [
    gl,
    handlePointerDown,
    handlePointerUp,
    handlePointerMove,
    handleKeyDown,
    handleKeyUp,
  ]);

  // Load Island Model
  const { scene } = useGLTF(islandScene);

  useEffect(() => {
    scene.traverse((object) => {
      if (object.isMesh) {
        object.receiveShadow = true;
      }
    });
  }, [scene]);

  return (
    <a.group ref={islandRef} {...props}>
      <primitive object={scene} />
    </a.group>
  );
}

useGLTF.preload(islandScene);
