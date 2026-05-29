import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, MeshDistortMaterial, Sphere, Torus, Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

function CraneModel() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
  });
  const metalMat = <meshStandardMaterial color="#1a3a6e" metalness={0.9} roughness={0.1} />;
  const glowMat = <meshStandardMaterial color="#1a56ff" metalness={0.8} roughness={0.1} emissive="#1a56ff" emissiveIntensity={0.5} />;
  return (
    <group ref={groupRef} position={[0, -0.5, 0]} scale={0.7}>
      <Box args={[2, 0.3, 2]} position={[0, 0, 0]}>{metalMat}</Box>
      <Box args={[0.3, 4, 0.3]} position={[0, 2.15, 0]}>{metalMat}</Box>
      <Box args={[5, 0.2, 0.2]} position={[1, 4.2, 0]}>{metalMat}</Box>
      <Box args={[1.5, 0.15, 0.15]} position={[-1.25, 4.2, 0]}>{metalMat}</Box>
      <Box args={[0.1, 0.1, 0.1]} position={[3.5, 4.2, 0]}>{glowMat}</Box>
      <Cylinder args={[0.02, 0.02, 1.5]} position={[3.5, 3.45, 0]}>{glowMat}</Cylinder>
      <Torus args={[0.15, 0.04, 8, 16]} position={[3.5, 2.7, 0]} rotation={[Math.PI / 2, 0, 0]}>{glowMat}</Torus>
      <Box args={[0.6, 0.5, 0.6]} position={[0, 4.55, 0]}>{metalMat}</Box>
      <Sphere args={[0.12, 16, 16]} position={[0, 5, 0]}>
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1} />
      </Sphere>
      {([-0.5, 0.5] as number[]).map((x, i) => (
        <Box key={i} args={[0.08, 2, 0.08]} position={[x, 1.15, 0]} rotation={[0, 0, x > 0 ? -0.3 : 0.3]}>{metalMat}</Box>
      ))}
    </group>
  );
}

function FloatingParticles() {
  const count = 120;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);
  const meshRef = useRef<THREE.Points>(null);
  useFrame((state) => { if (meshRef.current) meshRef.current.rotation.y = state.clock.elapsedTime * 0.03; });
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#1a56ff" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function GlowOrb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = Math.sin(state.clock.elapsedTime * 0.4) * 3;
      ref.current.position.y = Math.cos(state.clock.elapsedTime * 0.3) * 1.5 + 1;
    }
  });
  return (
    <Sphere ref={ref} args={[0.3, 32, 32]}>
      <MeshDistortMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.6} distort={0.4} speed={2} transparent opacity={0.6} />
    </Sphere>
  );
}

function MouseLight() {
  const { mouse } = useThree();
  const lightRef = useRef<THREE.PointLight>(null);
  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x += (mouse.x * 8 - lightRef.current.position.x) * 0.05;
      lightRef.current.position.y += (mouse.y * 4 - lightRef.current.position.y) * 0.05;
    }
  });
  return <pointLight ref={lightRef} color="#1a56ff" intensity={3} distance={15} />;
}

export default function HeroScene() {
  return (
    <Canvas className="three-canvas" camera={{ position: [0, 2, 8], fov: 60 }} gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 10, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-5, 5, -5]} color="#1a56ff" intensity={2} />
      <pointLight position={[5, -2, 5]} color="#00d4ff" intensity={1} />
      <MouseLight />
      <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={0.5} />
      <FloatingParticles />
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <CraneModel />
      </Float>
      <GlowOrb />
      <gridHelper args={[30, 30, '#1a56ff', '#0a1535']} position={[0, -2.5, 0]} />
    </Canvas>
  );
}
