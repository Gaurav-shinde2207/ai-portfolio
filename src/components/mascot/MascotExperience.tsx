import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Bot, X } from 'lucide-react'

type MascotState = 'idle' | 'think' | 'coding' | 'discover' | 'celebrate' | 'wave' | 'guide'

const navigation = [
  { label: 'AI Projects', href: '#projects' },
  { label: 'Meet the Engineer', href: '#about' },
  { label: 'Technical Stack', href: '#expertise' },
  { label: 'Experience', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const messages: Record<MascotState, string> = {
  idle: "I'm CYRIX. I process information. Humans process coffee. Somehow, we both get things done.",
  think: 'Models are interesting. The engineering around them is where things get complicated.',
  coding: 'Project files detected. I promise to judge the variable names quietly.',
  discover: 'Good find. Here is how the system fits together.',
  celebrate: 'A useful discovery. I have allocated one (1) unit of enthusiasm.',
  wave: "Welcome, explorer. I'm CYRIX. Take a look around.",
  guide: "You've explored the systems. Interested in building something together?",
}

function StaticCyrix() {
  return (
    <svg className="cyrix-poster" viewBox="0 0 360 440" role="img" aria-label="CYRIX, a graphite and white AI companion with electric blue eyes">
      <ellipse cx="180" cy="422" rx="112" ry="11" fill="#080b10" opacity=".5" />
      <path d="M108 226 92 348l43 31 18-104m58-49 18 122-43 31-18-104" fill="#11151c" stroke="#aab5c1" strokeWidth="4" />
      <path d="m127 348 33 9-5 41h-59q-8-5 2-15l29-35m105 0-33 9 5 41h59q8-5-2-15l-29-35" fill="#e8edf2" stroke="#aab5c1" strokeWidth="4" />
      <path d="m118 197 19-28h86l20 28-10 135-53 28-53-28z" fill="#11151c" stroke="#aab5c1" strokeWidth="4" />
      <path d="m137 171 43 22 43-22 14 33-57 26-57-26z" fill="#e8edf2" />
      <path d="m158 192 22 10 22-10" fill="none" stroke="#8667d8" strokeWidth="4" />
      <path d="M105 206 78 286l18 15 39-72m120-23 27 80-18 15-39-72" fill="#11151c" stroke="#aab5c1" strokeWidth="4" />
      <circle cx="88" cy="294" r="13" fill="#e8edf2" stroke="#aab5c1" strokeWidth="3" />
      <circle cx="272" cy="294" r="13" fill="#e8edf2" stroke="#aab5c1" strokeWidth="3" />
      <path d="m133 59 19-23h56l19 23 9 73-24 47h-64l-24-47z" fill="#11151c" stroke="#aab5c1" strokeWidth="4" />
      <path d="m138 83 15-10h54l15 10-4 40-17 18h-42l-17-18z" fill="#e8edf2" />
      <path d="M151 101h18m22 0h18" stroke="#39c6ff" strokeWidth="8" strokeLinecap="round" />
      <path d="M164 123q16 10 32 0" fill="none" stroke="#11151c" strokeWidth="3" strokeLinecap="round" />
      <path d="m131 90-12-10m110 10 12-10" stroke="#8667d8" strokeWidth="4" strokeLinecap="round" />
      <path d="m168 147 12 8 12-8" fill="none" stroke="#aab5c1" strokeWidth="3" />
    </svg>
  )
}

function MascotCanvas({ state, onOpen }: { state: MascotState; onOpen: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef(state)
  const [fallback, setFallback] = useState(false)

  useEffect(() => { stateRef.current = state }, [state])

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    if (!canvas || !host) return

    let disposed = false
    let inViewport = false
    let visible = false
    let raf = 0
    let renderer: import('three').WebGLRenderer | undefined
    let scene: import('three').Scene | undefined
    let mixer: import('three').AnimationMixer | undefined
    let currentAction: import('three').AnimationAction | undefined
    const actions = new Map<string, import('three').AnimationAction>()
    let cleanupScene = () => {}
    let placeholder: { root: import('three').Group; head: import('three').Group; torso: import('three').Mesh; arm: import('three').Group; eyes: import('three').Mesh[] } | undefined
    let loadedRoot: import('three').Object3D | undefined
    let pointerX = 0
    let pointerY = 0
    let elapsed = 0
    let stateStartedAt = 0
    let lastState: MascotState = 'idle'
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const observer = new IntersectionObserver(([entry]) => {
      inViewport = !!entry?.isIntersecting
      visible = inViewport && !document.hidden
      if (visible) raf = requestAnimationFrame(draw)
      else cancelAnimationFrame(raf)
    }, { threshold: 0.08 })
    observer.observe(host)

    const draw = (now: number) => {
      if (disposed || !renderer || !scene || !visible) return
      if (!reducedMotion.matches) raf = requestAnimationFrame(draw)
      const dt = reducedMotion.matches ? 0 : Math.min(0.05, Math.max(0, (now - elapsed) / 1000))
      elapsed = now
      const activeState = stateRef.current
      if (activeState !== lastState) {
        lastState = activeState
        stateStartedAt = now
        if (mixer && currentAction) {
          const actionKey = [...actions.keys()].find((name) => name.includes(activeState))
          const next = actionKey ? actions.get(actionKey) : undefined
          if (next) {
            next.reset().play()
            currentAction.crossFadeTo(next, 0.45, false)
            currentAction = next
          }
        }
      }
      if (placeholder) {
        const t = now / 1000
        const phase = (now - stateStartedAt) / 1000
        const targetArm = activeState === 'wave' ? -1.9 : activeState === 'think' ? -1.2 : activeState === 'discover' || activeState === 'guide' ? -1.45 : activeState === 'celebrate' ? -2.3 : activeState === 'coding' ? -0.5 : 0.18
        const blend = reducedMotion.matches ? 1 : Math.min(1, dt * 4)
        placeholder.arm.rotation.z += (targetArm - placeholder.arm.rotation.z) * blend
        placeholder.head.rotation.x += ((activeState === 'think' ? -0.16 : -pointerY * 0.12) - placeholder.head.rotation.x) * blend
        placeholder.head.rotation.y += ((pointerX * 0.17) - placeholder.head.rotation.y) * blend
        placeholder.root.position.y = reducedMotion.matches ? 0 : Math.sin(t * 1.5) * 0.035
        placeholder.torso.scale.y = reducedMotion.matches ? 1 : 1 + Math.sin(t * 1.1) * 0.012
        if (activeState === 'celebrate' && phase < 0.65) placeholder.root.position.y += Math.sin((phase / 0.65) * Math.PI) * 0.14
        placeholder.eyes.forEach((eye) => {
          const blink = !reducedMotion.matches && Math.sin(t * 0.8 + 2) > 0.997 ? 0.12 : 1
          eye.scale.y = blink
          const material = eye.material as import('three').MeshStandardMaterial
          material.emissiveIntensity = activeState === 'discover' || activeState === 'celebrate' ? 2.1 : 1.1
        })
      }
      mixer?.update(dt)
      renderer.render(scene, camera)
    }

    let camera: import('three').PerspectiveCamera
    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
      pointerY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))
    }
    const onVisibility = () => {
      visible = !document.hidden && !!host.getBoundingClientRect().height && inViewport
      if (document.hidden) cancelAnimationFrame(raf)
      else if (visible) raf = requestAnimationFrame(draw)
    }

    void (async () => {
      try {
        const THREE = await import('three')
        if (disposed) return
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.setSize(host.clientWidth, host.clientHeight, false)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        scene = new THREE.Scene()
        camera = new THREE.PerspectiveCamera(32, host.clientWidth / host.clientHeight, 0.1, 40)
        camera.position.set(0, 1.18, 6.8)
        scene.add(new THREE.HemisphereLight(0xe8edf2, 0x11151c, 2.2))
        const key = new THREE.DirectionalLight(0xe8edf2, 3)
        key.position.set(-3, 5, 6)
        scene.add(key)
        const rim = new THREE.PointLight(0x39c6ff, 14, 8)
        rim.position.set(2.6, 2.1, -1.5)
        scene.add(rim)
        const violet = new THREE.PointLight(0x8667d8, 7, 8)
        violet.position.set(-2, 1, -2)
        scene.add(violet)

        const availableModel = await fetch('/models/cyrix/cyrix.glb', { method: 'HEAD' }).then((response) => response.ok).catch(() => false)
        if (availableModel && !disposed) {
          const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js')
          const gltf = await new GLTFLoader().loadAsync('/models/cyrix/cyrix.glb')
          loadedRoot = gltf.scene
          scene.add(loadedRoot)
          if (gltf.animations.length) {
            mixer = new THREE.AnimationMixer(loadedRoot)
            for (const clip of gltf.animations) actions.set(clip.name.toLowerCase(), mixer.clipAction(clip))
            const idle = gltf.animations.find((clip) => clip.name.toLowerCase().includes('idle')) ?? gltf.animations[0]
            if (idle) { currentAction = actions.get(idle.name.toLowerCase()); currentAction?.play() }
          }
        } else {
          // Temporary, clearly documented scene stand-in. Replace with a rigged CYRIX GLB.
          const root = new THREE.Group()
          scene.add(root)
          const graphite = new THREE.MeshStandardMaterial({ color: 0x11151c, roughness: 0.48, metalness: 0.22 })
          const white = new THREE.MeshStandardMaterial({ color: 0xe8edf2, roughness: 0.35, metalness: 0.12 })
          const blue = new THREE.MeshStandardMaterial({ color: 0x39c6ff, emissive: 0x1280bb, emissiveIntensity: 1.2, roughness: 0.24 })
          const violetMat = new THREE.MeshStandardMaterial({ color: 0x8667d8, emissive: 0x332069, emissiveIntensity: 0.35, roughness: 0.32 })
          const make = (geometry: import('three').BufferGeometry, material: import('three').Material, parent: import('three').Object3D, pos: [number, number, number], scale?: [number, number, number]) => {
            const mesh = new THREE.Mesh(geometry, material)
            mesh.position.set(...pos)
            if (scale) mesh.scale.set(...scale)
            mesh.castShadow = false
            mesh.receiveShadow = false
            parent.add(mesh)
            return mesh
          }
          const torso = make(new THREE.CapsuleGeometry(0.48, 0.6, 4, 10), graphite, root, [0, 0.12, 0])
          make(new THREE.BoxGeometry(0.72, 0.66, 0.08), white, root, [0, 0.12, 0.44])
          make(new THREE.TorusGeometry(0.12, 0.025, 8, 24), violetMat, root, [0, -0.11, 0.5]).rotation.x = 0.2
          const head = new THREE.Group(); head.position.set(0, 1.23, 0); root.add(head)
          make(new THREE.SphereGeometry(0.49, 32, 24), graphite, head, [0, 0.12, 0], [0.91, 1.1, 0.82])
          make(new THREE.SphereGeometry(0.38, 32, 20), white, head, [0, 0.09, 0.34], [0.94, 0.72, 0.28])
          const eyes = [make(new THREE.SphereGeometry(0.06, 16, 12), blue, head, [-0.14, 0.12, 0.59], [1, 0.72, 0.55]), make(new THREE.SphereGeometry(0.06, 16, 12), blue, head, [0.14, 0.12, 0.59], [1, 0.72, 0.55])]
          make(new THREE.TorusGeometry(0.11, 0.018, 8, 20, Math.PI), graphite, head, [0, -0.02, 0.59]).rotation.z = Math.PI
          const antenna = make(new THREE.CylinderGeometry(0.018, 0.025, 0.19, 8), white, head, [0, 0.66, 0])
          make(new THREE.SphereGeometry(0.06, 16, 12), violetMat, head, [0, 0.77, 0])
          const leftArm = new THREE.Group(); leftArm.position.set(-0.48, 0.46, 0); root.add(leftArm)
          make(new THREE.CapsuleGeometry(0.13, 0.48, 4, 8), white, leftArm, [0, -0.31, 0])
          make(new THREE.SphereGeometry(0.16, 16, 12), graphite, leftArm, [0, -0.63, 0.04])
          const rightArm = new THREE.Group(); rightArm.position.set(0.48, 0.46, 0); root.add(rightArm)
          make(new THREE.CapsuleGeometry(0.13, 0.48, 4, 8), white, rightArm, [0, -0.31, 0])
          make(new THREE.SphereGeometry(0.16, 16, 12), graphite, rightArm, [0, -0.63, 0.04])
          const legs = new THREE.Group(); root.add(legs)
          for (const x of [-0.24, 0.24]) {
            make(new THREE.CapsuleGeometry(0.16, 0.48, 4, 8), graphite, legs, [x, -0.58, 0])
            make(new THREE.BoxGeometry(0.29, 0.15, 0.43), white, legs, [x, -0.95, 0.1])
          }
          // The pose controls below are deliberately simple and are not a substitute for a rig.
          placeholder = { root, head, torso, arm: rightArm, eyes }
          void leftArm; void antenna
          root.position.y = -0.35
        }
        const resize = () => {
          if (!renderer || !camera || !host.clientWidth || !host.clientHeight) return
          renderer.setSize(host.clientWidth, host.clientHeight, false)
          camera.aspect = host.clientWidth / host.clientHeight
          camera.updateProjectionMatrix()
        }
        const resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(host)
        cleanupScene = () => {
          resizeObserver.disconnect()
          scene?.traverse((object) => {
            const mesh = object as import('three').Mesh
            if (!mesh.isMesh) return
            mesh.geometry.dispose()
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
            materials.forEach((material) => {
              for (const value of Object.values(material)) if (value instanceof THREE.Texture) value.dispose()
              material.dispose()
            })
          })
          mixer?.stopAllAction()
          renderer?.dispose()
          renderer?.forceContextLoss()
        }
        if (disposed) { cleanupScene(); return }
        if (visible && !reducedMotion.matches) raf = requestAnimationFrame(draw)
      } catch {
        if (!disposed) setFallback(true)
        renderer?.dispose()
        renderer?.forceContextLoss()
      }
    })()

    const onReducedMotion = () => {
      cancelAnimationFrame(raf)
      if (!reducedMotion.matches && visible) raf = requestAnimationFrame(draw)
      if (reducedMotion.matches && visible) raf = requestAnimationFrame(draw)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    reducedMotion.addEventListener('change', onReducedMotion)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibility)
      reducedMotion.removeEventListener('change', onReducedMotion)
      cleanupScene()
    }
  }, [])

  return (
    <div ref={hostRef} className="cyrix-scene" data-testid="cyrix-scene" role="button" tabIndex={0} aria-label="Open CYRIX portfolio guide" onClick={onOpen} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onOpen() } }}>
      <canvas ref={canvasRef} className={fallback ? 'cyrix-canvas is-hidden' : 'cyrix-canvas'} aria-hidden="true" />
      {fallback && <StaticCyrix />}
    </div>
  )
}

