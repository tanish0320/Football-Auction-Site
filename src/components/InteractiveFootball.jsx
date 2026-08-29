import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const InteractiveFootball = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- 1. SCENE, CAMERA, RENDERER ---
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // --- 2. PHYSICALLY ACCURATE STADIUM LIGHTING (NO SCI-FI NEON) ---
    // Soft Ambient Stadium Sky/Ground Light
    const ambientLight = new THREE.AmbientLight(0xdde2e8, 0.85);
    scene.add(ambientLight);

    // Main Key Stadium Floodlight (Top-Left, Clean Neutral White)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(-4, 5, 4);
    keyLight.castShadow = true;
    scene.add(keyLight);

    // Soft Secondary Fill Light (Top-Right, Warm Stadium Light)
    const fillLight = new THREE.DirectionalLight(0xe8ecef, 0.6);
    fillLight.position.set(4, 4, -2);
    scene.add(fillLight);

    // Subtle Ground Pitch Reflection (Extremely muted green, NO emissive glow)
    const groundReflect = new THREE.DirectionalLight(0x2a3828, 0.25);
    groundReflect.position.set(0, -5, 1);
    scene.add(groundReflect);

    // --- 3. HIGH-RESOLUTION 32-PANEL MATCH BALL TEXTURE GENERATOR ---
    const createMatchBallTextures = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 2048;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d');

      // Base Off-White Match Ball Surface
      ctx.fillStyle = '#f4f6f9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Fine Synthetic Leather Micro-Grain
      ctx.fillStyle = 'rgba(0, 0, 0, 0.025)';
      for (let i = 0; i < 120000; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        ctx.fillRect(x, y, 1.2, 1.2);
      }

      // 12 Mathematically Positioned Pentagons (Classic Dark Charcoal/Black)
      ctx.fillStyle = '#14181c';
      ctx.strokeStyle = '#22272c';
      ctx.lineWidth = 6;

      const latLons = [
        // Pole 1 & 2
        { lat: 90, lon: 0 },
        { lat: -90, lon: 0 },
        // Ring 1 (North 26.57°)
        { lat: 26.57, lon: 0 },
        { lat: 26.57, lon: 72 },
        { lat: 26.57, lon: 144 },
        { lat: 26.57, lon: 216 },
        { lat: 26.57, lon: 288 },
        // Ring 2 (South -26.57°)
        { lat: -26.57, lon: 36 },
        { lat: -26.57, lon: 108 },
        { lat: -26.57, lon: 180 },
        { lat: -26.57, lon: 252 },
        { lat: -26.57, lon: 324 },
      ];

      latLons.forEach(({ lat, lon }) => {
        // Map Spherical (lat, lon) to Canvas (x, y)
        const cx = ((lon + 180) / 360) * canvas.width;
        const cy = ((90 - lat) / 180) * canvas.height;
        const radius = 105;

        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          const px = cx + radius * Math.cos(angle);
          const py = cy + radius * Math.sin(angle);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Realistic Fine Seam Lines Between Panels
      ctx.strokeStyle = 'rgba(25, 30, 35, 0.45)';
      ctx.lineWidth = 3.5;

      for (let x = 0; x < canvas.width; x += 180) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 30, canvas.height * 0.33, x - 30, canvas.height * 0.66, x, canvas.height);
        ctx.stroke();
      }

      for (let y = 0; y < canvas.height; y += 170) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Create Equirectangular Color Map
      const map = new THREE.CanvasTexture(canvas);
      map.wrapS = THREE.RepeatWrapping;
      map.wrapT = THREE.ClampToEdgeWrapping;

      // Create Matching Bump Map for Panel Seams
      const bumpCanvas = document.createElement('canvas');
      bumpCanvas.width = 1024;
      bumpCanvas.height = 512;
      const bCtx = bumpCanvas.getContext('2d');
      bCtx.fillStyle = '#808080';
      bCtx.fillRect(0, 0, bumpCanvas.width, bumpCanvas.height);
      bCtx.drawImage(canvas, 0, 0, bumpCanvas.width, bumpCanvas.height);

      const bumpMap = new THREE.CanvasTexture(bumpCanvas);
      bumpMap.wrapS = THREE.RepeatWrapping;
      bumpMap.wrapT = THREE.ClampToEdgeWrapping;

      return { map, bumpMap };
    };

    const { map, bumpMap } = createMatchBallTextures();

    // --- 4. REALISTIC PBR FOOTBALL MATERIAL (MATTE SYNTHETIC LEATHER) ---
    const footballGroup = new THREE.Group();

    const sphereGeo = new THREE.SphereGeometry(1.6, 64, 64);
    const footballMat = new THREE.MeshStandardMaterial({
      map: map,
      bumpMap: bumpMap,
      bumpScale: 0.025,
      roughness: 0.38, // Matte leather finish, NOT plastic
      metalness: 0.0,
      clearcoat: 0.05,
      clearcoatRoughness: 0.2
    });

    const footballMesh = new THREE.Mesh(sphereGeo, footballMat);
    footballGroup.add(footballMesh);
    scene.add(footballGroup);

    // --- 5. SOFT CONTACT SHADOW MESH BELOW BALL ---
    const shadowGeo = new THREE.PlaneGeometry(3.5, 3.5);
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    const grad = sCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.75)');
    grad.addColorStop(0.4, 'rgba(0, 0, 0, 0.35)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 256, 256);

    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false
    });

    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -2.15;
    scene.add(shadowMesh);

    // --- 6. PHYSICS INERTIA & TRACKBALL ROTATION ---
    let isPointerDown = false;
    let previousPointerPos = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0.002 }; // Subtle initial spin
    let targetParallax = { x: 0, y: 0 };
    let currentParallax = { x: 0, y: 0 };
    let animFrameId = null;
    let clock = new THREE.Clock();

    const DAMPING = 0.95;
    const IDLE_VELOCITY_Y = 0.0018;

    const onPointerDown = (e) => {
      isPointerDown = true;
      setIsDragging(true);
      previousPointerPos = { x: e.clientX, y: e.clientY };
      velocity = { x: 0, y: 0 };

      // Micro scale compression feedback
      footballGroup.scale.set(0.97, 0.97, 0.97);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.3;
      const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.3;
      targetParallax = { x: relX, y: -relY };

      if (!isPointerDown) return;

      const deltaX = e.clientX - previousPointerPos.x;
      const deltaY = e.clientY - previousPointerPos.y;

      const rotSpeed = 0.007;
      velocity.x = deltaY * rotSpeed;
      velocity.y = deltaX * rotSpeed;

      footballMesh.rotation.x += velocity.x;
      footballMesh.rotation.y += velocity.y;

      previousPointerPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      setIsDragging(false);

      footballGroup.scale.set(1, 1, 1);
    };

    const onDoubleClick = () => {
      velocity.y = 0.25; // Easter egg fast spin
      velocity.x = (Math.random() - 0.5) * 0.08;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('dblclick', onDoubleClick);

    // --- 7. ANIMATION LOOP ---
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      if (!isPointerDown) {
        footballMesh.rotation.x += velocity.x;
        footballMesh.rotation.y += velocity.y;

        velocity.x *= DAMPING;
        velocity.y *= DAMPING;

        if (Math.abs(velocity.x) < 0.0001) velocity.x = 0;
        if (Math.abs(velocity.y) < IDLE_VELOCITY_Y) {
          velocity.y += (IDLE_VELOCITY_Y - velocity.y) * 0.05;
        }

        // Subtle Bobbing Motion
        footballGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.06;

        // Subtle Parallax
        currentParallax.x += (targetParallax.x - currentParallax.x) * 0.05;
        currentParallax.y += (targetParallax.y - currentParallax.y) * 0.05;
        footballGroup.rotation.x = currentParallax.y;
        footballGroup.rotation.z = -currentParallax.x;

        // Dynamic Shadow Scale
        const shadowScale = 1 - (footballGroup.position.y * 0.25);
        shadowMesh.scale.set(shadowScale, shadowScale, 1);
      }

      renderer.render(scene, camera);
      animFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('dblclick', onDoubleClick);
      window.removeEventListener('resize', handleResize);

      sphereGeo.dispose();
      footballMat.dispose();
      map.dispose();
      bumpMap.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <div 
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        className={`w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 transition-transform duration-300 ${
          isHovered ? 'scale-105' : 'scale-100'
        }`}
      />

      <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em] opacity-60 mt-1 pointer-events-none">
        GRAB & FLICK TO SPIN ⚽
      </span>
    </div>
  );
};
