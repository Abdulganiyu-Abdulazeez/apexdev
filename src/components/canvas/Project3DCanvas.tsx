'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/components/theme/ThemeProvider';

interface Project3DCanvasProps {
  accentColor?: string;
  subsystemLabel?: string;
  className?: string;
}

export default function Project3DCanvas({
  accentColor = '#6366f1',
  subsystemLabel = '3D_SIMULATION // 60_FPS // DYNAMIC_VERTEX_DISPLACEMENT',
  className = '',
}: Project3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 400;
    let height = container.clientHeight || 350;

    // Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.8);

    // High performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Dynamic Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, theme === 'dark' ? 0.9 : 1.3);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x6366f1, theme === 'dark' ? 1.8 : 1.2);
    dirLight.position.set(10, 10, 10);
    scene.add(dirLight);

    const pointLight1 = new THREE.PointLight(0x10b981, theme === 'dark' ? 1.5 : 1.0);
    pointLight1.position.set(-10, -10, -5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffffff, 0.6);
    pointLight2.position.set(0, 0, 6);
    scene.add(pointLight2);

    // Main 3D Object Group
    const group = new THREE.Group();
    scene.add(group);

    // 1. Morphing Icosahedron Mesh
    const baseGeometry = new THREE.IcosahedronGeometry(2.3, 30);
    const originalPositions = baseGeometry.attributes.position.clone();

    const emissiveColor = theme === 'dark' ? 0x1e1b4b : 0x000000;
    const meshMat = new THREE.MeshStandardMaterial({
      wireframe: true,
      color: theme === 'dark' ? accentColor : '#4f46e5',
      emissive: emissiveColor,
      roughness: 0.2,
      metalness: 0.85,
    });
    const morphMesh = new THREE.Mesh(baseGeometry, meshMat);
    group.add(morphMesh);

    // 2. Inner Glowing Core
    const innerGeo = new THREE.SphereGeometry(1.3, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x06b6d4 : 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.25 : 0.12,
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerSphere);

    // 3. Orbiting 3D Particle Cloud
    const particleCount = 260;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = (i / particleCount) * Math.PI * 2;
      const radius = 3.6 + (Math.random() - 0.5) * 0.9;
      particlePositions[i * 3] = Math.cos(theta) * radius;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 1.0;
      particlePositions[i * 3 + 2] = Math.sin(theta) * radius;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.06,
      color: theme === 'dark' ? 0x818cf8 : 0x6366f1,
      transparent: true,
      opacity: theme === 'dark' ? 0.75 : 0.45,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    group.add(particles);

    // Pointer Inertia & Interaction
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = normX;
      pointer.targetY = normY;
      setCoords({ x: Number(normX.toFixed(2)), y: Number(normY.toFixed(2)) });
    };
    container.addEventListener('pointermove', onPointerMove);

    // Responsive Window Resize Handler
    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 400;
      height = container.clientHeight || 350;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    // Animation Render Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime() * 1.1;

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      const currentPos = morphMesh.geometry.attributes.position;
      const count = currentPos.count;

      for (let i = 0; i < count; i++) {
        const uX = originalPositions.getX(i);
        const uY = originalPositions.getY(i);
        const uZ = originalPositions.getZ(i);

        const waveA =
          Math.sin(uX * 1.6 + time) * Math.cos(uY * 1.6 + time) * Math.sin(uZ * 1.6 + time);
        const waveB =
          Math.sin(uX * 3.2 - time * 1.5) * Math.cos(uZ * 3.2 + time * 1.2) * 0.35;

        const mouseAngle = Math.atan2(pointer.y, pointer.x);
        const mouseFactor = Math.sin(
          uX * pointer.x * 2.2 + uY * pointer.y * 2.2 + time + mouseAngle
        );

        const displacement = 1 + waveA * 0.22 + waveB * 0.12 + mouseFactor * 0.15;
        currentPos.setXYZ(i, uX * displacement, uY * displacement, uZ * displacement);
      }
      currentPos.needsUpdate = true;

      morphMesh.rotation.y = time * 0.25 + pointer.x * 0.4;
      morphMesh.rotation.x = time * 0.18 - pointer.y * 0.3;

      innerSphere.rotation.y = -time * 0.4;
      innerSphere.rotation.z = time * 0.2;

      particles.rotation.y = time * 0.15;
      particles.rotation.x = Math.sin(time * 0.3) * 0.15;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      baseGeometry.dispose();
      originalPositions.array = null as any;
      meshMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
    };
  }, [accentColor, theme]);

  return (
    <div
      ref={containerRef}
      className={`relative h-72 sm:h-96 w-full overflow-hidden rounded-3xl border border-slate-200/90 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md shadow-sm dark:shadow-2xl ${className}`}
    >
      {/* Top Bar */}
      <div className="absolute top-4 left-4 right-4 z-10 font-mono text-[11px] text-slate-500 dark:text-zinc-400 flex items-center justify-between pointer-events-none select-none">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
          <span className="tracking-wider uppercase text-slate-800 dark:text-zinc-300 font-bold">
            {subsystemLabel}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-slate-400 dark:text-zinc-500 font-mono text-[10px]">
          <span>X: {coords.x}</span>
          <span>|</span>
          <span>Y: {coords.y}</span>
        </div>
      </div>

      {/* Bottom Interactive Hint */}
      <div className="absolute bottom-4 left-4 z-10 font-mono text-[10px] text-slate-500 dark:text-zinc-500 flex items-center gap-2 pointer-events-none select-none">
        <span className="text-indigo-600 dark:text-emerald-400 font-bold">&gt;</span>
        <span>HOVER / MOVE POINTER TO PERTURB 3D VERTEX MATRIX (60 FPS)</span>
      </div>
    </div>
  );
}
