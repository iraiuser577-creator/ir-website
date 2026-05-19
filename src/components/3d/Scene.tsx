import {
  useRef,
  useMemo,
  useEffect,
  Suspense,
  Component,
  ReactNode,
  ErrorInfo,
} from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Environment, Stars, useGLTF } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import * as THREE from "three";

class ErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // We catch the error on purpose when the GLB is missing
    console.warn("Could not load GLB object", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function Scene() {
  return (
    <>
      <color attach="background" args={["#050510"]} />
      <fog attach="fog" args={["#050510", 5, 40]} />
      <Environment preset="city" />

      <MountainTerrain />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <CustomModel />
          </Suspense>
        </ErrorBoundary>
      </Float>

      <Particles />
      <Rain />
      <Stars
        radius={20}
        depth={50}
        count={3000}
        factor={6}
        saturation={0}
        fade
        speed={1}
      />

      <EffectComposer>
        {/* <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} /> */}
        <Bloom luminanceThreshold={0.35} mipmapBlur intensity={0.3} />
        <Noise opacity={0.05} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
}

export function MountainTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry;
      const positions = geometry.attributes.position;
      const colors = new Float32Array(positions.count * 3);

      const colorValley = new THREE.Color("#0c4a6e"); // Deep sky
      const colorMid = new THREE.Color("#0ea5e9"); // Mid sky
      const colorPeak = new THREE.Color("#7dd3fc"); // Light sky
      const tempColor = new THREE.Color();

      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        let z = 0;

        // Center valley
        const valley = Math.min(1, Math.abs(x) / 10);

        // Procedural noise peaks
        z += Math.sin(x * 0.1 + y * 0.1) * 3;
        z += Math.cos(x * 0.3 - y * 0.2) * 2;

        // Large mountains on edges
        z += Math.max(0, Math.abs(x) - 10) * 0.8;
        z += Math.max(0, y - 5) * 0.5; // rising back

        // Jagged low-poly details
        z += (Math.random() - 0.5) * 1.5;

        // Smooth out the center valley
        z *= valley;

        positions.setZ(i, z);

        // Calculate color based on height Z
        const heightRatio = Math.max(0, Math.min(1, (z + 2) / 12));

        if (heightRatio < 0.5) {
          tempColor.lerpColors(colorValley, colorMid, heightRatio * 2);
        } else {
          tempColor.lerpColors(colorMid, colorPeak, (heightRatio - 0.5) * 2);
        }

        // Add slight color variation for texture
        const noise = (Math.random() - 0.5) * 0.1;
        colors[i * 3] = Math.max(0, Math.min(1, tempColor.r + noise));
        colors[i * 3 + 1] = Math.max(0, Math.min(1, tempColor.g + noise));
        colors[i * 3 + 2] = Math.max(0, Math.min(1, tempColor.b + noise));
      }

      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      geometry.computeVertexNormals();
      positions.needsUpdate = true;
    }
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Very slight continuous movement
      const time = state.clock.getElapsedTime();
      const targetRotationX = (state.pointer.y * Math.PI) / 32 - 0.1;
      const targetRotationY =
        (state.pointer.x * Math.PI) / 32 + Math.sin(time * 0.1) * 0.05;

      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotationX,
        2,
        delta,
      );
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotationY,
        2,
        delta,
      );

      // Floating effect
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        -8 + Math.sin(time * 0.5) * 0.5 + state.pointer.y * 1,
        2,
        delta,
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, -8, -15]}>
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100, 64, 64]} />
        <meshStandardMaterial
          ref={materialRef}
          vertexColors={true}
          emissive="#082f49"
          emissiveIntensity={0.2}
          roughness={0.9}
          metalness={0.1}
          flatShading={true}
          wireframe={false}
        />
      </mesh>
    </group>
  );
}

export function Rain() {
  const count = 3000;
  const mesh = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 40,
      y: Math.random() * 40 - 10,
      z: (Math.random() - 0.5) * 40,
      speed: 0.1 + Math.random() * 0.3,
    }));
  }, [count]);

  useFrame(() => {
    particles.forEach((particle, i) => {
      particle.y -= particle.speed;
      if (particle.y < -10) {
        particle.y = 20;
      }

      dummy.position.set(particle.x, particle.y, particle.z);
      dummy.scale.set(1, Math.random() * 2 + 1, 1);
      dummy.updateMatrix();

      if (mesh.current) {
        mesh.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.01, 0.2, 0.01]} />
      <meshBasicMaterial
        color="#0ea5e9"
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

export function Particles() {
  const count = 100;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const light = useRef<THREE.PointLight>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        t: Math.random() * 100,
        factor: 20 + Math.random() * 100,
        speed: 0.005 + Math.random() / 200,
        xFactor: -50 + Math.random() * 100,
        yFactor: -50 + Math.random() * 100,
        zFactor: -50 + Math.random() * 100,
      })),
    [count],
  );

  useFrame((state, delta) => {
    particles.forEach((particle, i) => {
      let { t, speed, xFactor, yFactor, zFactor } = particle;
      t = particle.t += speed / 2;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t) * 0.5;

      const mouseOffsetZ = state.pointer.x * 2;
      const mouseOffsetY = state.pointer.y * 2;

      dummy.position.set(
        (xFactor / 10) * a + mouseOffsetZ,
        (yFactor / 10) * b + mouseOffsetY,
        (zFactor / 10) * a,
      );
      dummy.scale.set(s, s, s);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      if (mesh.current) {
        mesh.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <pointLight ref={light} distance={60} intensity={10} color="#38bdf8" />
      <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color="#bae6fd" transparent opacity={0.8} />
      </instancedMesh>
    </>
  );
}

export function CustomModel() {
  const meshRef = useRef<THREE.Group>(null);

  // Attempt to load '4.glb' if it exists.
  // We use a try block in the background via suspense to load the model from the URL.
  const { scene } = useGLTF("/logo3.glb", true, true);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();

      // Calculate target rotation based on mouse position with subtle float
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6 + time * 0.2; // keep it spinning slowly

      // Smooth interpolation for a modern 'springy' feel
      meshRef.current.rotation.x = THREE.MathUtils.damp(
        meshRef.current.rotation.x,
        targetRotationX,
        4,
        delta,
      );
      meshRef.current.rotation.y = THREE.MathUtils.damp(
        meshRef.current.rotation.y,
        targetRotationY,
        4,
        delta,
      );

      // Add subtle position movement based on mouse
      const targetPositionX = state.pointer.x * 0.5;
      // const targetPositionY = state.pointer.y * 0.5 + Math.sin(time * 2) * 0.1; // adding a subtle hover

      const targetPositionY =
        -1.5 + state.pointer.y * 0.5 + Math.sin(time * 2) * 0.1;

      meshRef.current.position.x = THREE.MathUtils.damp(
        meshRef.current.position.x,
        targetPositionX,
        3,
        delta,
      );
      meshRef.current.position.y = THREE.MathUtils.damp(
        meshRef.current.position.y,
        targetPositionY,
        3,
        delta,
      );
    }
  });

  return (
    <group ref={meshRef}>
      <primitive object={scene} scale={[1.5, 1.5, 1.5]} />
    </group>
  );
}
