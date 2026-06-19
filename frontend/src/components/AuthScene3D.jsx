import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingCube({ mouse }) {
  const meshRef = useRef(null);
  const startPos = useMemo(() => ({
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 1.5 + 0.5,
    z: (Math.random() - 0.5) * 2 - 1,
  }), []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.3;
    meshRef.current.rotation.y = Math.sin(t * 0.5) * 0.5;
    meshRef.current.position.x = startPos.x + Math.sin(t * 0.4) * 0.3 + (mouse.current?.x || 0) * 0.02;
    meshRef.current.position.y = startPos.y + Math.sin(t * 0.3 + 1) * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={1.2}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <MeshDistortMaterial
          color="#667eea"
          roughness={0.2}
          metalness={0.8}
          distort={0.15}
          speed={2}
          transparent
          opacity={0.85}
        />
        <meshStandardMaterial
          wireframe
          transparent
          opacity={0.15}
          color="#8b9ef0"
        />
      </mesh>
    </Float>
  );
}

function FloatingIcosahedron({ mouse }) {
  const meshRef = useRef(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t * 0.2 + 2) * 0.4;
    meshRef.current.rotation.y = Math.sin(t * 0.4 + 1) * 0.6;
    meshRef.current.position.x = Math.sin(t * 0.3 + 3) * 0.8 + (mouse.current?.x || 0) * 0.015;
    meshRef.current.position.y = Math.cos(t * 0.25 + 2) * 0.5 - 0.3;
  });

  return (
    <mesh ref={meshRef} scale={0.8}>
      <icosahedronGeometry args={[1, 0]} />
      <meshPhongMaterial
        color="#764ba2"
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

function FloatingTorus({ mouse }) {
  const meshRef = useRef(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t * 0.15) * 0.5;
    meshRef.current.rotation.y = Math.sin(t * 0.3) * 0.8;
    meshRef.current.position.x = Math.sin(t * 0.2 + 4) * 1.2 + (mouse.current?.x || 0) * 0.01;
    meshRef.current.position.y = Math.cos(t * 0.35 + 1) * 0.4 - 0.8;
  });

  return (
    <mesh ref={meshRef} scale={0.6}>
      <torusGeometry args={[1, 0.3, 16, 32]} />
      <meshStandardMaterial
        color="#4facfe"
        roughness={0.3}
        metalness={0.7}
        transparent
        opacity={0.4}
      />
    </mesh>
  );
}

function FloatingOrbitRings() {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.1;
  });

  const rings = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      radius: 1.8 + i * 0.5,
      color: i === 0 ? "#667eea" : i === 1 ? "#764ba2" : "#4facfe",
      opacity: 0.08 - i * 0.02,
      segments: 48,
    }));
  }, []);

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <mesh key={i} rotation={[i * 0.5, 0, i * 0.3]}>
          <ringGeometry args={[ring.radius - 0.02, ring.radius, ring.segments]} />
          <meshBasicMaterial color={ring.color} transparent opacity={ring.opacity} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function Particles() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, []);

  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#667eea"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function AuthScene3D({ mouse }) {
  return (
    <div style={{
      position: "absolute",
      inset: 0,
      zIndex: 0,
      opacity: 0.7,
    }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, -5, 5]} intensity={0.4} color="#764ba2" />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />

        <FloatingCube mouse={mouse} />
        <FloatingIcosahedron mouse={mouse} />
        <FloatingTorus mouse={mouse} />
        <FloatingOrbitRings />
        <Particles />
      </Canvas>
    </div>
  );
}

export default AuthScene3D;
