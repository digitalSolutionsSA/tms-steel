import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function SteelParticles() {
  const meshRef = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => {
    const count = 600
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const redColor = new THREE.Color('#D93B3B')
    const steelColor = new THREE.Color('#555555')

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8
      const isRed = Math.random() < 0.15
      const c = isRed ? redColor : steelColor
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.04
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.02) * 0.1
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

function FloatingBeams() {
  const group = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.rotation.z = clock.getElapsedTime() * 0.015
    group.current.rotation.y = clock.getElapsedTime() * 0.02
  })

  const beams = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
      ] as [number, number, number],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
      length: 0.8 + Math.random() * 2,
      isRed: i < 3,
    }))
  }, [])

  return (
    <group ref={group}>
      {beams.map((b, i) => (
        <mesh key={i} position={b.position} rotation={b.rotation}>
          <boxGeometry args={[b.length, 0.015, 0.015]} />
          <meshStandardMaterial
            color={b.isRed ? '#D93B3B' : '#3a3a3a'}
            metalness={0.8}
            roughness={0.2}
            emissive={b.isRed ? '#6b1212' : '#000'}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function ThreeBackground() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#D93B3B" />
        <pointLight position={[-5, -5, 3]} intensity={0.5} color="#ffffff" />
        <SteelParticles />
        <FloatingBeams />
      </Canvas>
    </div>
  )
}
