import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'

function createSpeakerEyeTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#051a20'
  ctx.fillRect(0, 0, size, size)

  const cx = size / 2
  const cy = size / 2
  const rad = size * 0.45

  const bgGrad = ctx.createRadialGradient(cx, cy - 18, 10, cx, cy, rad)
  bgGrad.addColorStop(0, '#0f4c54')
  bgGrad.addColorStop(0.75, '#072a31')
  bgGrad.addColorStop(1, '#031317')
  ctx.fillStyle = bgGrad
  ctx.beginPath()
  ctx.arc(cx, cy, rad, 0, Math.PI * 2)
  ctx.fill()

  const step = 10
  for (let y = 14; y < size - 14; y += step) {
    const rowShift = Math.floor(y / step) % 2 === 0 ? 0 : step / 2
    for (let x = 14; x < size - 14; x += step) {
      const px = x + rowShift
      const dist = Math.hypot(px - cx, y - cy)
      if (dist < rad - 6) {
        const falloff = 1 - dist / rad
        ctx.fillStyle = `rgba(56, 245, 236, ${0.42 + falloff * 0.55})`
        ctx.beginPath()
        ctx.arc(px, y, 2.3 + falloff * 0.9, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function createJointMeshTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#091014'
  ctx.fillRect(0, 0, size, size)

  const step = 12
  for (let y = 0; y < size; y += step) {
    const shift = (y / step) % 2 === 0 ? 0 : step / 2
    for (let x = 0; x < size; x += step) {
      ctx.fillStyle = '#6f8790'
      ctx.beginPath()
      ctx.arc(x + shift, y + 4, 2.2, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function Arm({ side, rigRef, tealMat, darkJointMat, darkTrimMat, glowMat }) {
  const isLeft = side === 1
  const prefix = isLeft ? 'left' : 'right'

  return (
    <group
      ref={(el) => { rigRef.current[`${prefix}UpperArm`] = el }}
      position={[side * 0.40, 0.45, 0]}
    >
      <mesh material={darkJointMat} castShadow>
        <sphereGeometry args={[0.105, 20, 20]} />
      </mesh>
      <mesh position={[side * 0.045, 0.02, 0]} material={tealMat} castShadow receiveShadow>
        <capsuleGeometry args={[0.11, 0.06, 12, 24]} />
      </mesh>
      <mesh position={[side * 0.045, -0.145, 0]} material={darkJointMat} castShadow>
        <cylinderGeometry args={[0.064, 0.06, 0.21, 18]} />
      </mesh>

      <group
        ref={(el) => { rigRef.current[`${prefix}Forearm`] = el }}
        position={[side * 0.045, -0.25, 0]}
      >
        <mesh material={darkJointMat} castShadow>
          <sphereGeometry args={[0.062, 16, 16]} />
        </mesh>
        <mesh position={[0, -0.135, 0]} material={tealMat} castShadow receiveShadow>
          <cylinderGeometry args={[0.088, 0.072, 0.25, 24]} />
        </mesh>
        <mesh position={[0, -0.26, 0]} material={darkTrimMat}>
          <torusGeometry args={[0.064, 0.014, 10, 20]} />
        </mesh>

        <group
          ref={(el) => { rigRef.current[`${prefix}Hand`] = el }}
          position={[0, -0.31, 0]}
        >
          <RoundedBox args={[0.125, 0.125, 0.105]} radius={0.045} smoothness={4} material={tealMat} castShadow>
          </RoundedBox>
          <mesh position={[-side * 0.06, 0.01, 0.03]} rotation={[0.4, 0, side * 0.5]} material={tealMat}>
            <capsuleGeometry args={[0.022, 0.04, 6, 10]} />
          </mesh>
          <mesh position={[0, -0.055, 0.025]} rotation={[0.35, 0, 0]} material={darkTrimMat}>
            <RoundedBox args={[0.095, 0.05, 0.06]} radius={0.02} smoothness={2} />
          </mesh>
          <mesh position={[0, -0.06, 0.06]} material={glowMat}>
            <sphereGeometry args={[0.016, 10, 10]} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

function Leg({ side, rigRef, tealMat, darkJointMat, darkTrimMat, glowMat }) {
  const isLeft = side === 1
  const prefix = isLeft ? 'left' : 'right'

  return (
    <group
      ref={(el) => { rigRef.current[`${prefix}Thigh`] = el }}
      position={[side * 0.19, -0.03, 0]}
    >
      <mesh material={darkJointMat} castShadow>
        <sphereGeometry args={[0.088, 18, 18]} />
      </mesh>
      <mesh position={[0, -0.175, 0]} material={tealMat} castShadow receiveShadow>
        <capsuleGeometry args={[0.094, 0.17, 12, 24]} />
      </mesh>

      <group
        ref={(el) => { rigRef.current[`${prefix}Shin`] = el }}
        position={[0, -0.34, 0]}
      >
        <mesh material={darkJointMat} castShadow>
          <sphereGeometry args={[0.076, 16, 16]} />
        </mesh>
        <mesh position={[0, -0.165, 0]} material={tealMat} castShadow receiveShadow>
          <cylinderGeometry args={[0.084, 0.102, 0.29, 24]} />
        </mesh>

        <group
          ref={(el) => { rigRef.current[`${prefix}Foot`] = el }}
          position={[0, -0.33, 0]}
        >
          <mesh position={[0, -0.005, 0]} material={darkTrimMat}>
            <cylinderGeometry args={[0.075, 0.082, 0.05, 18]} />
          </mesh>
          <RoundedBox
            args={[0.20, 0.115, 0.30]}
            radius={0.048}
            smoothness={4}
            position={[0, -0.045, 0.065]}
            material={tealMat}
            castShadow
            receiveShadow
          />
          <RoundedBox
            args={[0.185, 0.02, 0.285]}
            radius={0.008}
            smoothness={2}
            position={[0, -0.098, 0.065]}
            material={glowMat}
          />
        </group>
      </group>
    </group>
  )
}

export default function MascotModel({ rigRef, scale = 0.8 }) {
  const textures = useMemo(() => ({
    eye: createSpeakerEyeTexture(),
    joint: createJointMeshTexture(),
  }), [])

  const materials = useMemo(() => {
    const teal = new THREE.MeshPhysicalMaterial({
      color: '#1eb7b9',
      metalness: 0.22,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.9,
      envMapIntensity: 1.35,
    })

    const darkVisor = new THREE.MeshPhysicalMaterial({
      color: '#031217',
      metalness: 0.45,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.7,
    })

    const darkTrim = new THREE.MeshStandardMaterial({
      color: '#081b21',
      metalness: 0.55,
      roughness: 0.32,
    })

    const darkJoint = new THREE.MeshStandardMaterial({
      map: textures.joint,
      color: '#c8d6db',
      metalness: 0.65,
      roughness: 0.36,
    })

    const glow = new THREE.MeshStandardMaterial({
      color: '#5cfaf2',
      emissive: '#22f2e8',
      emissiveIntensity: 1.9,
      toneMapped: false,
      roughness: 0.2,
    })

    const eyeDisc = new THREE.MeshStandardMaterial({
      map: textures.eye,
      emissiveMap: textures.eye,
      emissive: '#58faf2',
      emissiveIntensity: 1.35,
      toneMapped: false,
      roughness: 0.25,
    })

    return { teal, darkVisor, darkTrim, darkJoint, glow, eyeDisc }
  }, [textures])

  useEffect(() => {
    return () => {
      textures.eye.dispose()
      textures.joint.dispose()
      Object.values(materials).forEach((m) => m.dispose())
    }
  }, [textures, materials])

  return (
    <group
      ref={(el) => { rigRef.current.root = el }}
      scale={[scale, scale, scale]}
    >
      <group ref={(el) => { rigRef.current.squash = el }}>
        <RoundedBox
          args={[0.56, 0.26, 0.44]}
          radius={0.115}
          smoothness={5}
          position={[0, 0.01, 0]}
          material={materials.teal}
          castShadow
          receiveShadow
        />

        <Leg side={1} rigRef={rigRef} tealMat={materials.teal} darkJointMat={materials.darkJoint} darkTrimMat={materials.darkTrim} glowMat={materials.glow} />
        <Leg side={-1} rigRef={rigRef} tealMat={materials.teal} darkJointMat={materials.darkJoint} darkTrimMat={materials.darkTrim} glowMat={materials.glow} />

        <group ref={(el) => { rigRef.current.torso = el }} position={[0, 0.10, 0]}>
          <RoundedBox
            args={[0.59, 0.24, 0.45]}
            radius={0.095}
            smoothness={4}
            position={[0, 0.16, 0]}
            material={materials.teal}
            castShadow
            receiveShadow
          />
          <RoundedBox
            args={[0.555, 0.024, 0.43]}
            radius={0.01}
            smoothness={2}
            position={[0, 0.285, 0]}
            material={materials.darkTrim}
          />
          <RoundedBox
            args={[0.68, 0.30, 0.50]}
            radius={0.125}
            smoothness={5}
            position={[0, 0.43, 0]}
            material={materials.teal}
            castShadow
            receiveShadow
          />
          <mesh position={[0, 0.59, 0]} material={materials.teal} castShadow>
            <cylinderGeometry args={[0.16, 0.21, 0.055, 24]} />
          </mesh>

          <Arm side={1} rigRef={rigRef} tealMat={materials.teal} darkJointMat={materials.darkJoint} darkTrimMat={materials.darkTrim} glowMat={materials.glow} />
          <Arm side={-1} rigRef={rigRef} tealMat={materials.teal} darkJointMat={materials.darkJoint} darkTrimMat={materials.darkTrim} glowMat={materials.glow} />

          <group ref={(el) => { rigRef.current.neck = el }} position={[0, 0.62, 0]}>
            <mesh position={[0, 0.085, 0]} material={materials.darkJoint} castShadow>
              <cylinderGeometry args={[0.105, 0.115, 0.20, 24]} />
            </mesh>

            <group ref={(el) => { rigRef.current.head = el }} position={[0, 0.13, 0]}>
              <group position={[0, 0.43, 0]}>
                <RoundedBox
                  args={[1.28, 0.88, 0.86]}
                  radius={0.30}
                  smoothness={6}
                  material={materials.teal}
                  castShadow
                  receiveShadow
                />

                <RoundedBox
                  args={[1.09, 0.62, 0.22]}
                  radius={0.16}
                  smoothness={5}
                  position={[0, -0.01, 0.34]}
                  material={materials.darkVisor}
                />

                <group
                  ref={(el) => { rigRef.current.leftEye = el }}
                  position={[0.25, 0.0, 0.456]}
                >
                  <mesh material={materials.eyeDisc}>
                    <circleGeometry args={[0.162, 44]} />
                  </mesh>
                  <mesh position={[0, 0, 0.004]} material={materials.glow}>
                    <torusGeometry args={[0.166, 0.018, 16, 48]} />
                  </mesh>
                </group>

                <group
                  ref={(el) => { rigRef.current.rightEye = el }}
                  position={[-0.25, 0.0, 0.456]}
                >
                  <mesh material={materials.eyeDisc}>
                    <circleGeometry args={[0.162, 44]} />
                  </mesh>
                  <mesh position={[0, 0, 0.004]} material={materials.glow}>
                    <torusGeometry args={[0.166, 0.018, 16, 48]} />
                  </mesh>
                </group>

                {[1, -1].map((side) => (
                  <group
                    key={side}
                    position={[side * 0.635, 0.0, -0.02]}
                    rotation={[0, side * (Math.PI / 2), 0]}
                  >
                    <mesh material={materials.darkTrim}>
                      <cylinderGeometry args={[0.25, 0.27, 0.045, 32]} />
                    </mesh>
                    <mesh position={[0, 0, 0.026]} material={materials.glow}>
                      <torusGeometry args={[0.22, 0.02, 14, 42]} />
                    </mesh>
                  </group>
                ))}
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}