export default function MascotExperience() {
  const [state, setState] = useState<MascotState>('wave')
  const [panelOpen, setPanelOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const panelWasOpen = useRef(false)
  const projectInteractions = useRef(0)

  useEffect(() => {
    if (!['wave', 'think', 'coding', 'discover', 'celebrate'].includes(state)) return
    const timeout = window.setTimeout(() => setState('idle'), state === 'wave' || state === 'celebrate' ? 1800 : 2400)
    return () => window.clearTimeout(timeout)
  }, [state])

  useEffect(() => {
    const section = (id: string) => document.getElementById(id)
    const targets = ['about', 'projects', 'expertise', 'contact'].map(section).filter((value): value is HTMLElement => !!value)
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (!current || panelOpen) return
      const next: MascotState = current.target.id === 'projects' ? 'coding' : current.target.id === 'expertise' ? 'think' : current.target.id === 'contact' ? 'guide' : 'idle'
      setState(next)
    }, { threshold: [0.18, 0.4, 0.65] })
    targets.forEach((target) => observer.observe(target))
    const onPointerOver = (event: PointerEvent) => {
      if (panelOpen || !(event.target instanceof Element)) return
      if (event.target.closest('#projects article')) setState('coding')
    }
    const onPortfolioClick = (event: MouseEvent) => {
      if (panelOpen || !(event.target instanceof Element)) return
      if (event.target.closest('#projects article')) {
        projectInteractions.current += 1
        setState(projectInteractions.current % 2 === 0 ? 'celebrate' : 'discover')
      }
      else if (event.target.closest('a[href="#contact"]')) setState('guide')
    }
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('click', onPortfolioClick)
    return () => {
      observer.disconnect()
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('click', onPortfolioClick)
    }
  }, [panelOpen])

  useEffect(() => {
    if (!panelOpen) {
      if (panelWasOpen.current) {
        panelWasOpen.current = false
        requestAnimationFrame(() => triggerRef.current?.focus())
      }
      return
    }
    panelWasOpen.current = true
    panelRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanelOpen(false)
        triggerRef.current?.focus()
      } else if (event.key === 'Tab') {
        const controls = panelRef.current?.querySelectorAll<HTMLElement>('button, a[href]')
        if (!controls?.length) return
        const first = controls[0]!
        const last = controls[controls.length - 1]!
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [panelOpen])

  const openPanel = () => {
    setState('wave')
    setPanelOpen(true)
  }

  return (
    <div className="cyrix-experience">
      <MascotCanvas state={state} onOpen={openPanel} />
      <p className="cyrix-credit">CYRIX · INTERACTIVE 3D CONCEPT</p>
      <button ref={triggerRef} type="button" className="cyrix-float" aria-label="Open CYRIX guide" aria-haspopup="dialog" aria-expanded={panelOpen} onClick={openPanel}>
        <Bot size={22} aria-hidden="true" />
        <span>Ask CYRIX</span>
      </button>
      {panelOpen && (
        <div className="cyrix-panel-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) { setPanelOpen(false); triggerRef.current?.focus() } }}>
          <section ref={panelRef} className="cyrix-panel" role="dialog" aria-modal="true" aria-labelledby="cyrix-title">
            <header className="cyrix-panel-header">
              <div><p className="cyrix-kicker">AI COMPANION · ONLINE</p><h2 id="cyrix-title">CYRIX</h2></div>
              <button type="button" className="cyrix-close" aria-label="Close CYRIX guide" onClick={() => { setPanelOpen(false); triggerRef.current?.focus() }}><X size={18} /></button>
            </header>
            <p className="cyrix-message" aria-live="polite">{messages[state] ?? 'What are you interested in exploring?'}</p>
            <nav aria-label="Explore portfolio sections" className="cyrix-nav">
              {navigation.map((item) => (
                <a key={item.label} href={item.href} onClick={() => { setPanelOpen(false); triggerRef.current?.focus(); setState(item.href === '#contact' ? 'guide' : 'discover') }}>
                  {item.label}<ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </nav>
            <p className="cyrix-note">Predefined guide · no external AI calls</p>
          </section>
        </div>
      )}
    </div>
  )
}

