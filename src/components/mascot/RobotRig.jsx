import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import * as THREE from 'three'

export const ROBOT_METRICS = {
  footOffsetY: 1.015,
  rigHeight: 2.04,
  rigWidth: 1.38,
}

function makeRoundedBoxGeo(width, height, depth, radius = 0.04, smoothness = 4) {
  const w = width - radius * 2
  const h = height - radius * 2
  const shape = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  shape.moveTo(x, y - radius)
  shape.lineTo(x + w, y - radius)
  shape.quadraticCurveTo(x + w + radius, y - radius, x + w + radius, y)
  shape.lineTo(x + w + radius, y + h)
  shape.quadraticCurveTo(x + w + radius, y + h + radius, x + w, y + h + radius)
  shape.lineTo(x, y + h + radius)
  shape.quadraticCurveTo(x - radius, y + h + radius, x - radius, y + h)
  shape.lineTo(x - radius, y)
  shape.quadraticCurveTo(x - radius, y - radius, x, y - radius)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, depth - radius * 2),
    bevelEnabled: true,
    bevelSegments: smoothness,
    steps: 1,
    bevelSize: radius,
    bevelThickness: radius,
    curveSegments: smoothness * 2,
  })
  geo.center()
  geo.computeVertexNormals()
  return geo
}

