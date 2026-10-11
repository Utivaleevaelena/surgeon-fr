import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/* ──────────────────────────────────────────────────────────────
   Main anatomique 3D procédurale (os + gaines, tendons, muscles, nerf).
   Réagit au curseur : rotation, flexion et écartement des doigts.
   Aucune texture ni modèle externe : tout est généré en code.
   ────────────────────────────────────────────────────────────── */

const COL = {
  bone: '#e6d6bb',
  sheath: '#f1e6d2',
  tendon: '#e2b65a',
  tendonPale: '#fbf4e2',
  muscle: '#c27064',
  muscleDeep: '#a64f4a',
  nerve: '#5f88c9',
  nail: '#f6e6e0',
}

const mat = (color, o = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.3, metalness: 0, ...o })

const M = {
  bone: mat(COL.bone),
  sheath: mat(COL.sheath, { roughness: 0.45 }),
  tendon: mat(COL.tendon, { roughness: 0.3, clearcoat: 0.8 }),
  tendonPale: mat(COL.tendonPale, { roughness: 0.3, clearcoat: 0.8 }),
  muscle: mat(COL.muscle, { roughness: 0.5, clearcoat: 0.35 }),
  muscleDeep: mat(COL.muscleDeep, { roughness: 0.55, clearcoat: 0.3 }),
  nerve: mat(COL.nerve, { roughness: 0.35, clearcoat: 0.7 }),
  nail: mat(COL.nail, { roughness: 0.2, clearcoat: 1 }),
}

const spindle = (rx, ry, rz, material, pos, rot = [0, 0, 0]) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), material)
  m.scale.set(rx, ry, rz)
  m.position.set(...pos)
  m.rotation.set(...rot)
  return m
}

const tube = (points, radius, material, seg = 40) => {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
  return new THREE.Mesh(new THREE.TubeGeometry(curve, seg, radius, 8, false), material)
}

/** Une phalange : noyau + faisceaux de tendons dorsaux + anneaux de poulie + articulation. */
function segment(L, r, { tip = false } = {}) {
  const g = new THREE.Group()
  const core = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.92, Math.max(L - r * 1.5, 0.1), 6, 16), M.bone)
  core.position.y = L / 2
  g.add(core)

  const angles = [-0.95, -0.35, 0.3, 0.9]
  angles.forEach((a, i) => {
    const t = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 0.15, r * 0.15, L * 0.9, 8),
      i % 2 ? M.tendonPale : M.tendon,
    )
    t.position.set(Math.sin(a) * r * 0.86, L / 2, Math.cos(a) * r * 0.86)
    g.add(t)
  })
  ;[0.28, 0.72].forEach((k) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.98, r * 0.13, 8, 24), M.sheath)
    ring.rotation.x = Math.PI / 2
    ring.position.y = L * k
    g.add(ring)
  })
  const knuckle = new THREE.Mesh(new THREE.SphereGeometry(r * 1.06, 18, 14), M.sheath)
  knuckle.position.y = L
  g.add(knuckle)
  if (tip) {
    const pad = new THREE.Mesh(new THREE.SphereGeometry(r * 0.95, 18, 14), M.bone)
    pad.position.y = L
    g.add(pad)
    const nail = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), M.nail)
    nail.scale.set(r * 0.62, r * 0.9, r * 0.2)
    nail.position.set(0, L * 0.82, r * 0.8)
    g.add(nail)
  }
  return g
}

/** Doigt à 3 articulations : renvoie le groupe racine + les pivots à animer. */
function finger(lengths, radii, x, z = 0) {
  const root = new THREE.Group()
  root.position.set(x, 0, z)
  const pivots = []
  let parent = root
  let offset = 0
  lengths.forEach((L, i) => {
    const pivot = new THREE.Group()
    pivot.position.y = offset
    pivot.add(segment(L, radii[i], { tip: i === lengths.length - 1 }))
    parent.add(pivot)
    pivots.push(pivot)
    parent = pivot
    offset = L
  })
  return { root, pivots }
}

