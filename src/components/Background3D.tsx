import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

function ParticleConstellation({ count = 90, isDark = true }: { count?: number; isDark?: boolean }) {
  const pointsRef = useRef<THREE.Points>(null!);
  
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorBrand = new THREE.Color(isDark ? '#2563EB' : '#2563EB');
    const colorIndigo = new THREE.Color(isDark ? '#1D4ED8' : '#3B82F6');
    const colorCyan = new THREE.Color(isDark ? '#0EA5E9' : '#0EA5E9');
    
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;

      const rand = Math.random();
      let mixedColor;
      if (rand < 0.5) {
        mixedColor = colorBrand.clone().lerp(colorIndigo, rand * 2.0);
      } else {
        mixedColor = colorIndigo.clone().lerp(colorCyan, (rand - 0.5) * 2.0);
      }
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, [count, isDark]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
      pointsRef.current.rotation.x += delta * 0.01;
      
      const mouseX = state.mouse.x * 0.35;
      const mouseY = state.mouse.y * 0.35;
      pointsRef.current.position.x += (mouseX - pointsRef.current.position.x) * 0.04;
      pointsRef.current.position.y += (mouseY - pointsRef.current.position.y) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isDark ? 0.065 : 0.055}
        vertexColors
        transparent
        opacity={isDark ? 0.65 : 0.35}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

function FloatingNeuralPolyhedra({ isDark = true }: { isDark?: boolean }) {
  const meshRef1 = useRef<THREE.Mesh>(null!);
  const meshRef2 = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (meshRef1.current) {
      meshRef1.current.rotation.x += delta * 0.15;
      meshRef1.current.rotation.y += delta * 0.18;
    }
    if (meshRef2.current) {
      meshRef2.current.rotation.y -= delta * 0.14;
      meshRef2.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={meshRef1} position={[-5, 2.5, -4]}>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshStandardMaterial
            wireframe
            color={isDark ? "#0EA5E9" : "#0284C7"}
            emissive={isDark ? "#1D4ED8" : "#2563EB"}
            emissiveIntensity={isDark ? 0.3 : 0.12}
            transparent
            opacity={isDark ? 0.25 : 0.14}
          />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={meshRef2} position={[5.5, -2.5, -4]}>
          <octahedronGeometry args={[1.3, 0]} />
          <meshStandardMaterial
            wireframe
            color={isDark ? "#2563EB" : "#1D4ED8"}
            emissive={isDark ? "#3B82F6" : "#3B82F6"}
            emissiveIntensity={isDark ? 0.25 : 0.1}
            transparent
            opacity={isDark ? 0.22 : 0.12}
          />
        </mesh>
      </Float>
    </group>
  );
}

export const Background3D: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(!document.hidden);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const supported = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
      setHasWebGL(supported);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-500">
      {/* Dynamic Cybernetic Mesh Gradients */}
      <div className={`absolute top-[-10%] left-1/2 -translate-x-1/2 w-[650px] h-[550px] rounded-full blur-[140px] pointer-events-none transition-all duration-700 ${
        isDark ? 'bg-[#2563EB]/15' : 'bg-blue-600/8'
      }`} />
      <div className={`absolute top-[35%] right-[-6%] w-[450px] h-[450px] rounded-full blur-[130px] pointer-events-none transition-all duration-700 ${
        isDark ? 'bg-[#0EA5E9]/12' : 'bg-cyan-500/6'
      }`} />
      <div className={`absolute bottom-[10%] left-[-6%] w-[400px] h-[400px] rounded-full blur-[140px] pointer-events-none transition-all duration-700 ${
        isDark ? 'bg-[#1D4ED8]/12' : 'bg-indigo-600/6'
      }`} />
      
      {/* Subtle cybernetic grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* 3D Canvas Scene */}
      {hasWebGL && isTabVisible && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${isDark ? 'opacity-70' : 'opacity-40'}`}>
          <Canvas
            camera={{ position: [0, 0, 7.5], fov: 46 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
            dpr={[1, 1.5]}
          >
            <ambientLight intensity={isDark ? 0.5 : 0.7} />
            <pointLight position={[10, 10, 10]} intensity={isDark ? 0.8 : 0.5} color={isDark ? "#0EA5E9" : "#0284C7"} />
            <pointLight position={[-10, -10, -5]} intensity={isDark ? 0.6 : 0.4} color={isDark ? "#2563EB" : "#2563EB"} />
            <ParticleConstellation isDark={isDark} />
            <FloatingNeuralPolyhedra isDark={isDark} />
          </Canvas>
        </div>
      )}
    </div>
  );
};
