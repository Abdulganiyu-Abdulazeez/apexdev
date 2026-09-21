'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function RetroGridCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 4.5, 9);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Group
    const group = new THREE.Group();
    group.position.set(0, -2.5, -4);
    scene.add(group);

    // Terrain Mesh
    const planeWidth = 45;
    const planeHeight = 45;
    const segments = 45;
    const baseGeometry = new THREE.PlaneGeometry(planeWidth, planeHeight, segments, segments);
    baseGeometry.rotateX(-Math.PI / 2.3);
    const originalPositions = baseGeometry.attributes.position.clone();

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const terrainMesh = new THREE.Mesh(baseGeometry, terrainMat);
    group.add(terrainMesh);

    // Horizon Glow
    const horizonGeo = new THREE.PlaneGeometry(60, 30);
    const horizonMat = new THREE.MeshBasicMaterial({
      color: 0x064e3b,
      transparent: true,
      opacity: 0.12,
    });
    const horizonMesh = new THREE.Mesh(horizonGeo, horizonMat);
    horizonMesh.position.set(0, 4, -15);
    horizonMesh.rotation.set(-Math.PI / 2.3, 0, 0);
    group.add(horizonMesh);

    // Pointer Tracking
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onPointerMove);

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    // Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime() * 0.8;

      const currentPositions = terrainMesh.geometry.attributes.position;
      const count = currentPositions.count;

      for (let i = 0; i < count; i++) {
        const origX = originalPositions.getX(i);
        const origY = originalPositions.getY(i);
        const origZ = originalPositions.getZ(i);

        // Undulating wave equation
        const wave1 = Math.sin(origX * 0.25 + time) * Math.cos(origZ * 0.25 + time) * 1.6;
        const wave2 = Math.sin(origX * 0.5 - time * 0.7) * 0.8;

        // Cursor ripple
        const distToMouse = Math.hypot(origX - pointer.x * 12, origZ - pointer.y * 12);
        const mouseRipple = Math.exp(-distToMouse * 0.15) * Math.sin(distToMouse * 1.5 - time * 3.0) * 1.2;

        currentPositions.setY(i, origY + wave1 + wave2 + mouseRipple);
      }

      currentPositions.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onPointerMove);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      baseGeometry.dispose();
      originalPositions.array = null as any;
      terrainMat.dispose();
      horizonGeo.dispose();
      horizonMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none"
    >
      {/* Gradient Vignette masks to seamlessly fade into dark canvas */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-transparent to-background" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-background via-transparent to-background" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_20%,#09090b_80%)]" />
    </div>
  );
}
