import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron } from '@react-three/drei'
import { useRef } from 'react'

function ThreeOrb() {
  const ref = useRef(null)

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.32
      ref.current.rotation.y += delta * 0.45
    }
  })

  return (
    <Float speed={2.2} rotationIntensity={1.6} floatIntensity={2}>
      <Icosahedron ref={ref} args={[1.35, 1]}>
        <meshStandardMaterial color="#4cc9f0" wireframe emissive="#7b2cff" emissiveIntensity={0.6} />
      </Icosahedron>
    </Float>
  )
}

export default function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 55 }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 3, 3]} intensity={1.6} color="#00d4ff" />
      <ThreeOrb />
    </Canvas>
  )
}
