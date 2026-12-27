import { useEffect, useRef } from 'react'

const layers = [
  {
    id: 'huegelkette',
    src: '/illustrationen/hero/hero-huegelkette.webp',
    anchors: ['auftakt'],
    position: '64% 56%',
    mobilePosition: '68% 58%',
  },
  {
    id: 'streuobst',
    src: '/illustrationen/motive/motiv-1-streuobstwiese.webp',
    anchors: ['haltung'],
    position: '62% 78%',
    mobilePosition: '52% 68%',
  },
  {
    id: 'bach',
    src: '/illustrationen/motive/motiv-2-bach-im-tal.webp',
    anchors: ['leistung'],
    position: '28% 86%',
    mobilePosition: '40% 100%',
  },
  {
    id: 'nebel',
    src: '/illustrationen/motive/motiv-3-nebel-im-tal.webp',
    anchors: ['ablauf', 'beispiele'],
    position: '62% 58%',
    mobilePosition: '54% 36%',
  },
  {
    id: 'turm',
    src: '/illustrationen/motive/motiv-4-waldrand-mit-turm.webp',
    anchors: ['kontakt'],
    position: '78% 22%',
    mobilePosition: '78% 18%',
  },
] as const

type Blob = {
  x: number
  y: number
  radius: number
  speed: number
  drift: number
  alpha: number
}

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function lerp(from: number, to: number, amount: number) {
  return from + (to - from) * amount
}

function sectionBox(id: string) {
  const node = document.getElementById(id)
  if (!node) return null
  const top = node.offsetTop
  return { top, bottom: top + node.offsetHeight, height: node.offsetHeight }
}

function fogAt(scrollY: number) {
  const stops: Array<{ y: number; fog: number }> = [{ y: 0, fog: 0.06 }]
  const haltung = sectionBox('haltung')
  const leistung = sectionBox('leistung')
  const ablauf = sectionBox('ablauf')
  const beispiele = sectionBox('beispiele')
  const kontakt = sectionBox('kontakt')
  const pageEnd = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

  if (haltung) stops.push({ y: haltung.top, fog: 0.12 })
  if (leistung) stops.push({ y: leistung.top, fog: 0.24 })
  if (ablauf) stops.push({ y: ablauf.top, fog: 0.5 })
  if (beispiele) {
    stops.push({ y: beispiele.top, fog: 0.78 })
    stops.push({ y: beispiele.top + beispiele.height * 0.45, fog: 0.92 })
  }
  if (kontakt) stops.push({ y: kontakt.top, fog: 0.28 })
  stops.push({ y: pageEnd, fog: 0.08 })

  for (let index = 1; index < stops.length; index += 1) {
    const previous = stops[index - 1]
    const next = stops[index]
    if (!previous || !next) continue
    if (scrollY <= next.y) {
      const span = Math.max(1, next.y - previous.y)
      return lerp(previous.fog, next.fog, clamp((scrollY - previous.y) / span))
    }
  }

  return stops[stops.length - 1]?.fog ?? 0.08
}

function layerOpacity(scrollY: number, anchors: readonly string[]) {
  const first = sectionBox(anchors[0] ?? '')
  const last = sectionBox(anchors[anchors.length - 1] ?? '')
  if (!first || !last) return 0

  const blend = window.innerHeight * 0.28
  const view = scrollY + window.innerHeight * 0.42
  const pageBottom = document.documentElement.scrollHeight
  const reachesEnd = last.bottom >= pageBottom - 4
  const start = first.top
  const end = reachesEnd ? pageBottom + window.innerHeight : last.bottom

  if (view <= start - blend) return 0
  if (view < start) return clamp((view - (start - blend)) / blend)
  if (reachesEnd || view <= end - blend) return 1
  if (view < end) return clamp((end - view) / blend)
  return 0
}

function layerShift(scrollY: number, anchors: readonly string[], reducedMotion: boolean) {
  if (reducedMotion) return 0
  const first = sectionBox(anchors[0] ?? '')
  const last = sectionBox(anchors[anchors.length - 1] ?? '')
  if (!first || !last) return 0
  const span = Math.max(1, last.bottom - first.top)
  const local = clamp((scrollY + window.innerHeight * 0.35 - first.top) / span)
  return (local - 0.5) * 56
}