export const RobotRig = forwardRef(function RobotRig(_props, ref) {
  const positionGroup = useRef()
  const yawGroup = useRef()
  const flipPivot = useRef()
  const squashGroup = useRef()
  const torso = useRef()
  const neck = useRef()
  const head = useRef()
  const eyeL = useRef()
  const eyeR = useRef()
  const eyeHaloL = useRef()
  const eyeHaloR = useRef()
  const browL = useRef()
  const browR = useRef()
  const mouth = useRef()
  const shoulderL = useRef()
  const shoulderR = useRef()
  const elbowL = useRef()
  const elbowR = useRef()
  const handL = useRef()
  const handR = useRef()
  const hipL = useRef()
  const hipR = useRef()
  const kneeL = useRef()
  const kneeR = useRef()
  const backCoreMat = useRef()
  const chestCoreMat = useRef()
  const thrusterGlowL = useRef()
  const thrusterGlowR = useRef()
  const antennaTipMat = useRef()

  const geometries = useMemo(() => ({
    backpackShell: makeRoundedBoxGeo(0.38, 0.41, 0.16, 0.048, 4),
    backpackInner: makeRoundedBoxGeo(0.28, 0.30, 0.08, 0.025, 3),
    bootBody: makeRoundedBoxGeo(0.165, 0.12, 0.27, 0.042, 4),
    bootSole: makeRoundedBoxGeo(0.175, 0.044, 0.285, 0.018, 3),
    bootAccent: makeRoundedBoxGeo(0.178, 0.012, 0.24, 0.005, 2),
    chestPlate: makeRoundedBoxGeo(0.42, 0.34, 0.12, 0.045, 4),
  }), [])

  const materials = useMemo(() => ({
    shell: new THREE.MeshPhysicalMaterial({
      color: '#18c6bf',
      metalness: 0.18,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.45,
    }),
    shellDeep: new THREE.MeshPhysicalMaterial({
      color: '#0c888c',
      metalness: 0.28,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.09,
      envMapIntensity: 1.25,
    }),
    pearlTrim: new THREE.MeshPhysicalMaterial({
      color: '#d8f7f5',
      metalness: 0.14,
      roughness: 0.17,
      clearcoat: 0.95,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.35,
    }),
    titanium: new THREE.MeshStandardMaterial({
      color: '#63858a',
      metalness: 0.82,
      roughness: 0.28,
    }),
    joint: new THREE.MeshStandardMaterial({
      color: '#10262d',
      metalness: 0.68,
      roughness: 0.35,
    }),
    rubber: new THREE.MeshStandardMaterial({
      color: '#0a161a',
      metalness: 0.15,
      roughness: 0.78,
    }),
    visor: new THREE.MeshPhysicalMaterial({
      color: '#03090c',
      metalness: 0.15,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.65,
    }),
    eyeGlow: new THREE.MeshStandardMaterial({
      color: '#a8ffff',
      emissive: '#22f4ff',
      emissiveIntensity: 2.6,
      roughness: 0.15,
      toneMapped: false,
    }),
    eyeHalo: new THREE.MeshBasicMaterial({
      color: '#1bf2ff',
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    trimGlow: new THREE.MeshStandardMaterial({
      color: '#52faf4',
      emissive: '#14e0e0',
      emissiveIntensity: 1.55,
      roughness: 0.22,
      toneMapped: false,
    }),
  }), [])

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose())
      Object.values(materials).forEach((m) => m.dispose())
    }
  }, [geometries, materials])

  useImperativeHandle(ref, () => ({
    get positionGroup() { return positionGroup.current },
    get yawGroup() { return yawGroup.current },
    get flipPivot() { return flipPivot.current },
    get squashGroup() { return squashGroup.current },
    get torso() { return torso.current },
    get neck() { return neck.current },
    get head() { return head.current },
    get eyeL() { return eyeL.current },
    get eyeR() { return eyeR.current },
    get eyeHaloL() { return eyeHaloL.current },
    get eyeHaloR() { return eyeHaloR.current },
    get browL() { return browL.current },
    get browR() { return browR.current },
    get mouth() { return mouth.current },
    get shoulderL() { return shoulderL.current },
    get shoulderR() { return shoulderR.current },
    get elbowL() { return elbowL.current },
    get elbowR() { return elbowR.current },
    get handL() { return handL.current },
    get handR() { return handR.current },
    get hipL() { return hipL.current },
    get hipR() { return hipR.current },
    get kneeL() { return kneeL.current },
    get kneeR() { return kneeR.current },
    get backCoreMat() { return backCoreMat.current },
    get chestCoreMat() { return chestCoreMat.current },
    get thrusterGlowL() { return thrusterGlowL.current },
    get thrusterGlowR() { return thrusterGlowR.current },
    get antennaTipMat() { return antennaTipMat.current },
  }))

  return (
    <group ref={positionGroup} name="mascot-position">
      <group ref={yawGroup} name="mascot-yaw">
        <group ref={flipPivot} name="mascot-flip-pivot">
          <group ref={squashGroup} name="mascot-squash" position={[0, -0.14, 0]}>
            <mesh position={[0, -0.14, 0]} scale={[1.14, 0.85, 0.96]} castShadow receiveShadow material={materials.shellDeep}>
              <sphereGeometry args={[0.205, 32, 24]} />
            </mesh>
            <mesh position={[0, -0.055, 0]} scale={[1.08, 0.52, 0.92]} material={materials.joint}>
              <cylinderGeometry args={[0.21, 0.185, 0.15, 28]} />
            </mesh>
            <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.08, 0.93, 1]} material={materials.pearlTrim}>
              <torusGeometry args={[0.205, 0.015, 10, 36]} />
            </mesh>

            {[-1, 1].map((side) => (
              <mesh
                key={side}
                position={[side * 0.225, -0.14, 0.01]}
                rotation={[0, 0, side * 0.28]}
                scale={[0.38, 0.88, 0.72]}
                castShadow
                material={materials.pearlTrim}
              >
                <sphereGeometry args={[0.10, 16, 14]} />
              </mesh>
            ))}

            <group ref={torso} position={[0, 0.02, 0]}>
              <mesh position={[0, 0.22, 0]} scale={[1.18, 1.0, 0.88]} castShadow receiveShadow material={materials.shell}>
                <capsuleGeometry args={[0.235, 0.18, 18, 36]} />
              </mesh>

              <mesh position={[0, 0.23, 0.16]} geometry={geometries.chestPlate} castShadow receiveShadow material={materials.pearlTrim} />

              <mesh position={[0, 0.37, 0.01]} rotation={[Math.PI / 2, 0, 0]} scale={[1.18, 0.9, 1]} material={materials.shellDeep}>
                <torusGeometry args={[0.205, 0.028, 14, 36]} />
              </mesh>

              <group position={[0, 0.235, 0.224]}>
                <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.titanium}>
                  <cylinderGeometry args={[0.105, 0.115, 0.036, 32]} />
                </mesh>
                <mesh position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]} material={materials.joint}>
                  <cylinderGeometry args={[0.088, 0.088, 0.024, 32]} />
                </mesh>
                <mesh position={[0, 0, 0.024]}>
                  <torusGeometry args={[0.062, 0.014, 14, 32]} />
                  <meshStandardMaterial
                    ref={chestCoreMat}
                    color="#a4ffff"
                    emissive="#1cf2ff"
                    emissiveIntensity={2.3}
                    roughness={0.18}
                    toneMapped={false}
                  />
                </mesh>
                <mesh position={[0, 0, 0.022]} material={materials.eyeGlow}>
                  <circleGeometry args={[0.026, 20]} />
                </mesh>
                <mesh position={[0, 0, 0.028]} scale={[1, 1, 0.26]} material={materials.visor}>
                  <sphereGeometry args={[0.082, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                </mesh>
              </group>

              <group position={[0, 0.235, -0.225]}>
                <mesh geometry={geometries.backpackShell} castShadow receiveShadow material={materials.shellDeep} />
                <mesh position={[0, 0.01, -0.058]} geometry={geometries.backpackInner} material={materials.joint} />

                <mesh position={[0, 0.195, 0]} scale={[1.05, 0.45, 0.7]} material={materials.pearlTrim}>
                  <boxGeometry args={[0.26, 0.08, 0.14]} />
                </mesh>

                <mesh position={[0, 0.015, -0.104]}>
                  <capsuleGeometry args={[0.026, 0.17, 10, 20]} />
                  <meshStandardMaterial
                    ref={backCoreMat}
                    color="#9cfaff"
                    emissive="#14efff"
                    emissiveIntensity={2.2}
                    roughness={0.16}
                    toneMapped={false}
                  />
                </mesh>
                <mesh position={[0, 0.015, -0.095]} rotation={[0, 0, Math.PI / 2]} material={materials.titanium}>
                  <torusGeometry args={[0.056, 0.008, 10, 24]} />
                </mesh>

                {[-0.08, 0.08].map((x) => (
                  <group key={x} position={[x, 0.01, -0.096]}>
                    {[-0.09, -0.03, 0.03, 0.09].map((y) => (
                      <mesh key={y} position={[0, y, 0]} material={materials.titanium}>
                        <boxGeometry args={[0.075, 0.014, 0.022]} />
                      </mesh>
                    ))}
                  </group>
                ))}

                {[-1, 1].map((side) => (
                  <group key={side}>
                    <mesh
                      position={[side * 0.18, 0.14, -0.04]}
                      rotation={[0.2, 0, side * -0.45]}
                      castShadow
                      material={materials.pearlTrim}
                    >
                      <boxGeometry args={[0.032, 0.16, 0.1]} />
                    </mesh>

                    <group position={[side * 0.13, -0.19, -0.025]} rotation={[0.14, 0, side * 0.08]}>
                      <mesh castShadow material={materials.titanium}>
                        <cylinderGeometry args={[0.062, 0.082, 0.13, 24]} />
                      </mesh>
                      <mesh position={[0, -0.068, 0]} material={materials.joint}>
                        <cylinderGeometry args={[0.072, 0.068, 0.02, 24]} />
                      </mesh>
                      <mesh position={[0, -0.082, 0]}>
                        <coneGeometry args={[0.054, 0.12, 20]} />
                        <meshBasicMaterial
                          ref={side === -1 ? thrusterGlowL : thrusterGlowR}
                          color="#38f6ff"
                          transparent
                          opacity={0.4}
                          depthWrite={false}
                          blending={THREE.AdditiveBlending}
                        />
                      </mesh>
                    </group>
                  </group>
                ))}

                {[-1, 1].map((side) => (
                  <mesh key={side} position={[side * 0.135, 0.08, 0.075]} rotation={[0.3, 0, 0]} material={materials.pearlTrim}>
                    <boxGeometry args={[0.058, 0.24, 0.06]} />
                  </mesh>
                ))}
              </group>

              <group ref={neck} position={[0, 0.45, 0]}>
                <mesh castShadow material={materials.joint}>
                  <cylinderGeometry args={[0.11, 0.135, 0.11, 28]} />
                </mesh>
                <mesh position={[0, 0.015, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.trimGlow}>
                  <torusGeometry args={[0.122, 0.011, 10, 28]} />
                </mesh>

                <group ref={head} position={[0, 0.24, 0]}>
                  <mesh scale={[1.28, 0.96, 0.92]} castShadow receiveShadow material={materials.shell}>
                    <sphereGeometry args={[0.285, 48, 36]} />
                  </mesh>

                  <mesh position={[0, 0.01, 0.085]} scale={[1.14, 0.80, 0.62]} material={materials.pearlTrim}>
                    <sphereGeometry args={[0.285, 40, 32]} />
                  </mesh>

                  <mesh position={[0, 0.01, 0.14]} scale={[1.04, 0.72, 0.56]} receiveShadow material={materials.visor}>
                    <sphereGeometry args={[0.28, 44, 34]} />
                  </mesh>

                  {[-1, 1].map((side) => (
                    <group key={side} position={[side * 0.355, 0.01, -0.01]} rotation={[0, 0, Math.PI / 2]}>
                      <mesh castShadow material={materials.pearlTrim}>
                        <cylinderGeometry args={[0.118, 0.132, 0.065, 32]} />
                      </mesh>
                      <mesh position={[0, side * -0.03, 0]} material={materials.joint}>
                        <cylinderGeometry args={[0.088, 0.092, 0.028, 28]} />
                      </mesh>
                      <mesh position={[0, side * -0.042, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.trimGlow}>
                        <torusGeometry args={[0.066, 0.011, 12, 28]} />
                      </mesh>
                      <mesh position={[0, side * -0.044, 0]} material={materials.titanium}>
                        <cylinderGeometry args={[0.046, 0.046, 0.018, 20]} />
                      </mesh>
                    </group>
                  ))}

                  <group position={[-0.115, 0.025, 0.296]} rotation={[0, -0.24, 0]}>
                    <mesh ref={eyeL} scale={[1.05, 1.0, 0.35]} material={materials.eyeGlow}>
                      <capsuleGeometry args={[0.043, 0.034, 14, 24]} />
                    </mesh>
                    <mesh ref={eyeHaloL} position={[0, 0, -0.008]} scale={[1.45, 1.45, 0.2]} material={materials.eyeHalo}>
                      <capsuleGeometry args={[0.052, 0.04, 10, 18]} />
                    </mesh>
                    <mesh ref={browL} position={[0, 0.072, -0.014]} rotation={[0, 0, 0.1]} material={materials.trimGlow}>
                      <capsuleGeometry args={[0.007, 0.046, 6, 12]} />
                    </mesh>
                  </group>

                  <group position={[0.115, 0.025, 0.296]} rotation={[0, 0.24, 0]}>
                    <mesh ref={eyeR} scale={[1.05, 1.0, 0.35]} material={materials.eyeGlow}>
                      <capsuleGeometry args={[0.043, 0.034, 14, 24]} />
                    </mesh>
                    <mesh ref={eyeHaloR} position={[0, 0, -0.008]} scale={[1.45, 1.45, 0.2]} material={materials.eyeHalo}>
                      <capsuleGeometry args={[0.052, 0.04, 10, 18]} />
                    </mesh>
                    <mesh ref={browR} position={[0, 0.072, -0.014]} rotation={[0, 0, -0.1]} material={materials.trimGlow}>
                      <capsuleGeometry args={[0.007, 0.046, 6, 12]} />
                    </mesh>
                  </group>

                  <mesh ref={mouth} position={[0, -0.068, 0.294]} rotation={[0, 0, Math.PI]} material={materials.eyeGlow}>
                    <torusGeometry args={[0.044, 0.0085, 10, 24, Math.PI * 0.72]} />
                  </mesh>

                  <mesh position={[0, -0.01, -0.245]} scale={[1.0, 0.68, 0.35]} material={materials.shellDeep}>
                    <sphereGeometry args={[0.19, 24, 18]} />
                  </mesh>
                  <mesh position={[0, 0.02, -0.275]} rotation={[0, 0, Math.PI / 2]} material={materials.trimGlow}>
                    <capsuleGeometry args={[0.012, 0.13, 8, 16]} />
                  </mesh>

                  <mesh position={[0, 0.258, -0.03]} material={materials.titanium}>
                    <cylinderGeometry args={[0.045, 0.068, 0.045, 24]} />
                  </mesh>
                  <mesh position={[0, 0.335, -0.048]} rotation={[-0.22, 0, 0]} castShadow material={materials.pearlTrim}>
                    <capsuleGeometry args={[0.019, 0.13, 10, 18]} />
                  </mesh>
                  <mesh position={[0, 0.42, -0.068]}>
                    <sphereGeometry args={[0.032, 20, 16]} />
                    <meshStandardMaterial
                      ref={antennaTipMat}
                      color="#b6ffff"
                      emissive="#1ef4ff"
                      emissiveIntensity={2.6}
                      roughness={0.12}
                      toneMapped={false}
                    />
                  </mesh>
                </group>
              </group>

              <group ref={shoulderL} position={[-0.31, 0.34, 0.04]} rotation={[0, 0, 0, 'ZYX']}>
                <mesh castShadow material={materials.joint}>
                  <sphereGeometry args={[0.072, 22, 18]} />
                </mesh>
                <mesh position={[-0.02, 0.03, 0]} rotation={[0, 0, 0.38]} scale={[1.1, 0.72, 1.05]} castShadow material={materials.pearlTrim}>
                  <sphereGeometry args={[0.095, 20, 16]} />
                </mesh>
                <mesh position={[0, -0.13, 0]} castShadow material={materials.shell}>
                  <capsuleGeometry args={[0.068, 0.15, 12, 22]} />
                </mesh>
                <group ref={elbowL} position={[0, -0.26, 0]} rotation={[0, 0, 0, 'ZYX']}>
                  <mesh castShadow material={materials.joint}>
                    <sphereGeometry args={[0.06, 18, 14]} />
                  </mesh>
                  <mesh position={[0, -0.125, 0]} castShadow material={materials.shell}>
                    <capsuleGeometry args={[0.066, 0.14, 12, 22]} />
                  </mesh>
                  <mesh position={[0, -0.215, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.trimGlow}>
                    <torusGeometry args={[0.066, 0.009, 10, 24]} />
                  </mesh>
                  <group ref={handL} position={[0, -0.27, 0]}>
                    <mesh scale={[1.05, 1.08, 0.95]} castShadow material={materials.pearlTrim}>
                      <sphereGeometry args={[0.072, 22, 18]} />
                    </mesh>
                    <mesh position={[0.056, 0.015, 0.03]} rotation={[0, 0, -0.55]} material={materials.joint}>
                      <capsuleGeometry args={[0.022, 0.038, 8, 12]} />
                    </mesh>
                    <mesh position={[0, -0.058, 0.012]} rotation={[0.25, 0, 0]} material={materials.joint}>
                      <boxGeometry args={[0.088, 0.036, 0.045]} />
                    </mesh>
                  </group>
                </group>
              </group>

              <group ref={shoulderR} position={[0.31, 0.34, 0.04]} rotation={[0, 0, 0, 'ZYX']}>
                <mesh castShadow material={materials.joint}>
                  <sphereGeometry args={[0.072, 22, 18]} />
                </mesh>
                <mesh position={[0.02, 0.03, 0]} rotation={[0, 0, -0.38]} scale={[1.1, 0.72, 1.05]} castShadow material={materials.pearlTrim}>
                  <sphereGeometry args={[0.095, 20, 16]} />
                </mesh>
                <mesh position={[0, -0.13, 0]} castShadow material={materials.shell}>
                  <capsuleGeometry args={[0.068, 0.15, 12, 22]} />
                </mesh>
                <group ref={elbowR} position={[0, -0.26, 0]} rotation={[0, 0, 0, 'ZYX']}>
                  <mesh castShadow material={materials.joint}>
                    <sphereGeometry args={[0.06, 18, 14]} />
                  </mesh>
                  <mesh position={[0, -0.125, 0]} castShadow material={materials.shell}>
                    <capsuleGeometry args={[0.066, 0.14, 12, 22]} />
                  </mesh>
                  <mesh position={[0, -0.215, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.trimGlow}>
                    <torusGeometry args={[0.066, 0.009, 10, 24]} />
                  </mesh>
                  <group ref={handR} position={[0, -0.27, 0]}>
                    <mesh scale={[1.05, 1.08, 0.95]} castShadow material={materials.pearlTrim}>
                      <sphereGeometry args={[0.072, 22, 18]} />
                    </mesh>
                    <mesh position={[-0.056, 0.015, 0.03]} rotation={[0, 0, 0.55]} material={materials.joint}>
                      <capsuleGeometry args={[0.022, 0.038, 8, 12]} />
                    </mesh>
                    <mesh position={[0, -0.058, 0.012]} rotation={[0.25, 0, 0]} material={materials.joint}>
                      <boxGeometry args={[0.088, 0.036, 0.045]} />
                    </mesh>
                  </group>
                </group>
              </group>
            </group>

            <group ref={hipL} position={[-0.145, -0.18, 0]} rotation={[0, 0, 0, 'ZYX']}>
              <mesh castShadow material={materials.joint}>
                <sphereGeometry args={[0.078, 20, 16]} />
              </mesh>
              <mesh position={[0, -0.135, 0]} castShadow receiveShadow material={materials.shell}>
                <capsuleGeometry args={[0.08, 0.14, 12, 22]} />
              </mesh>
              <group ref={kneeL} position={[0, -0.27, 0]} rotation={[0, 0, 0, 'ZYX']}>
                <mesh castShadow material={materials.joint}>
                  <sphereGeometry args={[0.068, 18, 14]} />
                </mesh>
                <mesh position={[-0.066, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.trimGlow}>
                  <cylinderGeometry args={[0.024, 0.024, 0.018, 16]} />
                </mesh>
                <mesh position={[0, -0.14, 0]} castShadow receiveShadow material={materials.shell}>
                  <capsuleGeometry args={[0.075, 0.135, 12, 22]} />
                </mesh>
                <mesh position={[0, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.pearlTrim}>
                  <torusGeometry args={[0.076, 0.014, 10, 24]} />
                </mesh>
                <mesh position={[0, -0.34, 0.055]} geometry={geometries.bootBody} castShadow receiveShadow material={materials.pearlTrim} />
                <mesh position={[0, -0.382, 0.055]} geometry={geometries.bootAccent} material={materials.trimGlow} />
                <mesh position={[0, -0.405, 0.055]} geometry={geometries.bootSole} castShadow receiveShadow material={materials.rubber} />
              </group>
            </group>

            <group ref={hipR} position={[0.145, -0.18, 0]} rotation={[0, 0, 0, 'ZYX']}>
              <mesh castShadow material={materials.joint}>
                <sphereGeometry args={[0.078, 20, 16]} />
              </mesh>
              <mesh position={[0, -0.135, 0]} castShadow receiveShadow material={materials.shell}>
                <capsuleGeometry args={[0.08, 0.14, 12, 22]} />
              </mesh>
              <group ref={kneeR} position={[0, -0.27, 0]} rotation={[0, 0, 0, 'ZYX']}>
                <mesh castShadow material={materials.joint}>
                  <sphereGeometry args={[0.068, 18, 14]} />
                </mesh>
                <mesh position={[0.066, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.trimGlow}>
                  <cylinderGeometry args={[0.024, 0.024, 0.018, 16]} />
                </mesh>
                <mesh position={[0, -0.14, 0]} castShadow receiveShadow material={materials.shell}>
                  <capsuleGeometry args={[0.075, 0.135, 12, 22]} />
                </mesh>
                <mesh position={[0, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.pearlTrim}>
                  <torusGeometry args={[0.076, 0.014, 10, 24]} />
                </mesh>
                <mesh position={[0, -0.34, 0.055]} geometry={geometries.bootBody} castShadow receiveShadow material={materials.pearlTrim} />
                <mesh position={[0, -0.382, 0.055]} geometry={geometries.bootAccent} material={materials.trimGlow} />
                <mesh position={[0, -0.405, 0.055]} geometry={geometries.bootSole} castShadow receiveShadow material={materials.rubber} />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
})
