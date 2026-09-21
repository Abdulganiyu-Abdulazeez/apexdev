'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/components/theme/ThemeProvider';

export default function InteractiveArcadeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, theme === 'dark' ? 0.7 : 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x6366f1, theme === 'dark' ? 1.5 : 1.0);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x10b981, theme === 'dark' ? 1.2 : 0.8);
    dirLight2.position.set(-8, -5, 5);
    scene.add(dirLight2);

    // Main 3D Interactive Group
    const arcadeGroup = new THREE.Group();
    scene.add(arcadeGroup);

    // 1. Central Morphing Geometric Crystal (Hero / About)
    const crystalGeo = new THREE.IcosahedronGeometry(1.8, 1);
    const crystalMat = new THREE.MeshStandardMaterial({
      wireframe: true,
      color: theme === 'dark' ? 0x6366f1 : 0x4f46e5,
      emissive: theme === 'dark' ? 0x1e1b4b : 0x000000,
      roughness: 0.3,
      metalness: 0.8,
      transparent: true,
      opacity: theme === 'dark' ? 0.45 : 0.25,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    crystalMesh.position.set(3.2, 0.5, 0);
    arcadeGroup.add(crystalMesh);

    // 2. Orbiting Torus Ring
    const ringGeo = new THREE.TorusGeometry(2.8, 0.04, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x06b6d4 : 0x0284c7,
      transparent: true,
      opacity: theme === 'dark' ? 0.4 : 0.2,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.copy(crystalMesh.position);
    arcadeGroup.add(ringMesh);

    // 3. Floating Interactive Arcade Tokens / Cubes
    const cubeCount = 12;
    const cubes: THREE.Mesh[] = [];
    const cubeGeo = new THREE.BoxGeometry(0.35, 0.35, 0.35);

    for (let i = 0; i < cubeCount; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0x10b981 : i % 3 === 1 ? 0x6366f1 : 0xf59e0b,
        wireframe: true,
        transparent: true,
        opacity: theme === 'dark' ? 0.5 : 0.3,
      });
      const mesh = new THREE.Mesh(cubeGeo, mat);
      const angle = (i / cubeCount) * Math.PI * 2;
      const radius = 5.5 + Math.random() * 2;
      mesh.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      arcadeGroup.add(mesh);
      cubes.push(mesh);
    }

    // 4. Reactive Constellation Particle Field
    const particleCount = 280;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 28;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 14;

      particleVelocities.push({
        x: (Math.random() - 0.5) * 0.006,
        y: (Math.random() - 0.5) * 0.006,
        z: (Math.random() - 0.5) * 0.004,
      });
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.06,
      color: theme === 'dark' ? 0x818cf8 : 0x6366f1,
      transparent: true,
      opacity: theme === 'dark' ? 0.55 : 0.35,
      sizeAttenuation: true,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    arcadeGroup.add(particleField);

    // 5. Undulating Floor Grid Horizon
    const gridGeo = new THREE.PlaneGeometry(36, 36, 24, 24);
    gridGeo.rotateX(-Math.PI / 2.2);
    const gridMat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x10b981 : 0x059669,
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.12 : 0.06,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.set(0, -6, -4);
    arcadeGroup.add(gridMesh);

    // Mouse & Scroll Reactive Parameters
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onPointerMove);

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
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
      const time = clock.getElapsedTime();

      // Smooth pointer interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      // Group reactive parallax
      arcadeGroup.rotation.y = time * 0.04 + pointer.x * 0.25;
      arcadeGroup.rotation.x = pointer.y * 0.15;
      arcadeGroup.position.y = -scrollProgress * 4;

      // Crystal rotation & position shift based on scroll
      crystalMesh.rotation.x = time * 0.3 + scrollProgress * Math.PI;
      crystalMesh.rotation.y = time * 0.4;
      crystalMesh.position.x = 3.2 - scrollProgress * 6.4; // Moves across screen on scroll
      crystalMesh.position.y = Math.sin(time * 0.8) * 0.4;

      ringMesh.position.copy(crystalMesh.position);
      ringMesh.rotation.x = time * 0.6;
      ringMesh.rotation.y = time * 0.5;

      // Animate floating tokens
      cubes.forEach((cube, i) => {
        cube.rotation.x += 0.01 * (i % 2 === 0 ? 1 : -1);
        cube.rotation.y += 0.015;
        cube.position.y += Math.sin(time + i) * 0.003;
      });

      // Animate particle drift
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += particleVelocities[i].x;
        positions[i * 3 + 1] += particleVelocities[i].y;
        positions[i * 3 + 2] += particleVelocities[i].z;

        // Boundary wrap
        if (Math.abs(positions[i * 3]) > 14) positions[i * 3] *= -0.95;
        if (Math.abs(positions[i * 3 + 1]) > 12) positions[i * 3 + 1] *= -0.95;
        if (Math.abs(positions[i * 3 + 2]) > 7) positions[i * 3 + 2] *= -0.95;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Grid wave
      gridMesh.position.z = -4 + Math.sin(time * 0.5) * 0.5;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      crystalGeo.dispose();
      crystalMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      cubeGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden select-none"
    />
  );
}