function makeBlobs(width: number, height: number): Blob[] {
  return Array.from({ length: 34 }, (_, index) => ({
    x: ((index * 97) % 100) / 100 * width,
    y: height * (0.38 + ((index * 37) % 58) / 100),
    radius: 90 + (index % 7) * 28,
    speed: 8 + (index % 5) * 3.4,
    drift: index % 2 === 0 ? 1 : -1,
    alpha: 0.16 + (index % 4) * 0.05,
  }))
}

type ValleyJourneyProps = {
  reducedMotion: boolean
}

export function ValleyJourney({ reducedMotion }: ValleyJourneyProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    let frame = 0
    let running = true
    let blobs: Blob[] = []
    let fog = 0.06
    const layerNodes = Array.from(root.querySelectorAll<HTMLElement>('[data-layer]'))

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(window.innerWidth * ratio)
      canvas.height = Math.floor(window.innerHeight * ratio)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      blobs = makeBlobs(window.innerWidth, window.innerHeight)
      const mobile = window.innerWidth < 961
      layers.forEach((layer, index) => {
        const node = layerNodes[index]
        if (!node) return
        const position = mobile ? layer.mobilePosition : layer.position
        node.querySelectorAll('img').forEach((image) => {
          image.style.objectPosition = position
        })
      })
      updateScene(performance.now())
    }

    const paintFog = (time: number) => {
      const width = window.innerWidth
      const height = window.innerHeight
      context.clearRect(0, 0, width, height)
      if (fog < 0.02) return

      const wash = context.createLinearGradient(0, height * 0.28, 0, height)
      wash.addColorStop(0, `rgba(236, 234, 224, 0)`)
      wash.addColorStop(0.42, `rgba(236, 234, 224, ${fog * 0.46})`)
      wash.addColorStop(1, `rgba(228, 226, 214, ${fog * 0.88})`)
      context.fillStyle = wash
      context.fillRect(0, 0, width, height)

      for (const blob of blobs) {
        const travel = reducedMotion ? 0 : ((time / 1000) * blob.speed * blob.drift) % (width + blob.radius * 2)
        const x = ((blob.x + travel) % (width + blob.radius * 2) + (width + blob.radius * 2)) % (width + blob.radius * 2) - blob.radius
        const y = blob.y + (reducedMotion ? 0 : Math.sin(time / 1800 + blob.x) * 10)
        const gradient = context.createRadialGradient(x, y, blob.radius * 0.12, x, y, blob.radius)
        gradient.addColorStop(0, `rgba(244, 242, 234, ${blob.alpha * fog})`)
        gradient.addColorStop(1, 'rgba(244, 242, 234, 0)')
        context.fillStyle = gradient
        context.beginPath()
        context.ellipse(x, y, blob.radius * 1.35, blob.radius * 0.62, 0, 0, Math.PI * 2)
        context.fill()
      }
    }

    const updateScene = (time: number) => {
      const scrollY = window.scrollY
      fog = fogAt(scrollY)
      document.documentElement.style.setProperty('--fog', fog.toFixed(3))
      document.body.dataset.fog = fog.toFixed(2)

      layers.forEach((layer, index) => {
        const node = layerNodes[index]
        if (!node) return
        const opacity = layerOpacity(scrollY, layer.anchors)
        const shift = layerShift(scrollY, layer.anchors, reducedMotion)
        node.style.opacity = opacity.toFixed(3)
        node.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`
      })

      paintFog(time)
    }

    const tick = (time: number) => {
      if (!running) return
      updateScene(time)
      if (!reducedMotion) frame = window.requestAnimationFrame(tick)
    }

    const onScroll = () => {
      if (reducedMotion) updateScene(0)
    }

    resize()
    if (!reducedMotion) frame = window.requestAnimationFrame(tick)

    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [reducedMotion])

  return (
    <div className="valley" ref={rootRef} aria-hidden="true">
      {layers.map((layer) => (
        <div className="valley-layer" data-layer={layer.id} key={layer.id}>
          <img src={layer.src} alt="" style={{ objectPosition: layer.position }} />
        </div>
      ))}
      <div className="valley-mist" />
      <canvas className="valley-fog" ref={canvasRef} />
    </div>
  )
}