function buildHand() {
  const hand = new THREE.Group()

  /* Paume ------------------------------------------------------ */
  const palm = new THREE.Group()
  palm.add(spindle(2.2, 2.35, 0.9, M.bone, [0, 2.15, 0]))
  // éminences thénar / hypothénar
  palm.add(spindle(1.0, 1.55, 0.75, M.muscle, [-1.75, 1.1, 0.42], [0, 0, 0.35]))
  palm.add(spindle(0.62, 1.5, 0.6, M.muscleDeep, [1.8, 1.4, 0.4], [0, 0, -0.12]))
  // petits muscles entre les métacarpiens
  ;[-1, 0, 1].forEach((k) => palm.add(spindle(0.3, 0.75, 0.28, M.muscle, [k * 1.0, 3.7, 0.6])))
  // faisceaux de tendons du poignet vers chaque doigt
  const fx = [-1.5, -0.5, 0.5, 1.5]
  fx.forEach((x, i) => {
    palm.add(tube([[x * 0.4, -0.8, 0.75], [x * 0.7, 1.4, 0.82], [x, 4.2, 0.62]], 0.15, M.tendon))
    palm.add(tube([[x * 0.4 + 0.22, -0.8, 0.7], [x * 0.7 + 0.2, 1.4, 0.78], [x + 0.2, 4.2, 0.58]], 0.1, M.tendonPale))
    if (i % 2 === 0) palm.add(tube([[x * 0.4 - 0.2, -0.8, 0.7], [x * 0.7 - 0.2, 1.5, 0.78], [x - 0.2, 4.2, 0.56]], 0.08, M.tendon))
  })
  // nerf médian (bleu)
  palm.add(tube([[0.2, -2.6, 0.7], [0.1, -0.4, 0.95], [-0.3, 1.8, 0.95], [-0.8, 3.6, 0.7]], 0.09, M.nerve))
  palm.add(tube([[0.2, -2.6, 0.7], [0.5, 0, 0.95], [0.9, 2.0, 0.92], [1.0, 3.7, 0.68]], 0.07, M.nerve))
  hand.add(palm)

  /* Avant-bras -------------------------------------------------- */
  const arm = new THREE.Group()
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 2.05, 7.5, 32, 1, true), M.bone)
  sleeve.position.y = -3.7
  arm.add(sleeve)
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.2, 32), M.bone)
  cap.position.y = -0.05
  arm.add(cap)
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2
    const mm = spindle(0.62, 2.9, 0.55, i % 2 ? M.muscleDeep : M.muscle, [Math.cos(a) * 1.55, -3.6, Math.sin(a) * 1.35 * 0.75 + 0.2], [0, 0, 0])
    mm.rotation.z = Math.cos(a) * 0.05
    arm.add(mm)
  }
  for (let i = 0; i < 6; i++) {
    const x = -1.2 + i * 0.48
    arm.add(tube([[x * 1.25, -6.2, 1.1], [x * 1.05, -3.4, 1.18], [x * 0.7, -0.4, 0.95]], 0.12, i % 2 ? M.tendonPale : M.tendon))
  }
  hand.add(arm)

  /* Doigts ------------------------------------------------------ */
  const defs = [
    { len: [1.55, 0.9, 0.82], r: [0.36, 0.31, 0.28], x: -1.55 }, // auriculaire
    { len: [2.0, 1.15, 0.92], r: [0.4, 0.34, 0.3], x: -0.52 }, // annulaire
    { len: [2.2, 1.3, 0.98], r: [0.41, 0.35, 0.31], x: 0.52 }, // majeur
    { len: [1.95, 1.1, 0.9], r: [0.4, 0.34, 0.3], x: 1.55 }, // index
  ]
  const fingers = defs.map((d, i) => {
    const f = finger(d.len, d.r, d.x, 0)
    f.root.position.y = 4.35
    f.root.rotation.z = (i - 1.5) * -0.15
    hand.add(f.root)
    return f
  })

  /* Pouce (3 pivots : CMC, MCP, IP) ------------------------------ */
  const thumb = finger([1.9, 1.45, 1.1], [0.5, 0.42, 0.36], 0, 0)
  thumb.root.position.set(-1.9, 0.5, 0.3)
  thumb.root.rotation.set(0.1, 0.35, 0.95)
  hand.add(thumb.root)

  return { hand, fingers, thumb }
}

