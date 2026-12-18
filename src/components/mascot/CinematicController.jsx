import {useEffect, useMemo, useRef, useState} from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import gsap from 'gsap'
import * as THREE from 'three'
import { RobotRig, ROBOT_METRICS } from './RobotRig'
import { DynamicRope } from './DynamicRope'

export const SETTLED_CAMERA = {
  fov: 38,
  position: new THREE.Vector3(0, 0, 10.5),
  target: new THREE.Vector3(0, 0, 0),
}

const MOTE_COUNT = 48

function createFloorHaloTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2)
  g.addColorStop(0.0, 'rgba(92, 255, 248, 0.48)')
  g.addColorStop(0.28, 'rgba(34, 224, 218, 0.24)')
  g.addColorStop(0.62, 'rgba(14, 138, 140, 0.08)')
  g.addColorStop(1.0, 'rgba(4, 19, 22, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createTechDialTexture() {
  const size = 512
  const cx = size / 2
  const cy = size / 2
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, size, size)

  ctx.strokeStyle = 'rgba(72, 248, 242, 0.42)'
  ctx.lineWidth = 2.5
  for (let i = 0; i < 4; i++) {
    const start = i * (Math.PI / 2) + 0.18
    const end = start + 1.05
    ctx.beginPath()
    ctx.arc(cx, cy, 228, start, end)
    ctx.stroke()
  }

  ctx.strokeStyle = 'rgba(140, 255, 250, 0.65)'
  ctx.lineWidth = 4
  for (let i = 0; i < 4; i++) {
    const start = i * (Math.PI / 2) + 0.02
    const end = start + 0.11
    ctx.beginPath()
    ctx.arc(cx, cy, 206, start, end)
    ctx.stroke()
  }

  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2
    const major = i % 6 === 0
    const r0 = major ? 174 : 182
    const r1 = 192
    ctx.strokeStyle = major ? 'rgba(110, 255, 248, 0.55)' : 'rgba(60, 225, 220, 0.28)'
    ctx.lineWidth = major ? 2.5 : 1.5
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0)
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1)
    ctx.stroke()
  }

  ctx.strokeStyle = 'rgba(45, 212, 191, 0.22)'
  ctx.lineWidth = 1.5
  ctx.setLineDash([8, 12])
  ctx.beginPath()
  ctx.arc(cx, cy, 152, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createSoftMoteTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2)
  g.addColorStop(0.0, 'rgba(224, 255, 255, 1)')
  g.addColorStop(0.28, 'rgba(92, 248, 244, 0.85)')
  g.addColorStop(0.62, 'rgba(26, 200, 200, 0.25)')
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createScanBeamTexture() {
  const w = 32
  const h = 256
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0.0, 'rgba(60, 252, 246, 0)')
  g.addColorStop(0.45, 'rgba(72, 250, 246, 0.14)')
  g.addColorStop(0.84, 'rgba(130, 255, 252, 0.55)')
  g.addColorStop(1.0, 'rgba(72, 250, 246, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}


/* __DSB_SEATED_PEDESTAL__ */
const SETTLED_YAW = -0.22

function isDescendantOf(obj, ancestor) {
  let p = obj?.parent
  while (p) {
    if (p === ancestor) return true
    p = p.parent
  }
  return false
}

function isGlowOrHelperMesh(mesh) {
  if (!mesh || !mesh.isMesh || !mesh.visible) return true
  const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
  if (mats.length === 0) return false
  return mats.every((m) => m && m.transparent && (m.opacity ?? 1) < 0.65)
}

function collectBounds(root, excludeRoots = []) {
  const box = new THREE.Box3()
  const tmp = new THREE.Box3()
  if (!root) return box
  root.traverse((obj) => {
    if (!obj.isMesh || isGlowOrHelperMesh(obj)) return
    for (let i = 0; i < excludeRoots.length; i++) {
      const ex = excludeRoots[i]
      if (ex && (obj === ex || isDescendantOf(obj, ex))) return
    }
    tmp.setFromObject(obj)
    if (!tmp.isEmpty()) box.union(tmp)
  })
  return box
}

function measureSitPose(r) {
  if (!r || !r.positionGroup || !r.yawGroup || !r.flipPivot || !r.squashGroup || !r.torso || !r.hipL || !r.hipR || !r.kneeL || !r.kneeR) {
    return null
  }
  if (!isDescendantOf(r.kneeL, r.hipL) || !isDescendantOf(r.kneeR, r.hipR)) {
    console.warn('[DSB SitMetrics] Unexpected leg hierarchy: knee is not nested under hip')
    return null
  }

  const saved = {
    pos: r.positionGroup.position.clone(),
    quat: r.positionGroup.quaternion.clone(),
    scale: r.positionGroup.scale.clone(),
    yaw: r.yawGroup.rotation.clone(),
    flip: r.flipPivot.rotation.clone(),
    sqPos: r.squashGroup.position.clone(),
    sqScale: r.squashGroup.scale.clone(),
    torsoPos: r.torso.position.clone(),
    torsoRot: r.torso.rotation.clone(),
    hipL: r.hipL.rotation.clone(),
    hipR: r.hipR.rotation.clone(),
    kneeL: r.kneeL.rotation.clone(),
    kneeR: r.kneeR.rotation.clone(),
  }

  try {
    r.positionGroup.position.set(0, 0, 0)
    r.positionGroup.quaternion.identity()
    r.positionGroup.scale.setScalar(1)
    r.yawGroup.rotation.set(0, 0, 0)
    r.flipPivot.rotation.set(0, 0, 0)
    r.squashGroup.position.set(0, -0.14, 0)
    r.squashGroup.scale.set(1, 1, 1)
    r.torso.position.set(0, 0.02, 0)
    r.torso.rotation.set(0, 0, 0)
    r.hipL.rotation.set(0, 0, 0)
    r.hipR.rotation.set(0, 0, 0)
    r.kneeL.rotation.set(0, 0, 0)
    r.kneeR.rotation.set(0, 0, 0)
    r.positionGroup.updateMatrixWorld(true)

    const v = new THREE.Vector3()
    const v2 = new THREE.Vector3()

    r.hipL.rotation.set(-0.35, 0, 0, 'XYZ')
    r.positionGroup.updateMatrixWorld(true)
    const zNeg = r.kneeL.getWorldPosition(v).z
    r.hipL.rotation.set(0.35, 0, 0, 'XYZ')
    r.positionGroup.updateMatrixWorld(true)
    const zPos = r.kneeL.getWorldPosition(v).z
    const hipSign = zNeg >= zPos ? -1 : 1

    const hipSitAngle = hipSign * 1.48
    r.hipL.rotation.set(hipSitAngle, 0, 0, 'XYZ')
    r.hipR.rotation.set(hipSitAngle, 0, 0, 'XYZ')
    r.positionGroup.updateMatrixWorld(true)

    r.kneeL.rotation.set(-0.35, 0, 0, 'XYZ')
    r.positionGroup.updateMatrixWorld(true)
    const yNeg = collectBounds(r.kneeL).min.y
    r.kneeL.rotation.set(0.35, 0, 0, 'XYZ')
    r.positionGroup.updateMatrixWorld(true)
    const yPos = collectBounds(r.kneeL).min.y
    const kneeSign = yNeg <= yPos ? -1 : 1

    const kneeSitAngle = kneeSign * 1.48
    r.kneeL.rotation.set(kneeSitAngle, 0, 0, 'XYZ')
    r.kneeR.rotation.set(kneeSitAngle, 0, 0, 'XYZ')
    r.positionGroup.updateMatrixWorld(true)

    const hipLPos = r.hipL.getWorldPosition(v)
    const hipRPos = r.hipR.getWorldPosition(v2)
    const splaySignL = hipLPos.x <= hipRPos.x ? -1 : 1

    const shinBoxL = collectBounds(r.kneeL)
    const shinBoxR = collectBounds(r.kneeR)
    const shinBox = new THREE.Box3()
    if (!shinBoxL.isEmpty()) shinBox.union(shinBoxL)
    if (!shinBoxR.isEmpty()) shinBox.union(shinBoxR)

    const thighBoxL = collectBounds(r.hipL, [r.kneeL])
    const thighBoxR = collectBounds(r.hipR, [r.kneeR])
    const thighBox = new THREE.Box3()
    if (!thighBoxL.isEmpty()) thighBox.union(thighBoxL)
    if (!thighBoxR.isEmpty()) thighBox.union(thighBoxR)

    const torsoExcludes = [r.head, r.shoulderL, r.shoulderR, r.hipL, r.hipR].filter(Boolean)
    const pelvisBox = collectBounds(r.torso, torsoExcludes)

    const soleMinY = shinBox.isEmpty() ? -0.95 : shinBox.min.y
    const thighBottomY = thighBox.isEmpty() ? hipLPos.y - 0.11 : thighBox.min.y
    const pelvisBottomY = pelvisBox.isEmpty() ? thighBottomY : pelvisBox.min.y
    const seatContactLocalY = Math.min(thighBottomY, pelvisBottomY)

    let sitCoMOffsetY = -soleMinY
    let seatHeight = seatContactLocalY + sitCoMOffsetY
    let danglingFactor = 0
    const minPedestalH = 0.42
    if (seatHeight < minPedestalH) {
      const lift = minPedestalH - seatHeight
      sitCoMOffsetY += lift
      seatHeight = minPedestalH
      danglingFactor = 1
    }

    const hipSpan = Math.abs(hipRPos.x - hipLPos.x)
    const pelvisWidth = pelvisBox.isEmpty() ? hipSpan + 0.36 : pelvisBox.max.x - pelvisBox.min.x
    const width = Math.max(pelvisWidth * 1.12, hipSpan + 0.56, 0.92)

    const calfBackZ = shinBox.isEmpty() ? 0.22 : shinBox.min.z
    const pelvisBackZ = pelvisBox.isEmpty() ? -0.34 : pelvisBox.min.z
    const frontEdgeZ = Math.max(0.06, Math.min(calfBackZ - 0.032, 0.32))
    const backEdgeZ = Math.min(pelvisBackZ - 0.07, frontEdgeZ - 0.62)
    const depth = Math.max(0.62, frontEdgeZ - backEdgeZ)
    const pedLocalCenterZ = (frontEdgeZ + backEdgeZ) * 0.5

    const frontMostZ = shinBox.isEmpty() ? frontEdgeZ + 0.2 : shinBox.max.z
    const sitZOffset = -THREE.MathUtils.clamp((backEdgeZ + frontMostZ) * 0.42, -0.08, 0.18)

    const metrics = {
      hipSign,
      kneeSign,
      splaySignL,
      hipSitAngle,
      kneeSitAngle,
      sitCoMOffsetY,
      sitZOffset,
      danglingFactor,
      pedestal: {
        width,
        height: seatHeight,
        depth,
        centerZ: pedLocalCenterZ + sitZOffset,
      },
    }
    console.log('[DSB SitMetrics]', JSON.stringify(metrics))
    return metrics
  } finally {
    r.positionGroup.position.copy(saved.pos)
    r.positionGroup.quaternion.copy(saved.quat)
    r.positionGroup.scale.copy(saved.scale)
    r.yawGroup.rotation.copy(saved.yaw)
    r.flipPivot.rotation.copy(saved.flip)
    r.squashGroup.position.copy(saved.sqPos)
    r.squashGroup.scale.copy(saved.sqScale)
    r.torso.position.copy(saved.torsoPos)
    r.torso.rotation.copy(saved.torsoRot)
    r.hipL.rotation.copy(saved.hipL)
    r.hipR.rotation.copy(saved.hipR)
    r.kneeL.rotation.copy(saved.kneeL)
    r.kneeR.rotation.copy(saved.kneeR)
    r.positionGroup.updateMatrixWorld(true)
  }
}

function makeRoundedRectShape(w, d, r) {
  const hw = w * 0.5
  const hd = d * 0.5
  const rr = Math.min(r, hw * 0.4, hd * 0.4)
  const s = new THREE.Shape()
  s.moveTo(-hw + rr, -hd)
  s.lineTo(hw - rr, -hd)
  s.quadraticCurveTo(hw, -hd, hw, -hd + rr)
  s.lineTo(hw, hd - rr)
  s.quadraticCurveTo(hw, hd, hw - rr, hd)
  s.lineTo(-hw + rr, hd)
  s.quadraticCurveTo(-hw, hd, -hw, hd - rr)
  s.lineTo(-hw, -hd + rr)
  s.quadraticCurveTo(-hw, -hd, -hw + rr, -hd)
  return s
}

function makeRoundedRectLoopPath(w, d, r, y) {
  const hw = w * 0.5
  const hd = d * 0.5
  const rr = Math.min(r, hw * 0.4, hd * 0.4)
  const path = new THREE.CurvePath()
  const p = (x, z) => new THREE.Vector3(x, y, z)
  path.add(new THREE.LineCurve3(p(-hw + rr, -hd), p(hw - rr, -hd)))
  path.add(new THREE.QuadraticBezierCurve3(p(hw - rr, -hd), p(hw, -hd), p(hw, -hd + rr)))
  path.add(new THREE.LineCurve3(p(hw, -hd + rr), p(hw, hd - rr)))
  path.add(new THREE.QuadraticBezierCurve3(p(hw, hd - rr), p(hw, hd), p(hw - rr, hd)))
  path.add(new THREE.LineCurve3(p(hw - rr, hd), p(-hw + rr, hd)))
  path.add(new THREE.QuadraticBezierCurve3(p(-hw + rr, hd), p(-hw, hd), p(-hw, hd - rr)))
  path.add(new THREE.LineCurve3(p(-hw, hd - rr), p(-hw, -hd + rr)))
  path.add(new THREE.QuadraticBezierCurve3(p(-hw, -hd + rr), p(-hw, -hd), p(-hw + rr, -hd)))
  return path
}

function FrostedPedestal({ dims, groupRef, glassMatRef, coreMatRef, topRimMatRef, baseRimMatRef }) {
  const geos = useMemo(() => {
    if (!dims) return null
    const { width: w, height: h, depth: d } = dims
    const bs = Math.min(0.036, w * 0.06, d * 0.06)
    const bt = Math.min(0.032, h * 0.14)
    const cornerR = Math.min(0.09, (w - 2 * bs) * 0.22, (d - 2 * bs) * 0.22)

    const outerShape = makeRoundedRectShape(Math.max(0.2, w - 2 * bs), Math.max(0.2, d - 2 * bs), cornerR)
    const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: Math.max(0.04, h - 2 * bt),
      bevelEnabled: true,
      bevelThickness: bt,
      bevelSize: bs,
      bevelSegments: 4,
      curveSegments: 14,
    })
    outerGeo.rotateX(-Math.PI / 2)
    outerGeo.translate(0, bt, 0)
    outerGeo.computeVertexNormals()

    const coreShape = makeRoundedRectShape(Math.max(0.14, w * 0.88), Math.max(0.14, d * 0.88), cornerR * 0.78)
    const coreH = Math.max(0.04, h * 0.86)
    const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
      depth: coreH,
      bevelEnabled: false,
      curveSegments: 10,
    })
    coreGeo.rotateX(-Math.PI / 2)
    coreGeo.translate(0, h * 0.06, 0)
    coreGeo.computeVertexNormals()

    const rimW = w - bs * 1.15
    const rimD = d - bs * 1.15
    const rimR = Math.min(0.09, rimW * 0.22, rimD * 0.22)
    const topRimGeo = new THREE.TubeGeometry(makeRoundedRectLoopPath(rimW, rimD, rimR, h - 0.011), 72, 0.0095, 10, true)
    const baseRimGeo = new THREE.TubeGeometry(makeRoundedRectLoopPath(rimW * 0.99, rimD * 0.99, rimR, 0.016), 72, 0.007, 10, true)

    return { outerGeo, coreGeo, topRimGeo, baseRimGeo }
  }, [dims])

  useEffect(() => {
    return () => {
      if (!geos) return
      geos.outerGeo.dispose()
      geos.coreGeo.dispose()
      geos.topRimGeo.dispose()
      geos.baseRimGeo.dispose()
    }
  }, [geos])

  if (!dims || !geos) return null

  const posX = Math.sin(SETTLED_YAW) * dims.centerZ
  const posZ = Math.cos(SETTLED_YAW) * dims.centerZ

  return (
    <group
      ref={groupRef}
      name="frosted-seat-pedestal"
      position={[posX, 0, posZ]}
      rotation={[0, SETTLED_YAW, 0]}
      visible={false}
    >
      <mesh geometry={geos.coreGeo}>
        <meshStandardMaterial
          ref={coreMatRef}
          color="#021013"
          roughness={0.55}
          metalness={0.35}
          transparent
          opacity={0.62}
          depthWrite={false}
        />
      </mesh>
      <mesh geometry={geos.outerGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          ref={glassMatRef}
          color="#072429"
          roughness={0.2}
          metalness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.08}
          ior={1.5}
          reflectivity={0.9}
          transparent
          opacity={0.74}
        />
      </mesh>
      <mesh geometry={geos.topRimGeo}>
        <meshStandardMaterial
          ref={topRimMatRef}
          color="#7ffbf4"
          emissive="#2dd4bf"
          emissiveIntensity={1.25}
          roughness={0.25}
          metalness={0.3}
          transparent
          opacity={0.82}
          toneMapped={false}
        />
      </mesh>
      <mesh geometry={geos.baseRimGeo}>
        <meshStandardMaterial
          ref={baseRimMatRef}
          color="#5eead4"
          emissive="#14b8a6"
          emissiveIntensity={0.8}
          roughness={0.3}
          metalness={0.35}
          transparent
          opacity={0.52}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

export function CinematicController({
  anchorWorld,
  frustumBounds,
  robotScale = 1,
  reducedMotion = false,
}) {
  const { camera } = useThree()
  const robotRef = useRef()
  const sitMetricsRef = useRef(null)
  const measuredOnceRef = useRef(false)
  const [pedestalDims, setPedestalDims] = useState(null)
  const pedestalGroupRef = useRef()
  const pedestalGlassMatRef = useRef()
  const pedestalCoreMatRef = useRef()
  const pedestalTopRimMatRef = useRef()
  const pedestalBaseRimMatRef = useRef()
  const ropeRef = useRef()
  const stageGroupRef = useRef()
  const floorCoreRef = useRef()
  const outerDialRef = useRef()
  const innerOrbitRef = useRef()
  const shockRingRef = useRef()
  const shockRing2Ref = useRef()
  const scanBeamRef = useRef()
  const motesRef = useRef()
  const cursorLightRef = useRef()
  const pointerRef = useRef({ x: 0, y: 0 })
  const metricsRef = useRef({ anchorWorld, frustumBounds, robotScale })

  useEffect(() => {
    metricsRef.current = { anchorWorld, frustumBounds, robotScale }
  }, [anchorWorld, frustumBounds, robotScale])

  const haloTex = useMemo(() => createFloorHaloTexture(), [])
  const dialTex = useMemo(() => createTechDialTexture(), [])
  const moteTex = useMemo(() => createSoftMoteTexture(), [])
  const beamTex = useMemo(() => createScanBeamTexture(), [])

  const { motePositions, moteData } = useMemo(() => {
    const arr = new Float32Array(MOTE_COUNT * 3)
    const data = []
    for (let i = 0; i < MOTE_COUNT; i++) {
      const angle = (i / MOTE_COUNT) * Math.PI * 2 + (i % 5) * 0.27
      const radius = 0.56 + ((i * 19) % 100) / 100 * 0.56
      const height = ((i * 37) % 100) / 100 * 2.35
      const speed = 0.14 + ((i * 13) % 100) / 100 * 0.24
      const drift = 0.18 + ((i * 29) % 100) / 100 * 0.24
      data.push({ angle, radius, height, speed, drift })
      arr[i * 3] = Math.cos(angle) * radius
      arr[i * 3 + 1] = height
      arr[i * 3 + 2] = Math.sin(angle) * radius * 0.65
    }
    return { motePositions: arr, moteData: data }
  }, [])

  useEffect(() => {
    return () => {
      haloTex.dispose()
      dialTex.dispose()
      moteTex.dispose()
      beamTex.dispose()
    }
  }, [haloTex, dialTex, moteTex, beamTex])

  const anim = useRef({
    phase: reducedMotion ? 'idle' : 'entrance',
    sitWeight: reducedMotion ? 1 : 0,
    pedestalReveal: reducedMotion ? 1 : 0,
    ropeAttached: !reducedMotion,
    ropeVisible: !reducedMotion,
    ropeDropProgress: 0,
    ropeRetractProgress: 0,
    ropeEndWorld: new THREE.Vector3(),
    swayLagX: 0,
    swayLagZ: 0,
    hasPrevCom: false,
    mode: reducedMotion ? 3 : 0,
    robotVisible: true,
    hangDrop: 0,
    swingAmp: 1.0,
    swingClock: 0,
    flipProgress: 0,
    flipAngle: 0,
    tuckWeight: 0,
    prepWeight: 0,
    releaseBlend: 0,
    approachProgress: 0,
    standWeight: reducedMotion ? 1 : 0,
    landingCrouch: 0,
    bounceY: 0,
    squashY: 1,
    yaw: reducedMotion ? -0.22 : 0.06,
    shockProgress: 0,
    thrusterBoost: 0,
    waveWeight: 0,
    camAzimuth: 0,
    camElevation: 0.02,
    camDistance: SETTLED_CAMERA.position.z,
    camFov: SETTLED_CAMERA.fov,
    camActive: !reducedMotion,
    idleTime: 0,
    blinkTimer: 2.0,
    blinkPhase: 0,
    blinkDoublePending: false,
    headLookX: 0,
    headLookY: 0,
  })

  const scratch = useMemo(
    () => ({
      handRWorld: new THREE.Vector3(),
      handLWorld: new THREE.Vector3(),
      flipStart: new THREE.Vector3(),
      flipEnd: new THREE.Vector3(),
      standCoM: new THREE.Vector3(),
      focusPoint: new THREE.Vector3(),
      camPos: new THREE.Vector3(),
      prevCom: new THREE.Vector3(),
    }),
    []
  )

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      camera.fov = SETTLED_CAMERA.fov
      camera.position.copy(SETTLED_CAMERA.position)
      camera.lookAt(SETTLED_CAMERA.target)
      camera.updateProjectionMatrix()
      return
    }

    const s = anim.current
    s.phase = 'entrance'
    s.mode = 0
    s.ropeAttached = true
    s.ropeVisible = true
    s.robotVisible = true
    s.camActive = true
    s.hasPrevCom = false
    s.ropeDropProgress = 0
    s.ropeRetractProgress = 0
    s.hangDrop = 0
    s.swingAmp = 1.0
    s.flipProgress = 0
    s.flipAngle = 0
    s.tuckWeight = 0
    s.prepWeight = 0
    s.releaseBlend = 0
    s.approachProgress = 0
    s.standWeight = 0
    s.landingCrouch = 0
    s.bounceY = 0
    s.squashY = 1
    s.yaw = 0.08
    s.shockProgress = 0
    s.thrusterBoost = 0
    s.waveWeight = 0
    s.camAzimuth = -0.06
    s.camElevation = 0.02
    s.camDistance = 11.4
    s.sitWeight = 0
    s.pedestalReveal = 0
    s.camFov = SETTLED_CAMERA.fov

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { overwrite: 'auto' },
        onComplete: () => {
          s.phase = 'idle'
          s.sitWeight = 1
          s.pedestalReveal = 1
          s.mode = 3
          s.camActive = false
          s.yaw = -0.22
          camera.fov = SETTLED_CAMERA.fov
          camera.position.copy(SETTLED_CAMERA.position)
          camera.lookAt(SETTLED_CAMERA.target)
          camera.updateProjectionMatrix()
        },
      })

      tl.to(s, { ropeDropProgress: 1, duration: 0.6, ease: 'power2.out' }, 0.0)
      tl.to(s, { hangDrop: 1, duration: 1.45, ease: 'power3.inOut' }, 0.55)
      tl.to(s, {
        camDistance: 9.8,
        camAzimuth: 0.14,
        camElevation: 0.03,
        duration: 1.6,
        ease: 'power2.inOut',
      }, 0.5)

      tl.to(s, {
        prepWeight: 1,
        swingAmp: 0.18,
        yaw: 2.35,
        duration: 0.68,
        ease: 'power2.inOut',
      }, 2.0)
      tl.to(s, {
        camDistance: 9.4,
        camAzimuth: 0.24,
        camElevation: 0.05,
        duration: 0.65,
        ease: 'power2.inOut',
      }, 2.0)

      tl.call(() => {
        s.ropeAttached = false
        s.mode = 1
        const r = robotRef.current
        if (r?.positionGroup) scratch.flipStart.copy(r.positionGroup.position)
      }, null, 2.7)

      tl.to(s, {
        ropeRetractProgress: 1,
        duration: 0.78,
        ease: 'power3.in',
        onComplete: () => { s.ropeVisible = false },
      }, 2.72)

      tl.to(s, { prepWeight: 0, releaseBlend: 1, flipProgress: 1, duration: 1.12, ease: 'none' }, 2.7)
      tl.to(s, { flipAngle: -Math.PI * 2, duration: 1.1, ease: 'power2.inOut' }, 2.72)
      tl.to(s, { tuckWeight: 1, thrusterBoost: 1, duration: 0.3, ease: 'power2.out' }, 2.8)
      tl.to(s, { tuckWeight: 0, thrusterBoost: 0.35, duration: 0.36, ease: 'power2.inOut' }, 3.45)

      tl.to(s, { yaw: Math.PI * 2 - 0.22, duration: 1.5, ease: 'power2.inOut' }, 2.72)
      tl.to(s, {
        camFov: 41,
        camDistance: 10.2,
        camAzimuth: 0.08,
        duration: 0.6,
        ease: 'power2.inOut',
      }, 2.7)
      tl.to(s, {
        camFov: SETTLED_CAMERA.fov,
        camDistance: SETTLED_CAMERA.position.z,
        camAzimuth: 0,
        camElevation: 0,
        duration: 0.9,
        ease: 'power2.out',
      }, 3.55)

      tl.call(() => {
        s.mode = 2
        const r = robotRef.current
        if (r?.positionGroup) scratch.flipEnd.copy(r.positionGroup.position)
      }, null, 3.82)

      tl.to(s, {
        approachProgress: 1,
        standWeight: 1,
        thrusterBoost: 0,
        duration: 0.62,
        ease: 'power2.inOut',
      }, 3.82)

      tl.to(s, { shockProgress: 1, duration: 1.05, ease: 'power2.out' }, 4.4)
      tl.to(s, { landingCrouch: 1, squashY: 0.89, bounceY: -0.05, duration: 0.13, ease: 'power2.out' }, 4.42)
      tl.to(s, { landingCrouch: 0, squashY: 1.04, bounceY: 0.03, duration: 0.2, ease: 'power2.inOut' }, 4.55)
      tl.to(s, { squashY: 1.0, bounceY: 0, duration: 0.22, ease: 'power2.out' }, 4.75)

      tl.to(s, { pedestalReveal: 1, duration: 0.65, ease: 'power3.out' }, 3.85)
      tl.to(s, { sitWeight: 1, duration: 0.62, ease: 'power3.inOut' }, 4.28)
      tl.to(s, { waveWeight: 1, duration: 0.28, ease: 'power2.out' }, 4.95)
      tl.to(s, { waveWeight: 0, duration: 0.45, ease: 'power2.inOut' }, 6.1)
    })

    return () => {
      ctx.revert()
    }
  }, [camera, reducedMotion, scratch])

  useFrame((_state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const r = robotRef.current
    const rope = ropeRef.current
    const { anchorWorld: curAnchor, frustumBounds: curBounds, robotScale: curScale } = metricsRef.current
    if (!r || !curAnchor || !curBounds) return

    const s = anim.current

    if (!measuredOnceRef.current && r?.hipL && r?.kneeL && r?.hipR && r?.kneeR && r?.torso) {
      measuredOnceRef.current = true
      try {
        const measured = measureSitPose(r)
        if (measured) {
          sitMetricsRef.current = measured
          setPedestalDims(measured.pedestal)
        }
      } catch (err) {
        console.error('[DSB SitMetrics] Failed, keeping standing pose:', err)
      }
    }
    const sitM = sitMetricsRef.current

    if (pedestalGroupRef.current) {
      const pr = THREE.MathUtils.clamp(s.pedestalReveal, 0, 1)
      const showPed = pr > 0.01 && Boolean(sitM)
      pedestalGroupRef.current.visible = showPed
      if (showPed) {
        pedestalGroupRef.current.scale.set(0.92 + 0.08 * pr, 0.06 + 0.94 * pr, 0.92 + 0.08 * pr)
        if (pedestalGlassMatRef.current) pedestalGlassMatRef.current.opacity = 0.74 * pr
        if (pedestalCoreMatRef.current) pedestalCoreMatRef.current.opacity = 0.62 * pr
        if (pedestalTopRimMatRef.current) pedestalTopRimMatRef.current.opacity = 0.82 * pr
        if (pedestalBaseRimMatRef.current) pedestalBaseRimMatRef.current.opacity = 0.52 * pr
      }
    }
    s.swingClock += dt

    const standCoM = scratch.standCoM.set(
      curAnchor.x,
      curAnchor.y + ROBOT_METRICS.footOffsetY * curScale,
      curAnchor.z
    )

    if (stageGroupRef.current) {
      stageGroupRef.current.position.set(curAnchor.x, curAnchor.y, curAnchor.z)
      stageGroupRef.current.scale.setScalar(curScale)
    }

    if (floorCoreRef.current) {
      const pulse = 1 + Math.sin(s.swingClock * 2.6) * 0.06
      floorCoreRef.current.scale.set(pulse, pulse, 1)
      floorCoreRef.current.material.opacity = 0.8 + Math.sin(s.swingClock * 2.6) * 0.14
    }

    if (outerDialRef.current) {
      outerDialRef.current.rotation.z = s.swingClock * 0.18
    }

    if (innerOrbitRef.current) {
      innerOrbitRef.current.rotation.y = -s.swingClock * 0.45
      innerOrbitRef.current.rotation.x = Math.PI / 2 + 0.14 + Math.sin(s.swingClock * 0.85) * 0.06
    }

    if (shockRingRef.current) {
      if (s.shockProgress > 0 && s.shockProgress < 0.99) {
        shockRingRef.current.visible = true
        const scaleR = 0.55 + s.shockProgress * 1.45
        shockRingRef.current.scale.set(scaleR, scaleR * 0.72, 1)
        shockRingRef.current.material.opacity = (1 - s.shockProgress) * 0.72
      } else {
        shockRingRef.current.visible = false
      }
    }

    if (shockRing2Ref.current) {
      const p2 = THREE.MathUtils.clamp((s.shockProgress - 0.18) / 0.82, 0, 1)
      if (p2 > 0 && p2 < 0.99) {
        shockRing2Ref.current.visible = true
        const scaleR2 = 0.48 + p2 * 1.65
        shockRing2Ref.current.scale.set(scaleR2, scaleR2 * 0.72, 1)
        shockRing2Ref.current.material.opacity = (1 - p2) * 0.48
      } else {
        shockRing2Ref.current.visible = false
      }
    }

    if (scanBeamRef.current) {
      if (s.shockProgress > 0 && s.shockProgress < 0.98) {
        scanBeamRef.current.visible = true
        const bp = s.shockProgress
        scanBeamRef.current.position.y = 0.15 + bp * 1.85
        scanBeamRef.current.material.opacity = Math.sin(bp * Math.PI) * 0.52
      } else if (s.phase === 'idle') {
        const cycle = s.idleTime % 7.5
        if (cycle > 1.2 && cycle < 3.4) {
          const bp = (cycle - 1.2) / 2.2
          scanBeamRef.current.visible = true
          scanBeamRef.current.position.y = 0.1 + bp * 1.9
          scanBeamRef.current.material.opacity = Math.sin(bp * Math.PI) * 0.24
        } else {
          scanBeamRef.current.visible = false
        }
      } else {
        scanBeamRef.current.visible = false
      }
    }

    if (motesRef.current) {
      const posAttr = motesRef.current.geometry.getAttribute('position')
      const arr = posAttr.array
      for (let i = 0; i < MOTE_COUNT; i++) {
        const d = moteData[i]
        const y = (d.height + s.swingClock * d.speed) % 2.45
        const a = d.angle + s.swingClock * d.drift
        const rad = d.radius + Math.sin(s.swingClock * 0.9 + i) * 0.06
        arr[i * 3] = Math.cos(a) * rad
        arr[i * 3 + 1] = y
        arr[i * 3 + 2] = Math.sin(a) * rad * 0.65
      }
      posAttr.needsUpdate = true
    }

    if (cursorLightRef.current) {
      const targetLX = curAnchor.x + pointerRef.current.x * 2.4
      const targetLY = curAnchor.y + ROBOT_METRICS.footOffsetY * curScale + pointerRef.current.y * 1.6
      cursorLightRef.current.position.x = THREE.MathUtils.lerp(cursorLightRef.current.position.x, targetLX, dt * 4.5)
      cursorLightRef.current.position.y = THREE.MathUtils.lerp(cursorLightRef.current.position.y, targetLY, dt * 4.5)
      cursorLightRef.current.position.z = curAnchor.z + 3.4
    }

    const ropeTopX = curAnchor.x - 0.12 * curScale
    const ropeTopY = curBounds.top + 3.2
    const ropeTopZ = curAnchor.z
    const startHangY = curBounds.top + 1.4 * curScale
    const releaseHangY = Math.min(standCoM.y + 0.30 * curScale, curBounds.top - 1.24 * curScale)

    if (s.mode === 0) {
      const swingThetaX = Math.sin(s.swingClock * 2.3) * 0.17 * s.swingAmp
      const swingThetaZ = Math.cos(s.swingClock * 1.7 + 0.5) * 0.065 * s.swingAmp
      const currentY = THREE.MathUtils.lerp(startHangY, releaseHangY, s.hangDrop)
      const ropeLen = Math.max(0.8, ropeTopY - (currentY + 0.6 * curScale))

      r.positionGroup.position.set(
        ropeTopX + Math.sin(swingThetaX) * ropeLen * 0.22,
        currentY + (1 - Math.cos(swingThetaX)) * 0.08 * curScale,
        ropeTopZ + Math.sin(swingThetaZ) * 0.2 * curScale
      )
      r.yawGroup.rotation.y = s.yaw + Math.sin(s.swingClock * 1.4) * 0.17 * s.swingAmp
      r.flipPivot.rotation.set(swingThetaX * 0.36, 0, -swingThetaX * 0.5)
    } else if (s.mode === 1) {
      const u = s.flipProgress
      const targetMidX = THREE.MathUtils.lerp(scratch.flipStart.x, standCoM.x, 0.72)
      const targetMidY = standCoM.y + 0.22 * curScale
      const arcHeight = 0.22 * curScale
      r.positionGroup.position.set(
        THREE.MathUtils.lerp(scratch.flipStart.x, targetMidX, u),
        THREE.MathUtils.lerp(scratch.flipStart.y, targetMidY, u) + 4 * arcHeight * u * (1 - u),
        THREE.MathUtils.lerp(scratch.flipStart.z, standCoM.z + 0.1 * curScale, u)
      )
      r.yawGroup.rotation.y = s.yaw
      r.flipPivot.rotation.set(s.flipAngle, 0, 0)
    } else if (s.mode === 2) {
      const u = s.approachProgress
      const arcDrop = 0.16 * curScale * Math.sin(u * Math.PI)
      r.positionGroup.position.set(
        THREE.MathUtils.lerp(scratch.flipEnd.x, standCoM.x, u),
        THREE.MathUtils.lerp(scratch.flipEnd.y, standCoM.y, u) + arcDrop + s.bounceY * curScale,
        THREE.MathUtils.lerp(scratch.flipEnd.z, standCoM.z, u)
      )
      r.yawGroup.rotation.y = THREE.MathUtils.lerp(s.yaw, -0.22, u)
      r.flipPivot.rotation.set(0, 0, 0)
    } else {
      r.positionGroup.position.set(standCoM.x, standCoM.y, standCoM.z)
      r.yawGroup.rotation.y = s.yaw
      r.flipPivot.rotation.set(0, 0, 0)
    }

    if (s.sitWeight > 0.0001 && sitM) {
      const sw = s.sitWeight
      const sitOffX = Math.sin(SETTLED_YAW) * sitM.sitZOffset * curScale
      const sitOffZ = Math.cos(SETTLED_YAW) * sitM.sitZOffset * curScale
      const dampedBounce = s.bounceY * (1 - sw * 0.85) * curScale
      const targetSitY = curAnchor.y + sitM.sitCoMOffsetY * curScale + dampedBounce
      r.positionGroup.position.set(
        THREE.MathUtils.lerp(r.positionGroup.position.x, curAnchor.x + sitOffX, sw),
        THREE.MathUtils.lerp(r.positionGroup.position.y, targetSitY, sw),
        THREE.MathUtils.lerp(r.positionGroup.position.z, curAnchor.z + sitOffZ, sw)
      )
      r.yawGroup.rotation.y = THREE.MathUtils.lerp(r.yawGroup.rotation.y, SETTLED_YAW, sw)
    }

    r.positionGroup.visible = s.robotVisible
    r.positionGroup.scale.setScalar(curScale)

    const sqY = s.squashY
    const sqXZ = 1 / Math.sqrt(Math.max(0.6, sqY))
    r.squashGroup.scale.set(sqXZ, sqY, sqXZ)
    r.squashGroup.position.y = -0.14 + (sqY - 1) * ROBOT_METRICS.footOffsetY

    const isIdle = s.phase === 'idle'
    if (isIdle) s.idleTime += dt
    const tIdle = s.idleTime

    const breath = (isIdle || s.standWeight > 0.8) ? Math.sin(s.swingClock * 2.2) * 0.016 : 0
    r.torso.position.y = 0.02 + breath

    const prep = s.prepWeight
    const tuck = s.tuckWeight
    const stand = s.standWeight
    const crouch = s.landingCrouch
    const wave = s.waveWeight
    const hang = 1 - Math.max(s.releaseBlend, stand)

    r.torso.rotation.x =
      hang * (0.04 + prep * 0.24) +
      tuck * 0.42 +
      stand * (0.02 + crouch * 0.22 + breath * 0.4)

    const waveOsc = wave > 0.02 ? Math.sin(s.swingClock * 11) * 0.28 * wave : 0
    const microArm = isIdle ? Math.sin(s.swingClock * 1.4) * 0.032 : 0

    const rShX = hang * (-2.62 + prep * 0.14) + tuck * -1.25 + stand * (-0.08 - wave * 2.35)
    const rShZ = hang * 0.50 + tuck * 0.08 + stand * (0.18 + microArm + wave * (0.42 + waveOsc))
    const rElX = hang * (-0.18 - prep * 0.12) + tuck * -1.05 + stand * (-0.28 - wave * 0.35)

    const lShX = hang * (-2.48 + prep * 0.12) + tuck * -1.25 + stand * (-0.06 + microArm * 0.8)
    const lShZ = hang * -0.52 + tuck * -0.08 + stand * (-0.18 - microArm)
    const lElX = hang * (-0.30 - prep * 0.14) + tuck * -1.05 + stand * -0.26

    r.shoulderR.rotation.set(rShX, 0, rShZ, 'ZYX')
    r.elbowR.rotation.set(rElX, 0, 0, 'ZYX')
    r.shoulderL.rotation.set(lShX, 0, lShZ, 'ZYX')
    r.elbowL.rotation.set(lElX, 0, 0, 'ZYX')

    if (s.sitWeight > 0.0001) {
      const wArmL = s.sitWeight
      const wArmR = s.sitWeight * (1 - wave)
      const fSign = sitM ? sitM.hipSign : -1
      const armBreath = isIdle ? Math.sin(s.swingClock * 1.4) * 0.022 : 0
      const sitShX = fSign * 0.42
      const sitElX = fSign * 0.72
      r.shoulderR.rotation.set(
        THREE.MathUtils.lerp(r.shoulderR.rotation.x, sitShX + armBreath, wArmR),
        r.shoulderR.rotation.y,
        THREE.MathUtils.lerp(r.shoulderR.rotation.z, 0.22 + microArm, wArmR),
        'ZYX'
      )
      r.elbowR.rotation.set(
        THREE.MathUtils.lerp(r.elbowR.rotation.x, sitElX, wArmR),
        r.elbowR.rotation.y,
        r.elbowR.rotation.z,
        'ZYX'
      )
      r.shoulderL.rotation.set(
        THREE.MathUtils.lerp(r.shoulderL.rotation.x, sitShX - armBreath * 0.7, wArmL),
        r.shoulderL.rotation.y,
        THREE.MathUtils.lerp(r.shoulderL.rotation.z, -0.22 - microArm, wArmL),
        'ZYX'
      )
      r.elbowL.rotation.set(
        THREE.MathUtils.lerp(r.elbowL.rotation.x, sitElX, wArmL),
        r.elbowL.rotation.y,
        r.elbowL.rotation.z,
        'ZYX'
      )
    }

    const legLag = hang * Math.sin(s.swingClock * 2.3 - 0.5) * 0.14 * s.swingAmp
    r.hipL.rotation.set(
      hang * (0.1 + legLag - prep * 0.32) + tuck * -1.45 + stand * (-0.05 - crouch * 0.42),
      0,
      stand * -0.055,
      'ZYX'
    )
    r.hipR.rotation.set(
      hang * (0.04 + legLag * 0.8 - prep * 0.28) + tuck * -1.45 + stand * (-0.05 - crouch * 0.42),
      0,
      stand * 0.055,
      'ZYX'
    )
    r.kneeL.rotation.set(
      hang * (0.16 + prep * 0.45) + tuck * 1.55 + stand * (0.08 + crouch * 0.72),
      0,
      0,
      'ZYX'
    )
    r.kneeR.rotation.set(
      hang * (0.20 + prep * 0.40) + tuck * 1.55 + stand * (0.08 + crouch * 0.72),
      0,
      0,
      'ZYX'
    )

    if (s.sitWeight > 0.0001 && sitM) {
      const wl = s.sitWeight
      const legBreath = isIdle ? Math.sin(s.swingClock * 1.15) * 0.018 : 0
      const footSwingL = isIdle ? Math.sin(s.swingClock * 1.25) * 0.045 * sitM.danglingFactor : 0
      const footSwingR = isIdle ? Math.sin(s.swingClock * 1.25 + 1.1) * 0.045 * sitM.danglingFactor : 0
      const splayL = sitM.splaySignL * 0.07
      const splayR = -sitM.splaySignL * 0.07

      r.hipL.rotation.set(
        THREE.MathUtils.lerp(r.hipL.rotation.x, sitM.hipSitAngle + legBreath * sitM.hipSign, wl),
        THREE.MathUtils.lerp(r.hipL.rotation.y, 0, wl),
        THREE.MathUtils.lerp(r.hipL.rotation.z, splayL, wl),
        'XYZ'
      )
      r.hipR.rotation.set(
        THREE.MathUtils.lerp(r.hipR.rotation.x, sitM.hipSitAngle - legBreath * 0.5 * sitM.hipSign, wl),
        THREE.MathUtils.lerp(r.hipR.rotation.y, 0, wl),
        THREE.MathUtils.lerp(r.hipR.rotation.z, splayR, wl),
        'XYZ'
      )
      r.kneeL.rotation.set(
        THREE.MathUtils.lerp(r.kneeL.rotation.x, sitM.kneeSitAngle + footSwingL * sitM.kneeSign, wl),
        THREE.MathUtils.lerp(r.kneeL.rotation.y, 0, wl),
        THREE.MathUtils.lerp(r.kneeL.rotation.z, 0, wl),
        'XYZ'
      )
      r.kneeR.rotation.set(
        THREE.MathUtils.lerp(r.kneeR.rotation.x, sitM.kneeSitAngle + footSwingR * sitM.kneeSign, wl),
        THREE.MathUtils.lerp(r.kneeR.rotation.y, 0, wl),
        THREE.MathUtils.lerp(r.kneeR.rotation.z, 0, wl),
        'XYZ'
      )
    }

    if (isIdle || wave > 0.05) {
      const curiosityTilt = Math.sin(tIdle * 0.6) * 0.075 + wave * 0.1
      const lookXTarget = THREE.MathUtils.clamp(pointerRef.current.x * 0.26, -0.28, 0.28)
      const lookYTarget = THREE.MathUtils.clamp(pointerRef.current.y * 0.14, -0.14, 0.16)
      s.headLookX = THREE.MathUtils.lerp(s.headLookX, lookXTarget, dt * 3.2)
      s.headLookY = THREE.MathUtils.lerp(s.headLookY, lookYTarget, dt * 3.2)
      r.head.rotation.set(-s.headLookY + 0.02, s.headLookX, curiosityTilt)
    } else {
      r.head.rotation.set(hang * (-0.10 - prep * 0.08) + tuck * 0.22 + stand * 0.02, 0, hang * -0.04)
    }

    s.blinkTimer -= dt
    if (s.blinkTimer <= 0 && s.blinkPhase === 0) s.blinkPhase = 0.001
    let eyeScaleY = 1
    if (s.blinkPhase > 0) {
      s.blinkPhase += dt * 7.8
      if (s.blinkPhase < 1) {
        eyeScaleY = 1 - s.blinkPhase * 0.92
      } else if (s.blinkPhase < 2) {
        eyeScaleY = 0.08 + (s.blinkPhase - 1) * 0.92
      } else {
        s.blinkPhase = 0
        if (s.blinkDoublePending) {
          s.blinkDoublePending = false
          s.blinkTimer = 0.14
        } else {
          s.blinkDoublePending = Math.random() < 0.28
          s.blinkTimer = 2.4 + Math.random() * 2.8
        }
      }
    }
    const cheerScale = wave > 0.1 ? 1.08 : 1.0
    r.eyeL.scale.y = eyeScaleY * cheerScale
    r.eyeR.scale.y = eyeScaleY * cheerScale
    if (r.eyeHaloL) r.eyeHaloL.scale.y = 1.45 * eyeScaleY
    if (r.eyeHaloR) r.eyeHaloR.scale.y = 1.45 * eyeScaleY
    if (r.mouth) r.mouth.scale.set(1 + wave * 0.22, 1 + Math.sin(s.swingClock * 2.4) * 0.08, 1)

    const pulse = Math.sin(s.swingClock * 3.1) * 0.45
    if (r.backCoreMat) r.backCoreMat.emissiveIntensity = 1.9 + pulse + s.thrusterBoost * 1.6
    if (r.chestCoreMat) r.chestCoreMat.emissiveIntensity = 2.25 + pulse * 0.9
    if (r.antennaTipMat) r.antennaTipMat.emissiveIntensity = 2.35 + Math.sin(s.swingClock * 4.2) * 0.75
    if (r.thrusterGlowL) r.thrusterGlowL.opacity = 0.24 + s.thrusterBoost * 0.68
    if (r.thrusterGlowR) r.thrusterGlowR.opacity = 0.24 + s.thrusterBoost * 0.68

    r.positionGroup.updateMatrixWorld(true)
    if (rope && s.ropeVisible) {
      if (!s.hasPrevCom) {
        scratch.prevCom.copy(r.positionGroup.position)
        s.hasPrevCom = true
      }
      const velX = (r.positionGroup.position.x - scratch.prevCom.x) / Math.max(dt, 0.008)
      const velZ = (r.positionGroup.position.z - scratch.prevCom.z) / Math.max(dt, 0.008)
      scratch.prevCom.copy(r.positionGroup.position)

      if (s.ropeAttached && r.handR && r.handL) {
        r.handR.getWorldPosition(scratch.handRWorld)
        r.handL.getWorldPosition(scratch.handLWorld)
        s.ropeEndWorld.lerpVectors(scratch.handRWorld, scratch.handLWorld, 0.5)
        const targetEndY = s.ropeEndWorld.y - 0.16 * curScale
        const entryY = THREE.MathUtils.lerp(ropeTopY - 0.15, targetEndY, s.ropeDropProgress)
        const lagX = THREE.MathUtils.clamp(-velX * 0.045, -0.35, 0.35)
        const lagZ = THREE.MathUtils.clamp(-velZ * 0.035, -0.25, 0.25)
        s.swayLagX = THREE.MathUtils.lerp(s.swayLagX, lagX, dt * 8)
        s.swayLagZ = THREE.MathUtils.lerp(s.swayLagZ, lagZ, dt * 8)

        rope.update({
          topX: ropeTopX,
          topY: ropeTopY,
          topZ: ropeTopZ,
          endX: s.ropeDropProgress < 0.99 ? THREE.MathUtils.lerp(ropeTopX, s.ropeEndWorld.x, s.ropeDropProgress) : s.ropeEndWorld.x,
          endY: entryY,
          endZ: s.ropeEndWorld.z,
          swayLagX: s.swayLagX,
          swayLagZ: s.swayLagZ,
          visible: true,
          scale: curScale,
        })
      } else {
        const retractY = THREE.MathUtils.lerp(s.ropeEndWorld.y - 0.16 * curScale, ropeTopY + 0.5, s.ropeRetractProgress)
        const whipFade = 1 - s.ropeRetractProgress
        s.swayLagX = THREE.MathUtils.lerp(s.swayLagX, Math.sin(s.ropeRetractProgress * 11) * 0.16 * whipFade, dt * 10)
        rope.update({
          topX: ropeTopX,
          topY: ropeTopY,
          topZ: ropeTopZ,
          endX: THREE.MathUtils.lerp(s.ropeEndWorld.x, ropeTopX, s.ropeRetractProgress),
          endY: retractY,
          endZ: THREE.MathUtils.lerp(s.ropeEndWorld.z, ropeTopZ, s.ropeRetractProgress),
          swayLagX: s.swayLagX,
          swayLagZ: s.swayLagZ * whipFade,
          visible: s.ropeRetractProgress < 0.99,
          scale: curScale,
        })
      }
    } else if (rope) {
      rope.update({ visible: false, topX: 0, topY: 10, topZ: 0, endX: 0, endY: 10, endZ: 0, swayLagX: 0, swayLagZ: 0 })
    }

    if (s.camActive) {
      scratch.focusPoint.copy(SETTLED_CAMERA.target)
      const sinEl = Math.sin(s.camElevation)
      const cosEl = Math.cos(s.camElevation)
      scratch.camPos.set(
        scratch.focusPoint.x + Math.sin(s.camAzimuth) * cosEl * s.camDistance,
        scratch.focusPoint.y + sinEl * s.camDistance,
        scratch.focusPoint.z + Math.cos(s.camAzimuth) * cosEl * s.camDistance
      )
      camera.position.lerp(scratch.camPos, Math.min(1, dt * 9))
      camera.fov = THREE.MathUtils.lerp(camera.fov, s.camFov, Math.min(1, dt * 7))
      camera.updateProjectionMatrix()
      camera.lookAt(scratch.focusPoint)
    }
  })

  return (
    <>
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.9} position={[6, 6, 7]} scale={[8, 6, 1]} color="#f0ffff" />
        <Lightformer intensity={2.2} position={[-6, 3, 2]} scale={[6, 6, 1]} color="#38efe6" />
        <Lightformer intensity={2.7} position={[0, 4, -7]} scale={[10, 5, 1]} color="#8afff8" />
        <Lightformer intensity={0.95} position={[0, -5, 3]} scale={[10, 6, 1]} color="#0d454c" />
      </Environment>

      <hemisphereLight args={['#ccffff', '#062024', 1.05]} />
      <directionalLight
        position={[5, 9, 8]}
        intensity={2.45}
        color="#f6ffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-radius={5}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-5, 5, -5]} intensity={1.85} color="#28f2ff" />
      <pointLight ref={cursorLightRef} position={[2.2, 1.0, 3.6]} intensity={2.2} distance={10} color="#7afffa" />

      <group ref={stageGroupRef} name="open-stage-floor">
        <mesh ref={floorCoreRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
          <planeGeometry args={[2.35, 1.7]} />
          <meshBasicMaterial map={haloTex} transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.009, 0]} scale={[1, 0.72, 1]}>
          <mesh ref={outerDialRef}>
            <planeGeometry args={[1.55, 1.55]} />
            <meshBasicMaterial map={dialTex} transparent opacity={0.82} depthWrite={false} blending={THREE.AdditiveBlending} />
          </mesh>
        </group>

        <mesh ref={innerOrbitRef} position={[0, 0.22, 0]}>
          <torusGeometry args={[0.76, 0.008, 8, 72]} />
          <meshBasicMaterial color="#68fff8" transparent opacity={0.28} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        <mesh ref={shockRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} visible={false} scale={[1, 0.72, 1]}>
          <ringGeometry args={[0.5, 0.57, 64]} />
          <meshBasicMaterial color="#7affff" transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        <mesh ref={shockRing2Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 0]} visible={false} scale={[1, 0.72, 1]}>
          <ringGeometry args={[0.45, 0.5, 64]} />
          <meshBasicMaterial color="#2df2ee" transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        <mesh ref={scanBeamRef} position={[0, 0.4, 0]} visible={false}>
          <cylinderGeometry args={[0.62, 0.62, 0.42, 48, 1, true]} />
          <meshBasicMaterial
            map={beamTex}
            transparent
            opacity={0.35}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
          <planeGeometry args={[2.8, 2.4]} />
          <shadowMaterial transparent opacity={0.5} color="#01090b" />
        </mesh>

        <points ref={motesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[motePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            map={moteTex}
            color="#8cfffb"
            size={0.14}
            transparent
            opacity={0.78}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
              <FrostedPedestal
          dims={pedestalDims}
          groupRef={pedestalGroupRef}
          glassMatRef={pedestalGlassMatRef}
          coreMatRef={pedestalCoreMatRef}
          topRimMatRef={pedestalTopRimMatRef}
          baseRimMatRef={pedestalBaseRimMatRef}
        />
      </group>

      <DynamicRope ref={ropeRef} />
      <RobotRig ref={robotRef} />
    </>
  )
}
