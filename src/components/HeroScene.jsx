import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Outlines } from '@react-three/drei'
import { DataTexture, NearestFilter, RedFormat } from 'three'

// Cel-shaded 3D "</>" floating behind the intro photo. Loaded lazily (desktop only) by Hero.jsx.
// Toon material with a 3-step light ramp plus an ink outline, so it reads like a comic drawing.
// It turns slowly and leans toward the pointer; it only renders while the intro is on screen.

function useToonRamp() {
  return useMemo(() => {
    const tex = new DataTexture(new Uint8Array([90, 170, 255]), 3, 1, RedFormat)
    tex.minFilter = tex.magFilter = NearestFilter
    tex.needsUpdate = true
    return tex
  }, [])
}

function Bar({ position, rotation, size, color, ink, ramp }) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={size} />
      <meshToonMaterial color={color} gradientMap={ramp} />
      <Outlines thickness={0.06} color={ink} />
    </mesh>
  )
}

function Brackets({ pointer, ink }) {
  const group = useRef(null)
  const ramp = useToonRamp()
  const arm = [1.15, 0.32, 0.32]
  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    // Slow spin plus a lean toward the pointer, eased so it never snaps
    const targetY = Math.sin(t * 0.35) * 0.55 + pointer.current.x * 0.5
    const targetX = -0.15 + pointer.current.y * 0.35
    g.rotation.y += (targetY - g.rotation.y) * Math.min(1, delta * 2.5)
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, delta * 2.5)
    g.position.y = Math.sin(t * 0.9) * 0.12
  })
  return (
    <group ref={group} scale={1.95}>
      {/* "<" */}
      <Bar position={[-1.45, 0.34, 0]} rotation={[0, 0, 0.62]} size={arm} color="#7FB8F0" ink={ink} ramp={ramp} />
      <Bar position={[-1.45, -0.34, 0]} rotation={[0, 0, -0.62]} size={arm} color="#7FB8F0" ink={ink} ramp={ramp} />
      {/* "/" */}
      <Bar position={[0, 0, 0]} rotation={[0, 0, -0.35]} size={[0.32, 2.05, 0.32]} color="#F28AB2" ink={ink} ramp={ramp} />
      {/* ">" */}
      <Bar position={[1.45, 0.34, 0]} rotation={[0, 0, -0.62]} size={arm} color="#F5C842" ink={ink} ramp={ramp} />
      <Bar position={[1.45, -0.34, 0]} rotation={[0, 0, 0.62]} size={arm} color="#F5C842" ink={ink} ramp={ramp} />
    </group>
  )
}

export default function HeroScene({ ink }) {
  const wrap = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const move = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (wrap.current) io.observe(wrap.current)
    return () => { window.removeEventListener('pointermove', move); io.disconnect() }
  }, [])

  return (
    <div className="hx-scene" ref={wrap} aria-hidden="true">
      <Canvas dpr={[1, 1.5]} frameloop={visible ? 'always' : 'never'} camera={{ position: [0, 0, 6.2], fov: 38 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <Brackets pointer={pointer} ink={ink} />
      </Canvas>
    </div>
  )
}
