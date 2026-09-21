'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/components/theme/ThemeProvider';

export default function HoloProfileCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 300;
    let height = container.clientHeight || 300;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, theme === 'dark' ? 0.9 : 1.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x6366f1, theme === 'dark' ? 1.5 : 1.0);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x10b981, theme === 'dark' ? 1.2 : 0.8);
    pointLight.position.set(-5, -5, 5);
    scene.add(pointLight);

    // Group for all holo objects
    const group = new THREE.Group();
    scene.add(group);

    // 1. Outer Octahedron
    const outerGeo = new THREE.OctahedronGeometry(2.0, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      wireframe: true,
      color: theme === 'dark' ? 0x10b981 : 0x4f46e5,
      emissive: theme === 'dark' ? 0x064e3b : 0x000000,
      roughness: 0.2,
      metalness: 0.8,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    group.add(outerMesh);

    // 2. Inner Core Dodecahedron
    const innerGeo = new THREE.DodecahedronGeometry(1.1, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      wireframe: true,
      color: theme === 'dark' ? 0x06b6d4 : 0x0284c7,
      transparent: true,
      opacity: theme === 'dark' ? 0.5 : 0.3,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // 3. Scanning Laser Ring
    const ringGeo = new THREE.RingGeometry(2.2, 2.25, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x4edea3 : 0x6366f1,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: theme === 'dark' ? 0.8 : 0.5,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    group.add(ringMesh);

    // 4. Outer Torus Ring
    const ring2Geo = new THREE.TorusGeometry(2.7, 0.02, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x06b6d4 : 0x818cf8,
      transparent: true,
      opacity: theme === 'dark' ? 0.4 : 0.25,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    group.add(ring2Mesh);

    // Pointer tracking
    const pointer = { x: 0, y: 0, currentX: 0, currentY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    container.addEventListener('pointermove', onPointerMove);

    // Resize handler
    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 300;
      height = container.clientHeight || 300;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      pointer.currentX += (pointer.x - pointer.currentX) * 0.05;
      pointer.currentY += (pointer.y - pointer.currentY) * 0.05;

      outerMesh.rotation.x = time * 0.3 + pointer.currentY * 0.5;
      outerMesh.rotation.y = time * 0.4 + pointer.currentX * 0.5;

      innerMesh.rotation.x = -time * 0.5;
      innerMesh.rotation.y = -time * 0.6;

      ringMesh.rotation.z = time * 0.8;
      ringMesh.position.y = Math.sin(time * 2.0) * 0.6;

      ring2Mesh.rotation.x = time * 0.6;
      ring2Mesh.rotation.y = time * 0.7;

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
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[300px] overflow-hidden rounded-3xl bg-white/70 dark:bg-zinc-950/60 border border-slate-200/90 dark:border-zinc-800/80 backdrop-blur-md shadow-sm dark:shadow-md"
    >
      {/* Status Pin */}
      <div className="absolute top-4 left-4 z-10 font-mono text-[10px] text-slate-500 dark:text-zinc-400 flex items-center gap-2 pointer-events-none select-none font-semibold">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
        <span>3D_GEOMETRY // ACTIVE_VIEWPORT</span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 font-mono text-[10px] text-indigo-600 dark:text-emerald-400 font-bold pointer-events-none select-none">
        ROLE: LEVEL_99_ARCHITECT
      </div>
    </div>
  );
}
