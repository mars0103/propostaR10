"use client";

import { useRef, useEffect, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";

// Clone + auto-normalize scale so ball always fills ~1 unit radius
function BallModel({
  scrollProgress,
  mode = "hero",
}: {
  scrollProgress?: React.MutableRefObject<number>;
  mode?: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/ball.glb");

  // Clone independently for each Canvas so multiple scenes don't fight
  const cloned = useMemo(() => {
    const clone = scene.clone(true);

    // Auto-normalize: compute bounding box and scale to radius ≈ 1
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      const normalizedScale = 2.0 / maxDim; // target diameter = 2 units
      clone.scale.setScalar(normalizedScale);
    }

    // Center at origin
    const center = new THREE.Vector3();
    box.getCenter(center);
    clone.position.sub(center.multiplyScalar(clone.scale.x));

    // Ensure all materials are double-sided and env-map ready
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const mat = child.material as THREE.MeshStandardMaterial;
        if (mat) {
          mat.side = THREE.FrontSide;
          mat.envMapIntensity = 1.8;
          mat.needsUpdate = true;
        }
      }
    });

    return clone;
  }, [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const progress = scrollProgress?.current ?? 0;

    groupRef.current.rotation.y += delta * 0.2;
    groupRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.06;

    if (mode === "hero") {
      groupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.04;
    }
    if (mode === "vision") {
      groupRef.current.rotation.y += delta * 0.15;
    }
    if (mode === "challenge") {
      groupRef.current.rotation.x = progress * Math.PI * 0.5;
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      <primitive object={cloned} />
    </group>
  );
}

function Particles() {
  const count = 120;
  const positions = useRef<Float32Array>(
    new Float32Array(
      Array.from({ length: count * 3 }, () => (Math.random() - 0.5) * 8)
    )
  );
  const meshRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions.current}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#C9A84C"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function GoldRing() {
  const ringRef =
    useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.x = state.clock.elapsedTime * 0.2;
    ringRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    ringRef.current.material.opacity =
      0.15 + Math.sin(state.clock.elapsedTime) * 0.05;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[1.6, 0.004, 16, 120]} />
      <meshBasicMaterial color="#C9A84C" transparent opacity={0.15} />
    </mesh>
  );
}

interface BallSceneProps {
  scrollProgress?: React.MutableRefObject<number>;
  mode?: string;
  className?: string;
  showParticles?: boolean;
  showRings?: boolean;
}

export default function BallScene({
  scrollProgress,
  mode = "hero",
  className = "",
  showParticles = true,
  showRings = true,
}: BallSceneProps) {
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      className={className}
      camera={{ position: [0, 0, 3.2], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[4, 4, 4]}
        intensity={1.5}
        color="#ffffff"
        castShadow
      />
      <pointLight position={[-3, 2, 3]} intensity={1.2} color="#C9A84C" />
      <pointLight position={[3, -2, -2]} intensity={0.5} color="#6080FF" />
      <spotLight
        position={[0, 6, 2]}
        angle={0.5}
        penumbra={1}
        intensity={3}
        color="#E8C97A"
      />

      <Suspense fallback={null}>
        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.25}>
          <BallModel scrollProgress={scrollProgress} mode={mode} />
        </Float>
        <Environment preset="studio" />
      </Suspense>

      {showParticles && <Particles />}
      {showRings && <GoldRing />}

      <ContactShadows
        position={[0, -1.4, 0]}
        opacity={0.35}
        scale={5}
        blur={2}
        color="#C9A84C"
      />
    </Canvas>
  );
}

useGLTF.preload("/models/ball.glb");
