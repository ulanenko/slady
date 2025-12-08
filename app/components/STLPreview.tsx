'use client';

import { useRef, useEffect, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface STLPreviewProps {
  stlData: ArrayBuffer | null;
  isGenerating: boolean;
}

interface ModelProps {
  geometry: THREE.BufferGeometry | null;
}

function Model({ geometry }: ModelProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 2;
    }
  });

  if (!geometry) return null;

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial
        color="#ed7420"
        metalness={0.2}
        roughness={0.5}
        envMapIntensity={0.6}
      />
    </mesh>
  );
}

function CameraController() {
  const { camera } = useThree();
  
  useEffect(() => {
    // Position camera for viewing shoe blocker (flat, elongated shape)
    camera.position.set(0, 200, 250);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return null;
}

function PlaceholderModel() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 2;
    }
  });

  // Create a simplified shoe blocker outline shape
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    // Simple rounded rectangle representing shoe shape
    const w = 50, h = 130;
    s.moveTo(-w/2, -h/2 + 30);
    s.quadraticCurveTo(-w/2, -h/2, -w/2 + 15, -h/2);
    s.lineTo(w/2 - 15, -h/2);
    s.quadraticCurveTo(w/2, -h/2, w/2, -h/2 + 30);
    s.lineTo(w/2 - 5, h/2 - 32);
    s.quadraticCurveTo(w/2 - 5, h/2, 0, h/2);
    s.quadraticCurveTo(-w/2 + 5, h/2, -w/2 + 5, h/2 - 32);
    s.lineTo(-w/2, -h/2 + 30);
    return s;
  }, []);

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
      <extrudeGeometry args={[shape, { depth: 2, bevelEnabled: false }]} />
      <meshStandardMaterial
        color="#2a3544"
        metalness={0.1}
        roughness={0.8}
        transparent
        opacity={0.6}
        wireframe
      />
    </mesh>
  );
}

function LoadingIndicator() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.7;
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[15, 0]} />
      <meshStandardMaterial
        color="#ed7420"
        metalness={0.5}
        roughness={0.3}
        wireframe
      />
    </mesh>
  );
}

function Scene({ stlData, isGenerating }: STLPreviewProps) {
  const geometry = useMemo(() => {
    if (!stlData) return null;

    try {
      const loader = new STLLoader();
      const geom = loader.parse(stlData);
      
      // Center the geometry
      geom.computeBoundingBox();
      if (geom.boundingBox) {
        const center = new THREE.Vector3();
        geom.boundingBox.getCenter(center);
        geom.translate(-center.x, -center.y, -center.z);
      }
      
      geom.computeVertexNormals();
      return geom;
    } catch (err) {
      console.error('Failed to parse STL:', err);
      return null;
    }
  }, [stlData]);

  return (
    <>
      <CameraController />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={100}
        maxDistance={500}
        maxPolarAngle={Math.PI / 1.5}
      />
      
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[100, 150, 75]}
        intensity={1}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-80, 100, -50]} intensity={0.4} />
      <pointLight position={[0, 100, 0]} intensity={0.3} color="#fff5eb" />

      {/* Environment for reflections */}
      <Environment preset="studio" />

      {/* Ground shadow */}
      <ContactShadows
        position={[0, -5, 0]}
        opacity={0.3}
        scale={300}
        blur={2}
        far={100}
      />

      {/* Grid */}
      <gridHelper
        args={[400, 40, '#2a3544', '#1c2433']}
        position={[0, -5, 0]}
      />

      {/* Model or placeholder */}
      {isGenerating ? (
        <LoadingIndicator />
      ) : geometry ? (
        <Model geometry={geometry} />
      ) : (
        <PlaceholderModel />
      )}
    </>
  );
}

function PreviewOverlay({ stlData, isGenerating }: STLPreviewProps) {
  const { t } = useLanguage();

  return (
    <>
      {/* Overlay instructions */}
      {!stlData && !isGenerating && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-slate-500">
            <p className="text-lg">{t('export.clickToGenerate')}</p>
            <p className="text-sm mt-1">{t('export.dragToRotate')}</p>
          </div>
        </div>
      )}
      
      {isGenerating && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-terracotta-500 text-lg font-medium animate-pulse">
              {t('export.generatingBlocker')}
            </div>
            <p className="text-slate-500 text-sm mt-1">
              {t('export.mayTakeFewSeconds')}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default function STLPreview({ stlData, isGenerating }: STLPreviewProps) {
  return (
    <div className="w-full h-full bg-gradient-to-b from-slate-900 to-slate-950 relative">
      <Canvas shadows>
        <PerspectiveCamera makeDefault fov={45} near={1} far={2000} />
        <Suspense fallback={null}>
          <Scene stlData={stlData} isGenerating={isGenerating} />
        </Suspense>
      </Canvas>
      
      <PreviewOverlay stlData={stlData} isGenerating={isGenerating} />
    </div>
  );
}
