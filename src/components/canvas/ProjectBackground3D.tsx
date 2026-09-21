'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/components/theme/ThemeProvider';

interface ProjectBackground3DProps {
  accentColor?: string;
  logoUrl?: string;
  title?: string;
  className?: string;
}

/**
 * ProjectBackground3D Component
 * Renders an immersive, full-screen Three.js 3D spatial background
 * featuring an animated floating 3D company/project emblem, dynamic particle rings,
 * and responsive mouse parallax physics.
 */
export default function ProjectBackground3D({
  accentColor = '#22d3ee',
  logoUrl,
  title = 'Project',
  className = '',
}: ProjectBackground3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // High performance WebGL Renderer with alpha transparency
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // ----------------------------------------------------
    // LIGHTING
    // ----------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, theme === 'dark' ? 0.9 : 1.4);
    scene.add(ambientLight);

    const mainColor = new THREE.Color(accentColor);

    const dirLight1 = new THREE.DirectionalLight(mainColor, theme === 'dark' ? 2.5 : 1.8);
    dirLight1.position.set(5, 8, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 1.2);
    dirLight2.position.set(-5, -6, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(mainColor, 2.5, 20);
    pointLight.position.set(0, 0, 4);
    scene.add(pointLight);

    // ----------------------------------------------------
    // MAIN 3D OBJECTS ROOT GROUP
    // ----------------------------------------------------
    const rootGroup = new THREE.Group();
    // Position slightly towards top-right for desktop aesthetic balance behind hero copy
    rootGroup.position.set(1.6, 0.5, 0);
    scene.add(rootGroup);

    // ----------------------------------------------------
    // 1. 3D FLOATING COMPANY / PROJECT EMBLEM
    // ----------------------------------------------------
    const emblemGroup = new THREE.Group();
    rootGroup.add(emblemGroup);

    // Glass Prism Outer Hexagon / Disc Chassis
    const discGeo = new THREE.CylinderGeometry(1.6, 1.6, 0.16, 6);
    discGeo.rotateX(Math.PI / 2);

    const discMat = new THREE.MeshPhysicalMaterial({
      color: theme === 'dark' ? 0x090d16 : 0xf8fafc,
      emissive: mainColor,
      emissiveIntensity: theme === 'dark' ? 0.15 : 0.05,
      metalness: 0.85,
      roughness: 0.18,
      transparent: true,
      opacity: theme === 'dark' ? 0.88 : 0.75,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const discMesh = new THREE.Mesh(discGeo, discMat);
    emblemGroup.add(discMesh);

    // Outer Glowing Hexagonal Wireframe Rim
    const hexWireGeo = new THREE.CylinderGeometry(1.68, 1.68, 0.18, 6);
    hexWireGeo.rotateX(Math.PI / 2);
    const hexWireMat = new THREE.MeshBasicMaterial({
      color: mainColor,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const hexWireMesh = new THREE.Mesh(hexWireGeo, hexWireMat);
    emblemGroup.add(hexWireMesh);

    // If logoUrl is available, texture the front face of the 3D emblem
    if (logoUrl) {
      const textureLoader = new THREE.TextureLoader();
      textureLoader.load(
        logoUrl,
        (logoTexture) => {
          logoTexture.colorSpace = THREE.SRGBColorSpace;
          logoTexture.minFilter = THREE.LinearFilter;
          logoTexture.magFilter = THREE.LinearFilter;

          const logoGeo = new THREE.PlaneGeometry(1.5, 1.5);
          const logoMat = new THREE.MeshBasicMaterial({
            map: logoTexture,
            transparent: true,
            opacity: 0.95,
            side: THREE.DoubleSide,
            depthWrite: false,
          });

          // Front logo face
          const logoFront = new THREE.Mesh(logoGeo, logoMat);
          logoFront.position.set(0, 0, 0.1);
          emblemGroup.add(logoFront);

          // Back logo face (mirrored)
          const logoBack = new THREE.Mesh(logoGeo, logoMat);
          logoBack.position.set(0, 0, -0.1);
          logoBack.rotation.y = Math.PI;
          emblemGroup.add(logoBack);
        },
        undefined,
        () => {
          // Fallback geometric 3D Chevron if image fails to load
          createFallbackChevron(emblemGroup, mainColor);
        }
      );
    } else {
      createFallbackChevron(emblemGroup, mainColor);
    }

    function createFallbackChevron(targetGroup: THREE.Group, color: THREE.Color) {
      // 3D Chevron Geometry
      const shapeTop = new THREE.Shape();
      shapeTop.moveTo(0.5, 0.9);
      shapeTop.lineTo(1.4, 0);
      shapeTop.lineTo(0.9, 0);
      shapeTop.lineTo(0.5, 0.4);
      shapeTop.closePath();

      const shapeBtm = new THREE.Shape();
      shapeBtm.moveTo(0.5, -0.9);
      shapeBtm.lineTo(1.4, 0);
      shapeBtm.lineTo(0.9, 0);
      shapeBtm.lineTo(0.5, -0.4);
      shapeBtm.closePath();

      const extrudeSettings = { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02 };
      const topGeo = new THREE.ExtrudeGeometry(shapeTop, extrudeSettings);
      const btmGeo = new THREE.ExtrudeGeometry(shapeBtm, extrudeSettings);

      const topMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.2 });
      const btmMat = new THREE.MeshStandardMaterial({ color: color, emissive: color, emissiveIntensity: 0.4, metalness: 0.6, roughness: 0.2 });

      const meshTop = new THREE.Mesh(topGeo, topMat);
      const meshBtm = new THREE.Mesh(btmGeo, btmMat);
      meshTop.position.set(-0.95, 0, -0.06);
      meshBtm.position.set(-0.95, 0, -0.06);

      targetGroup.add(meshTop);
      targetGroup.add(meshBtm);
    }

    // ----------------------------------------------------
    // 2. ORBITING TORUS TECH RINGS
    // ----------------------------------------------------
    const ring1Geo = new THREE.TorusGeometry(2.5, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: mainColor,
      transparent: true,
      opacity: theme === 'dark' ? 0.6 : 0.35,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.1, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: theme === 'dark' ? 0.4 : 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = Math.PI / 6;
    rootGroup.add(ring2);

    // ----------------------------------------------------
    // 3. SPATIAL PARTICLE CLOUD / NEBULA STARS
    // ----------------------------------------------------
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const col1 = mainColor;
    const col2 = new THREE.Color(0x38bdf8);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 5.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.7;

      const mixedCol = Math.random() > 0.5 ? col1 : col2;
      particleColors[i * 3] = mixedCol.r;
      particleColors[i * 3 + 1] = mixedCol.g;
      particleColors[i * 3 + 2] = mixedCol.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.65 : 0.4,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particleSystem);

    // ----------------------------------------------------
    // INTERACTION & ANIMATION LOOP
    // ----------------------------------------------------
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      targetX = normX * 0.4;
      targetY = normY * 0.3;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation (LERP)
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      // Rotate root group with mouse parallax
      rootGroup.rotation.y = elapsedTime * 0.2 + mouseX;
      rootGroup.rotation.x = Math.sin(elapsedTime * 0.3) * 0.15 + mouseY;

      // Floating gentle bobbing motion on the 3D emblem
      emblemGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.12;
      emblemGroup.rotation.y = Math.sin(elapsedTime * 0.8) * 0.25;

      // Rotate tech rings in opposite directions
      ring1.rotation.z = elapsedTime * 0.25;
      ring2.rotation.z = -elapsedTime * 0.18;

      // Particle system slow cosmic spin
      particleSystem.rotation.y = elapsedTime * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // ----------------------------------------------------
    // RESIZE LISTENER
    // ----------------------------------------------------
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;

      camera.aspect = width / height;
      // Adjust camera distance on smaller screens so the 3D model scales responsively
      if (width < 768) {
        camera.position.set(0, 0, 9.2);
        rootGroup.position.set(0, 0.8, 0); // Center on mobile
      } else {
        camera.position.set(0, 0, 7.5);
        rootGroup.position.set(1.6, 0.5, 0); // Offset to right on desktop
      }

      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [accentColor, logoUrl, title, theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-opacity duration-1000 ${className}`}
      style={{ opacity: 0.85 }}
    />
  );
}