export default function Hand3D({ onError, className = '' }) {
  const wrap = useRef(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch (e) {
      onError?.(e)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.92
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y'
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environmentIntensity = 0.5

    const key = new THREE.DirectionalLight('#ffffff', 1.5)
    key.position.set(6, 10, 14)
    const rim = new THREE.DirectionalLight('#ffd9a8', 1.6)
    rim.position.set(-9, 4, -8)
    const fill = new THREE.HemisphereLight('#dbe9f4', '#d9c3a3', 0.45)
    scene.add(key, rim, fill)

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200)
    camera.position.set(0, 1.5, 34)
    camera.lookAt(0, 1.5, 0)

    const { hand, fingers, thumb } = buildHand()
    const pivot = new THREE.Group()
    pivot.add(hand)
    hand.position.y = -1.4
    scene.add(pivot)

    const BASE = { x: 0, y: -0.32, z: 0.42 }
    pivot.rotation.set(BASE.x, BASE.y, BASE.z)

    const state = { nx: 0.25, ny: -0.1, tnx: 0.25, tny: -0.1, curl: 0.55, tcurl: 0.55 }

    const size = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      // adapte le cadrage au format (portrait mobile vs paysage)
      camera.position.z = camera.aspect < 0.85 ? 44 : 34
      camera.updateProjectionMatrix()
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(el)

    const onMove = (e) => {
      const host = el.closest('section') || el
      const r = host.getBoundingClientRect()
      state.tnx = THREE.MathUtils.clamp(((e.clientX - (r.left + r.width * 0.72)) / (r.width * 0.5)), -1.3, 1.3)
      state.tny = THREE.MathUtils.clamp(((e.clientY - (r.top + r.height * 0.5)) / (r.height * 0.5)), -1.3, 1.3)
    }
    if (!reduce) window.addEventListener('pointermove', onMove, { passive: true })

    const pose = (t) => {
      const idle = reduce ? 0 : 1
      // curseur en haut → doigts tendus ; en bas → doigts fléchis
      state.tcurl = THREE.MathUtils.clamp(0.62 + state.tny * 0.55, 0.05, 1.25)
      fingers.forEach((f, i) => {
        const wave = Math.sin(t * 1.1 + i * 0.7) * 0.05 * idle
        const c = state.curl
        const k = [0.78, 0.9, 1, 0.95][i]
        f.pivots[0].rotation.x = -(0.05 + 0.28 * c * k + wave)
        f.pivots[1].rotation.x = -(0.1 + 0.5 * c * k + wave * 1.2)
        f.pivots[2].rotation.x = -(0.05 + 0.34 * c * k + wave)
        f.root.rotation.z = (i - 1.5) * -0.15 + state.nx * 0.08 * (i - 1.5)
      })
      const tw = Math.sin(t * 0.9) * 0.04 * idle
      thumb.pivots[0].rotation.x = -0.1 - state.curl * 0.2 + tw
      thumb.pivots[1].rotation.x = -(0.15 + 0.4 * state.curl) + tw
      thumb.pivots[2].rotation.x = -(0.1 + 0.35 * state.curl) + tw
      thumb.root.rotation.z = 0.95 - state.nx * 0.18
    }

    let raf = 0
    let running = false
    let last = performance.now()
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = now / 1000
      const k = 1 - Math.exp(-dt * 4.5)
      state.nx += (state.tnx - state.nx) * k
      state.ny += (state.tny - state.ny) * k
      state.curl += (state.tcurl - state.curl) * k
      pose(t)
      pivot.rotation.y = BASE.y + state.nx * 0.55 + (reduce ? 0 : Math.sin(t * 0.5) * 0.05)
      pivot.rotation.x = BASE.x + state.ny * 0.28
      pivot.rotation.z = BASE.z - state.nx * 0.06
      pivot.position.y = reduce ? 0 : Math.sin(t * 0.8) * 0.18
      renderer.render(scene, camera)
    }
    const start = () => {
      if (running || reduce) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    // image fixe unique si mouvement réduit
    pose(0)
    renderer.render(scene, camera)

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.05 })
    io.observe(el)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
      })
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onError])

  return (
    <div
      ref={wrap}
      role="img"
      aria-label="Main anatomique en 3D : os, tendons, muscles et nerf. Elle s’oriente en suivant le curseur."
      className={className}
    />
  )
}
