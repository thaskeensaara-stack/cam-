import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Camera3DCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // Camera Group
    const cameraGroup = new THREE.Group();
    scene.add(cameraGroup);

    // Material definitions
    const matteBlackBodyMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.6,
      metalness: 0.2
    });

    const brushedMetalMat = new THREE.MeshStandardMaterial({
      color: 0xd8d8d8,
      roughness: 0.2,
      metalness: 0.95
    });

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      roughness: 0.3,
      metalness: 0.85
    });

    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.15,
      metalness: 0.9
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x050a15,
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.52,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });

    const redDotMat = new THREE.MeshStandardMaterial({
      color: 0xc41212,
      roughness: 0.2,
      metalness: 0.3
    });

    // 1. Camera Main Body
    const bodyGeo = new THREE.BoxGeometry(3.6, 2.2, 1.2);
    // Chamfer-like bevel box
    const bodyMesh = new THREE.Mesh(bodyGeo, matteBlackBodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    cameraGroup.add(bodyMesh);

    // Top Plate (Brushed Metal)
    const topPlateGeo = new THREE.BoxGeometry(3.62, 0.45, 1.22);
    const topPlateMesh = new THREE.Mesh(topPlateGeo, brushedMetalMat);
    topPlateMesh.position.set(0, 1.1, 0);
    topPlateMesh.castShadow = true;
    cameraGroup.add(topPlateMesh);

    // Grip section
    const gripGeo = new THREE.CylinderGeometry(0.35, 0.35, 2.1, 32, 1, false, 0, Math.PI);
    const gripMesh = new THREE.Mesh(gripGeo, matteBlackBodyMat);
    gripMesh.rotation.y = Math.PI / 2;
    gripMesh.position.set(-1.6, 0.05, 0.5);
    cameraGroup.add(gripMesh);

    // Rangefinder / Viewfinder Housing Top
    const prismGeo = new THREE.BoxGeometry(1.2, 0.5, 1.0);
    const prismMesh = new THREE.Mesh(prismGeo, brushedMetalMat);
    prismMesh.position.set(0, 1.45, 0);
    cameraGroup.add(prismMesh);

    // Viewfinder Glass Front
    const vfGlassGeo = new THREE.BoxGeometry(0.35, 0.25, 0.05);
    const vfGlassMesh = new THREE.Mesh(vfGlassGeo, glassMat);
    vfGlassMesh.position.set(0.3, 1.45, 0.51);
    cameraGroup.add(vfGlassMesh);

    // MP Red Emblem Badge
    const badgeGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.04, 32);
    const badgeMesh = new THREE.Mesh(badgeGeo, redDotMat);
    badgeMesh.rotation.x = Math.PI / 2;
    badgeMesh.position.set(-1.1, 1.42, 0.51);
    cameraGroup.add(badgeMesh);

    // Shutter Button & Dial
    const shutterGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.25, 32);
    const shutterMesh = new THREE.Mesh(shutterGeo, brushedMetalMat);
    shutterMesh.position.set(-1.2, 1.4, 0);
    cameraGroup.add(shutterMesh);

    const dialGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.2, 32);
    const dialMesh = new THREE.Mesh(dialGeo, darkMetalMat);
    dialMesh.position.set(-0.5, 1.38, 0);
    cameraGroup.add(dialMesh);

    // 2. Lens Barrel Construction
    const lensGroup = new THREE.Group();
    lensGroup.position.set(0.3, 0.05, 0.6);

    // Outer Barrel Base
    const barrelBaseGeo = new THREE.CylinderGeometry(1.15, 1.25, 0.4, 48);
    const barrelBaseMesh = new THREE.Mesh(barrelBaseGeo, darkMetalMat);
    barrelBaseMesh.rotation.x = Math.PI / 2;
    lensGroup.add(barrelBaseMesh);

    // Gold Aperture Ring Highlight
    const goldRingGeo = new THREE.TorusGeometry(1.16, 0.025, 16, 64);
    const goldRingMesh = new THREE.Mesh(goldRingGeo, goldAccentMat);
    goldRingMesh.position.z = 0.22;
    lensGroup.add(goldRingMesh);

    // Main Lens Barrel Body
    const barrelGeo = new THREE.CylinderGeometry(1.08, 1.15, 1.2, 48);
    const barrelMesh = new THREE.Mesh(barrelGeo, matteBlackBodyMat);
    barrelMesh.rotation.x = Math.PI / 2;
    barrelMesh.position.z = 0.8;
    lensGroup.add(barrelMesh);

    // Focus Ring Knurling Ribs
    const ringGeo = new THREE.CylinderGeometry(1.12, 1.12, 0.4, 48);
    const ringMesh = new THREE.Mesh(ringGeo, darkMetalMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.z = 0.9;
    lensGroup.add(ringMesh);

    // Lens Front Metallic Bezel
    const frontBezelGeo = new THREE.TorusGeometry(1.05, 0.08, 16, 64);
    const frontBezelMesh = new THREE.Mesh(frontBezelGeo, brushedMetalMat);
    frontBezelMesh.position.z = 1.42;
    lensGroup.add(frontBezelMesh);

    // Front Glass Element Convex
    const frontGlassGeo = new THREE.SphereGeometry(0.98, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.4);
    const frontGlassMesh = new THREE.Mesh(frontGlassGeo, glassMat);
    frontGlassMesh.position.z = 1.15;
    frontGlassMesh.rotation.x = Math.PI / 2;
    lensGroup.add(frontGlassMesh);

    // Inner Lens Element (Aperture Glass reflection)
    const innerGlassGeo = new THREE.SphereGeometry(0.7, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.35);
    const innerGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x221100,
      transmission: 0.85,
      roughness: 0.1,
      metalness: 0.2
    });
    const innerGlassMesh = new THREE.Mesh(innerGlassGeo, innerGlassMat);
    innerGlassMesh.position.z = 0.7;
    innerGlassMesh.rotation.x = Math.PI / 2;
    lensGroup.add(innerGlassMesh);

    cameraGroup.add(lensGroup);

    // Tilt camera slightly for luxury editorial angle
    cameraGroup.rotation.x = 0.15;
    cameraGroup.rotation.y = -0.35;

    // 3. Floating Dust Particles
    const particleCount = 70;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 12;
      particlePositions[i + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.04,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 4. Lighting Setup
    // Spotlight behind camera (as required by prompt layout spec)
    const backSpotlight = new THREE.SpotLight(0xd4af37, 12);
    backSpotlight.position.set(0, 3, -4);
    backSpotlight.angle = Math.PI / 3;
    backSpotlight.penumbra = 0.8;
    backSpotlight.castShadow = true;
    scene.add(backSpotlight);

    // Soft Key Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // Main Studio Key Light
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 6, 6);
    keyLight.castShadow = true;
    scene.add(keyLight);

    // Cool Fill Light
    const fillLight = new THREE.DirectionalLight(0x88bbff, 1.2);
    fillLight.position.set(-6, -2, 4);
    scene.add(fillLight);

    // Rim Gold Light
    const rimLight = new THREE.PointLight(0xd4af37, 4, 15);
    rimLight.position.set(-3, 2, -2);
    scene.add(rimLight);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x * 0.8;
      mouseY = y * 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Gentle floating animation
      cameraGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.12;

      // Smooth mouse tilt lerp
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      cameraGroup.rotation.y = -0.35 + targetX * 0.8;
      cameraGroup.rotation.x = 0.15 + targetY * 0.5;

      // Rotate particle dust field slowly
      particleSystem.rotation.y = elapsedTime * 0.03;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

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
  }, []);

  return (
    <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[600px] flex items-center justify-center">
      {/* Background Gold Spotlight Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-[#D4AF37]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* WebGL Canvas Container */}
      <div ref={containerRef} className="w-full h-full relative z-10 cursor-grab active:cursor-grabbing" />

      {/* Floating 3D Interaction Badge */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#151515]/90 border border-white/10 text-xs text-[#B8B8B8] backdrop-blur-md shadow-2xl pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
        <span className="font-['Inter'] text-[11px] tracking-wide">3D Interactive Model • Drag to Rotate</span>
      </div>
    </div>
  );
};
