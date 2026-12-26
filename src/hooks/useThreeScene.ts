import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type ThreeRefs = {
  scene: THREE.Scene;
  camera: THREE.Camera;
  renderer: THREE.WebGLRenderer;
};

/**
 * Shared Three.js lifecycle hook for all scene components.
 *
 * Responsibilities:
 * - Renderer/scene/camera creation
 * - DevicePixelRatio capping (max 2, protects mobile battery)
 * - Resize handling (responsive to parent size, not just window)
 * - Visibility API: pauses render loop when tab is hidden
 * - WebGL context-loss handling: pauses on lost, resumes on restored
 * - Proper cleanup: cancels RAF, removes listeners, disposes Three.js objects
 *
 * The user supplies a `setup` function (called once) and an `update` function
 * (called each frame before rendering) — both receive the live Three.js refs.
 */
export function useThreeScene(
  canvasRef: React.RefObject<HTMLCanvasElement>,
  setup: (three: ThreeRefs) => void,
  update: (three: ThreeRefs) => void,
  dependencies: React.DependencyList = []
): void {
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.Camera | null>(null);
  const isMountedRef = useRef(false);
  const isVisibleRef = useRef(!document.hidden);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const handleVisibilityChange = () => {
      isVisibleRef.current = !document.hidden;
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    isVisibleRef.current = !document.hidden;

    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    // Create renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap DPR at 2
    renderer.setSize(parent.clientWidth, parent.clientHeight);

    // Create scene and camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, parent.clientWidth / parent.clientHeight, 0.1, 100);
    camera.position.z = 5;

    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    isMountedRef.current = true;

    // User setup
    try {
      setup({ scene, camera, renderer });
    } catch (error) {
      console.error('Error in Three.js scene setup:', error);
    }

    // WebGL context loss handling
    const handleContextLost = (event: WebGLContextEvent) => {
      event.preventDefault();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = undefined;
      }
    };

    const handleContextRestored = () => {
      if (rendererRef.current) {
        rendererRef.current.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        const size = rendererRef.current.getSize(new THREE.Vector2());
        rendererRef.current.setSize(size.width, size.height);
      }
      // Restart animation loop
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);

    // Resize handling
    const handleResize = () => {
      if (!parent || !rendererRef.current || !cameraRef.current) return;

      const width = parent.clientWidth;
      const height = parent.clientHeight;
      rendererRef.current.setSize(width, height);
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    const animate = () => {
      if (!isMountedRef.current) return;

      if (isVisibleRef.current) {
        try {
          update({ scene: sceneRef.current!, camera: cameraRef.current!, renderer: rendererRef.current! });
          rendererRef.current?.render(sceneRef.current!, cameraRef.current!);
        } catch (error) {
          // Render errors often happen during context loss — ignore
          console.warn('Render error (possibly context loss):', error);
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    // Start animation loop
    animationFrameRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      isMountedRef.current = false;

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      // Remove event listeners
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      // Dispose three.js objects
      if (sceneRef.current) {
        sceneRef.current.traverse((object) => {
          const mesh = object as THREE.Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
          if (mesh.material) {
            const material = mesh.material;
            if (Array.isArray(material)) {
              material.forEach((m) => m.dispose());
            } else {
              material.dispose();
            }
          }
        });
        sceneRef.current.clear();
      }

      if (rendererRef.current) {
        rendererRef.current.dispose();
        rendererRef.current = null;
      }

      sceneRef.current = null;
      cameraRef.current = null;
    };
  }, [setup, update, ...dependencies]);
}