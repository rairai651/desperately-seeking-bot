import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei'
import gsap from 'gsap'
import MascotModel from './MascotModel'
import DynamicRope from './DynamicRope'

const LEDGE_Y = -0.62
const LEDGE_TOP_Z = -0.22
const LEDGE_DEPTH = 0.88

function DockLedge({ glowRef }) {
  return (
    <group position={[0, LEDGE_Y - 0.055, LEDGE_TOP_Z]}>
      <RoundedBox args={[2.35, 0.11, LEDGE_DEPTH]} radius={0.04} smoothness={4} receiveShadow>
        <meshPhysicalMaterial
          color="#072227"
          metalness={0.4}
          roughness={0.22}
          clearcoat={0.85}
          clearcoatRoughness={0.18}
          transparent
          opacity={0.92}
        />
      </RoundedBox>
      <mesh position={[0, 0.056, LEDGE_DEPTH / 2 - 0.02]}>
        <boxGeometry args={[2.22, 0.014, 0.025]} />
        <meshStandardMaterial
          ref={glowRef}
          color="#3ef7ef"
          emissive="#1ef0e6"
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function MascotDirector({ playKey, reducedMotion, onSettled }) {
  const { size } = useThree()
  const rigRef = useRef({})
  const glowRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const blinkRef = useRef({ next: 2.2, timer: -1, double: false })

  const robotScale = size.width < 390 ? 0.68 : size.width < 460 ? 0.74 : 0.80
  const seatedHipY = LEDGE_Y + 0.12 * robotScale

  const stateRef = useRef({
    phase: reducedMotion ? 'idle' : 'idle',
    x: 0,
    y: seatedHipY,
    z: 0.02,
    rx: 0,
    ry: 0,
    rz: 0,
    squashY: 1,
    squashXZ: 1,
    torsoRx: 0.04,
    torsoY: 0,
    headRx: 0,
    headRy: 0,
    headRz: 0,
    lArmRx: -0.32,
    lArmRz: 0.24,
    lForeRx: -0.36,
    rArmRx: -0.32,
    rArmRz: -0.24,
    rForeRx: -0.36,
    lThighRx: -1.56,
    lShinRx: 1.54,
    rThighRx: -1.56,
    rShinRx: 1.54,
    ropeVisible: false,
    ropeAttached: false,
    ropeRetract: 1,
    ropeSway: 0,
    ropeEndX: 0,
    ropeEndY: 5.4,
    releaseX: 0,
    releaseY: 1.5,
    ledgeGlow: 1.1,
  })

  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      pointerRef.current.x = Math.max(-1, Math.min(1, nx))
      pointerRef.current.y = Math.max(-1, Math.min(1, ny))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    const s = stateRef.current
    if (reducedMotion || playKey === 0) {
      s.phase = 'idle'
      s.x = 0
      s.y = seatedHipY
      s.z = 0.02
      s.rx = 0
      s.ry = 0
      s.rz = 0
      s.squashY = 1
      s.squashXZ = 1
      s.torsoRx = 0.04
      s.lArmRx = -0.32
      s.lArmRz = 0.24
      s.lForeRx = -0.36
      s.rArmRx = -0.32
      s.rArmRz = -0.24
      s.rForeRx = -0.36
      s.lThighRx = -1.56
      s.lShinRx = 1.54
      s.rThighRx = -1.56
      s.rShinRx = 1.54
      s.ropeVisible = false
      s.ropeAttached = false
      s.ropeRetract = 1
      s.ledgeGlow = 1.1
      onSettled?.(true)
      return
    }

    onSettled?.(false)
    const tl = gsap.timeline({
      onComplete: () => {
        s.phase = 'idle'
        s.ropeVisible = false
        onSettled?.(true)
      },
    })

    s.phase = 'enter'
    s.x = 0.35
    s.y = 4.95
    s.z = -0.05
    s.rx = 0
    s.ry = -0.18
    s.rz = -0.12
    s.squashY = 1
    s.squashXZ = 1
    s.torsoRx = -0.12
    s.headRx = -0.28
    s.headRy = 0.1
    s.lArmRx = -2.65
    s.lArmRz = 0.48
    s.lForeRx = -0.35
    s.rArmRx = -2.65
    s.rArmRz = -0.48
    s.rForeRx = -0.35
    s.lThighRx = -0.18
    s.lShinRx = 0.35
    s.rThighRx = 0.08
    s.rShinRx = 0.28
    s.ropeVisible = true
    s.ropeAttached = false
    s.ropeRetract = 0
    s.ropeSway = -0.15
    s.ropeEndX = 0.2
    s.ropeEndY = 6.0
    s.ledgeGlow = 0.9

    // 0.0 - 0.85s: Rope drops down from top of viewport
    tl.to(s, {
      ropeEndY: 3.1,
      ropeEndX: 0.12,
      ropeSway: 0.22,
      duration: 0.85,
      ease: 'power3.out',
    }, 0)

    // 0.55 - 2.65s: Robot swings smoothly down holding the rope
    tl.call(() => { s.ropeAttached = true }, null, 0.55)
    tl.to(s, {
      y: 1.55,
      duration: 2.1,
      ease: 'power2.out',
    }, 0.55)
    tl.to(s, {
      x: -0.46,
      rz: 0.19,
      ropeSway: -0.24,
      lThighRx: 0.25,
      rThighRx: 0.08,
      lShinRx: 0.55,
      rShinRx: 0.42,
      ry: 0.14,
      duration: 0.72,
      ease: 'sine.inOut',
    }, 0.65)
    tl.to(s, {
      x: 0.34,
      rz: -0.15,
      ropeSway: 0.16,
      lThighRx: -0.24,
      rThighRx: -0.06,
      lShinRx: 0.42,
      rShinRx: 0.52,
      ry: -0.1,
      duration: 0.68,
      ease: 'sine.inOut',
    }, 1.37)
    tl.to(s, {
      x: -0.06,
      rz: 0.04,
      ropeSway: -0.06,
      ry: 0,
      duration: 0.6,
      ease: 'sine.inOut',
    }, 2.05)

    // 2.65 - 3.0s: Pre-flip anticipation crouch
    tl.to(s, {
      y: 1.34,
      torsoRx: 0.26,
      headRx: -0.22,
      lThighRx: -0.78,
      rThighRx: -0.78,
      lShinRx: 1.05,
      rShinRx: 1.05,
      squashY: 0.94,
      squashXZ: 1.05,
      duration: 0.35,
      ease: 'power2.inOut',
    }, 2.65)

    // 3.0s: Release rope and launch into cinematic 360° backflip
    tl.call(() => {
      s.ropeAttached = false
      s.releaseX = s.x
      s.releaseY = s.y + 0.95
    }, null, 3.0)
    tl.to(s, {
      ropeRetract: 1,
      duration: 0.7,
      ease: 'power3.in',
    }, 3.0)

    // Parabolic vertical arc (rise -> fall to ledge)
    tl.to(s, {
      y: 2.08,
      x: 0,
      z: 0.12,
      squashY: 1.06,
      squashXZ: 0.95,
      duration: 0.42,
      ease: 'power2.out',
    }, 3.0)
    tl.to(s, {
      y: seatedHipY,
      z: 0.02,
      squashY: 1.0,
      squashXZ: 1.0,
      duration: 0.56,
      ease: 'power2.in',
    }, 3.42)

    // Complete smooth 360° backward flip (negative X rotation)
    tl.to(s, {
      rx: -Math.PI * 2,
      duration: 0.96,
      ease: 'power2.inOut',
    }, 3.02)

    // Tuck mid-flip then open into seated landing posture
    tl.to(s, {
      torsoRx: 0.36,
      lArmRx: -1.15,
      lArmRz: 0.12,
      lForeRx: -1.35,
      rArmRx: -1.15,
      rArmRz: -0.12,
      rForeRx: -1.35,
      lThighRx: -2.05,
      rThighRx: -2.05,
      lShinRx: 2.15,
      rShinRx: 2.15,
      duration: 0.38,
      ease: 'power2.out',
    }, 3.04)
    tl.to(s, {
      torsoRx: 0.08,
      headRx: 0.06,
      lArmRx: -0.25,
      lArmRz: 0.34,
      lForeRx: -0.35,
      rArmRx: -0.25,
      rArmRz: -0.34,
      rForeRx: -0.35,
      lThighRx: -1.56,
      rThighRx: -1.56,
      lShinRx: 1.25,
      rShinRx: 1.25,
      duration: 0.42,
      ease: 'power2.out',
    }, 3.55)

    // 3.98 - 4.78s: Impact squash, bounce, edge glow & leg settle
    tl.to(s, {
      squashY: 0.85,
      squashXZ: 1.09,
      torsoRx: 0.24,
      headRx: 0.14,
      ledgeGlow: 2.5,
      lShinRx: 1.72,
      rShinRx: 1.66,
      duration: 0.13,
      ease: 'power2.out',
    }, 3.98)
    tl.to(s, {
      squashY: 1.05,
      squashXZ: 0.97,
      torsoRx: -0.02,
      lShinRx: 1.38,
      rShinRx: 1.48,
      lArmRz: 0.22,
      rArmRz: -0.22,
      duration: 0.22,
      ease: 'power2.out',
    }, 4.11)
    tl.to(s, {
      squashY: 1.0,
      squashXZ: 1.0,
      torsoRx: 0.04,
      headRx: 0,
      ledgeGlow: 1.15,
      lShinRx: 1.54,
      rShinRx: 1.54,
      lArmRx: -0.32,
      lArmRz: 0.24,
      rArmRx: -0.32,
      rArmRz: -0.24,
      duration: 0.45,
      ease: 'elastic.out(1, 0.5)',
    }, 4.33)

    return () => {
      tl.kill()
    }
  }, [playKey, reducedMotion, seatedHipY, onSettled])

  useFrame((clockState, delta) => {
    const rig = rigRef.current
    if (!rig.root) return

    const s = stateRef.current
    const t = clockState.clock.getElapsedTime()
    const dt = Math.min(delta, 0.05)

    // Blink logic (runs in both idle and settle)
    const blink = blinkRef.current
    let eyeScaleY = 1
    if (t > blink.next && blink.timer < 0) {
      blink.timer = 0
      blink.double = Math.random() < 0.22
    }
    if (blink.timer >= 0) {
      blink.timer += dt
      const dur = 0.18
      if (blink.timer < dur) {
        const p = Math.sin((blink.timer / dur) * Math.PI)
        eyeScaleY = 1 - p * 0.92
      } else {
        blink.timer = -1
        blink.next = t + (blink.double ? 0.16 : 2.6 + Math.random() * 2.8)
        blink.double = false
      }
    }

    if (s.phase === 'idle' && !reducedMotion) {
      const breath = Math.sin(t * 2.1)
      const lookX = pointerRef.current.x * 0.28 + Math.sin(t * 0.65) * 0.12
      const lookY = pointerRef.current.y * 0.16 + Math.sin(t * 0.42) * 0.06
      const headTilt = Math.sin(t * 0.55) * 0.075

      s.headRy += (lookX - s.headRy) * Math.min(1, dt * 4.5)
      s.headRx += (lookY - s.headRx) * Math.min(1, dt * 4.5)
      s.headRz += (headTilt - s.headRz) * Math.min(1, dt * 3.5)

      rig.root.position.set(s.x, seatedHipY, s.z)
      rig.root.rotation.set(0, 0, 0)
      rig.squash.scale.set(1 - breath * 0.008, 1 + breath * 0.014, 1 - breath * 0.008)

      rig.torso.rotation.x = 0.04 + breath * 0.025
      rig.torso.position.y = 0.10 + breath * 0.01

      rig.head.rotation.set(s.headRx, s.headRy, s.headRz)

      rig.leftUpperArm.rotation.set(-0.32 + Math.sin(t * 1.4) * 0.03, 0, 0.24 + breath * 0.02)
      rig.leftForearm.rotation.set(-0.36 + Math.sin(t * 1.4 + 0.4) * 0.025, 0, 0)
      rig.rightUpperArm.rotation.set(-0.32 - Math.sin(t * 1.3) * 0.03, 0, -0.24 - breath * 0.02)
      rig.rightForearm.rotation.set(-0.36 - Math.sin(t * 1.3 + 0.4) * 0.025, 0, 0)

      rig.leftThigh.rotation.x = -1.56
      rig.rightThigh.rotation.x = -1.56
      rig.leftShin.rotation.x = 1.54 + Math.sin(t * 1.7) * 0.09
      rig.rightShin.rotation.x = 1.54 + Math.sin(t * 1.7 + Math.PI * 0.85) * 0.09
      rig.leftFoot.rotation.x = 0.06 + Math.sin(t * 1.7) * 0.05
      rig.rightFoot.rotation.x = 0.06 + Math.sin(t * 1.7 + Math.PI * 0.85) * 0.05
    } else {
      rig.root.position.set(s.x, s.y, s.z)
      rig.root.rotation.set(s.rx, s.ry, s.rz)
      rig.squash.scale.set(s.squashXZ, s.squashY, s.squashXZ)
      rig.torso.rotation.x = s.torsoRx
      rig.torso.position.y = 0.10 + s.torsoY
      rig.head.rotation.set(s.headRx, s.headRy, s.headRz)

      rig.leftUpperArm.rotation.set(s.lArmRx, 0, s.lArmRz)
      rig.leftForearm.rotation.set(s.lForeRx, 0, 0)
      rig.rightUpperArm.rotation.set(s.rArmRx, 0, s.rArmRz)
      rig.rightForearm.rotation.set(s.rForeRx, 0, 0)

      rig.leftThigh.rotation.x = s.lThighRx
      rig.rightThigh.rotation.x = s.rThighRx
      rig.leftShin.rotation.x = s.lShinRx
      rig.rightShin.rotation.x = s.rShinRx
      rig.leftFoot.rotation.x = 0.06
      rig.rightFoot.rotation.x = 0.06
    }

    if (rig.leftEye && rig.rightEye) {
      rig.leftEye.scale.y = eyeScaleY
      rig.rightEye.scale.y = eyeScaleY
    }

    if (glowRef.current) {
      const pulse = s.phase === 'idle' ? 1.05 + Math.sin(t * 2.0) * 0.18 : s.ledgeGlow
      glowRef.current.emissiveIntensity = pulse
    }
  })

  return (
    <>
      <ambientLight intensity={0.42} color="#b6f3f2" />
      <directionalLight
        position={[3.5, 6.2, 5.5]}
        intensity={2.2}
        color="#e4fffd"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={20}
      />
      <pointLight position={[-3.2, 2.2, 2.4]} intensity={5.5} distance={10} color="#1df2e6" />
      <pointLight position={[2.8, 0.2, -1.8]} intensity={6.5} distance={10} color="#18c7cf" />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.6} position={[0, 6, 4]} scale={[10, 4, 1]} color="#d8fffe" />
        <Lightformer form="circle" intensity={3.2} position={[-6, 3, 2]} scale={4} color="#28f5ea" />
        <Lightformer form="rect" intensity={1.8} position={[6, 2, -2]} rotation={[0, -Math.PI / 2, 0]} scale={[8, 4, 1]} color="#0f8d99" />
        <Lightformer form="ring" intensity={1.4} position={[0, -3, 3]} rotation={[-Math.PI / 2, 0, 0]} scale={7} color="#0b555c" />
      </Environment>

      <DockLedge glowRef={glowRef} />
      <MascotModel rigRef={rigRef} scale={robotScale} />
      <DynamicRope stateRef={stateRef} rigRef={rigRef} />

      <ContactShadows
        position={[0, LEDGE_Y + 0.004, LEDGE_TOP_Z + 0.05]}
        opacity={0.62}
        scale={2.6}
        blur={2.1}
        far={2.2}
        color="#021014"
        frames={2}
      />
    </>
  )
}

export default function MascotEntranceScene({ playKey, className = '' }) {
  const hostRef = useRef(null)
  const [inView, setInView] = useState(true)
  const [settled, setSettled] = useState(playKey === 0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = hostRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={hostRef}
      aria-label="Animated 3D Desperately Seeking Bot mascot"
      className={`pointer-events-none select-none ${settled ? 'z-10' : 'z-50'} ${className}`}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        camera={{ position: [0, 1.45, 11.2], fov: 32, near: 0.1, far: 40 }}
        onCreated={({ camera }) => camera.lookAt(0, 1.35, 0)}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%' }}
      >
        <MascotDirector
          playKey={playKey}
          reducedMotion={reducedMotion}
          onSettled={setSettled}
        />
      </Canvas>
    </div>
  )
}
