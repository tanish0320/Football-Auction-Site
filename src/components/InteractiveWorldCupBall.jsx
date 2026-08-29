import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const InteractiveWorldCupBall = ({ selectedBall }) => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // References to persistent Three.js objects
  const sceneRef = useRef(null);
  const footballMeshRef = useRef(null);
  const footballGroupRef = useRef(null);
  const isTransitioningRef = useRef(false);

  // Initialize Three.js WebGL Scene ONCE
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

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

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xdde2e8, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(-4, 5, 4);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe8ecef, 0.6);
    fillLight.position.set(4, 4, -2);
    scene.add(fillLight);

    const groundReflect = new THREE.DirectionalLight(0x2a3828, 0.25);
    groundReflect.position.set(0, -5, 1);
    scene.add(groundReflect);

    // --- FOOTBALL MESH & GROUP ---
    const footballGroup = new THREE.Group();
    footballGroupRef.current = footballGroup;

    const sphereGeo = new THREE.SphereGeometry(1.6, 64, 64);
    const footballMat = new THREE.MeshStandardMaterial({
      roughness: 0.35,
      metalness: 0.0,
      clearcoat: 0.08,
      clearcoatRoughness: 0.2
    });

    const footballMesh = new THREE.Mesh(sphereGeo, footballMat);
    footballMeshRef.current = footballMesh;
    footballGroup.add(footballMesh);
    scene.add(footballGroup);

    // --- SOFT CONTACT SHADOW ---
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

    // --- PHYSICS & INERTIA STATE ---
    let isPointerDown = false;
    let previousPointerPos = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0.002 };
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

      footballGroup.scale.set(0.96, 0.96, 0.96);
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
      velocity.y = 0.28; // Easter egg fast spin
      velocity.x = (Math.random() - 0.5) * 0.08;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('dblclick', onDoubleClick);

    // --- ANIMATION LOOP ---
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      if (!isPointerDown && !isTransitioningRef.current) {
        footballMesh.rotation.x += velocity.x;
        footballMesh.rotation.y += velocity.y;

        velocity.x *= DAMPING;
        velocity.y *= DAMPING;

        if (Math.abs(velocity.x) < 0.0001) velocity.x = 0;
        if (Math.abs(velocity.y) < IDLE_VELOCITY_Y) {
          velocity.y += (IDLE_VELOCITY_Y - velocity.y) * 0.05;
        }

        // Bobbing Motion
        footballGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.06;

        // Mouse Parallax
        currentParallax.x += (targetParallax.x - currentParallax.x) * 0.05;
        currentParallax.y += (targetParallax.y - currentParallax.y) * 0.05;
        footballGroup.rotation.x = currentParallax.y;
        footballGroup.rotation.z = -currentParallax.x;

        // Shadow scale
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
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  // Update Texture Map & Execute Transition Animation when selectedBall changes
  useEffect(() => {
    if (!footballMeshRef.current || !selectedBall) return;

    isTransitioningRef.current = true;

    // 1. Fast spin + shrink out phase
    let startTime = performance.now();
    const duration = 600;

    const animateTransition = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);

      if (progress < 0.5) {
        // Shrink & spin fast
        const p1 = progress / 0.5;
        if (footballGroupRef.current) {
          footballGroupRef.current.scale.set(1 - p1 * 0.3, 1 - p1 * 0.3, 1 - p1 * 0.3);
        }
        if (footballMeshRef.current) {
          footballMeshRef.current.rotation.y += 0.15;
        }
        requestAnimationFrame(animateTransition);
      } else if (progress === 0.5 || (progress > 0.5 && progress < 0.55)) {
        // Swap Texture Map
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');

        selectedBall.renderTexture(canvas, ctx);

        const newTexture = new THREE.CanvasTexture(canvas);
        newTexture.wrapS = THREE.RepeatWrapping;
        newTexture.wrapT = THREE.ClampToEdgeWrapping;

        if (footballMeshRef.current.material.map) {
          footballMeshRef.current.material.map.dispose();
        }
        footballMeshRef.current.material.map = newTexture;
        footballMeshRef.current.material.needsUpdate = true;

        requestAnimationFrame(animateTransition);
      } else {
        // Grow & settle phase
        const p2 = (progress - 0.5) / 0.5;
        if (footballGroupRef.current) {
          footballGroupRef.current.scale.set(0.7 + p2 * 0.3, 0.7 + p2 * 0.3, 0.7 + p2 * 0.3);
        }
        if (footballMeshRef.current) {
          footballMeshRef.current.rotation.y += (1 - p2) * 0.08;
        }

        if (progress < 1) {
          requestAnimationFrame(animateTransition);
        } else {
          if (footballGroupRef.current) {
            footballGroupRef.current.scale.set(1, 1, 1);
          }
          isTransitioningRef.current = false;
        }
      }
    };

    requestAnimationFrame(animateTransition);
  }, [selectedBall]);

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
