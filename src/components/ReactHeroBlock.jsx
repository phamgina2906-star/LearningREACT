import { useEffect, useRef } from 'react'
import './ReactHeroBlock.css'

const VIEWBOX_WIDTH = 240
const VIEWBOX_HEIGHT = 276

// Isometric rounded diamond centered at (120, 0):
// half-width rx = 96, half-height ry = 56 (30deg isometric aspect), corner inset t = 0.17
const TOP_FACE_PATH =
  'M 103.68 -46.48 ' +
  'Q 120 -56 136.32 -46.48 ' +
  'L 199.68 -9.52 ' +
  'Q 216 0 199.68 9.52 ' +
  'L 136.32 46.48 ' +
  'Q 120 56 103.68 46.48 ' +
  'L 40.32 9.52 ' +
  'Q 24 0 40.32 -9.52 Z'

function createSideWallPath(thickness) {
  const h = thickness
  return (
    `M 32.16 0 ` +
    `L 32.16 ${h} ` +
    `Q 32.16 ${(4.76 + h).toFixed(2)} 40.32 ${(9.52 + h).toFixed(2)} ` +
    `L 103.68 ${(46.48 + h).toFixed(2)} ` +
    `Q 120 ${(56 + h).toFixed(2)} 136.32 ${(46.48 + h).toFixed(2)} ` +
    `L 199.68 ${(9.52 + h).toFixed(2)} ` +
    `Q 207.84 ${(4.76 + h).toFixed(2)} 207.84 ${h} ` +
    `L 207.84 0 ` +
    `Q 207.84 4.76 199.68 9.52 ` +
    `L 136.32 46.48 ` +
    `Q 120 56 103.68 46.48 ` +
    `L 40.32 9.52 ` +
    `Q 32.16 4.76 32.16 0 Z`
  )
}

function createBottomEdgePath(thickness) {
  const h = thickness
  return (
    `M 32.16 ${h} ` +
    `Q 32.16 ${(4.76 + h).toFixed(2)} 40.32 ${(9.52 + h).toFixed(2)} ` +
    `L 103.68 ${(46.48 + h).toFixed(2)} ` +
    `Q 120 ${(56 + h).toFixed(2)} 136.32 ${(46.48 + h).toFixed(2)} ` +
    `L 199.68 ${(9.52 + h).toFixed(2)} ` +
    `Q 207.84 ${(4.76 + h).toFixed(2)} 207.84 ${h}`
  )
}

const REACT_SLAB_THICKNESS = 15
const VITE_SLAB_THICKNESS = 22

const REACT_SIDE_PATH = createSideWallPath(REACT_SLAB_THICKNESS)
const REACT_BOTTOM_EDGE_PATH = createBottomEdgePath(REACT_SLAB_THICKNESS)
const VITE_SIDE_PATH = createSideWallPath(VITE_SLAB_THICKNESS)

// Vertical positions inside the SVG coordinate system
const VITE_SLAB_Y = 192
const REACT_MIN_Y = 64 // Highest position (lift = 1)
const REACT_MAX_Y = 170 // Lowest docked position (lift = 0)
const INITIAL_LIFT = 0.56

const LEFT_CORNER_X = 32.16
const RIGHT_CORNER_X = 207.84

const REACT_LOGO_PATH =
  'M210.483 73.824a171.49 171.49 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621c6.238-30.281 2.16-54.676-11.769-62.708c-13.355-7.7-35.196.329-57.254 19.526a171.23 171.23 0 0 0-6.375 5.848a155.866 155.866 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233C50.33 10.957 46.379 33.89 51.995 62.588a170.974 170.974 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a145.52 145.52 0 0 0 6.921 2.165a167.467 167.467 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266c13.744 7.926 36.812-.22 59.273-19.855a145.567 145.567 0 0 0 5.342-4.923a168.064 168.064 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586c13.731-7.949 18.194-32.003 12.4-61.268a145.016 145.016 0 0 0-1.535-6.842c1.62-.48 3.21-.974 4.76-1.488c29.348-9.723 48.443-25.443 48.443-41.52c0-15.417-17.868-30.326-45.517-39.844Zm-6.365 70.984c-1.4.463-2.836.91-4.3 1.345c-3.24-10.257-7.612-21.163-12.963-32.432c5.106-11 9.31-21.767 12.459-31.957c2.619.758 5.16 1.557 7.61 2.4c23.69 8.156 38.14 20.213 38.14 29.504c0 9.896-15.606 22.743-40.946 31.14Zm-10.514 20.834c2.562 12.94 2.927 24.64 1.23 33.787c-1.524 8.219-4.59 13.698-8.382 15.893c-8.067 4.67-25.32-1.4-43.927-17.412a156.726 156.726 0 0 1-6.437-5.87c7.214-7.889 14.423-17.06 21.459-27.246c12.376-1.098 24.068-2.894 34.671-5.345a134.17 134.17 0 0 1 1.386 6.193ZM87.276 214.515c-7.882 2.783-14.16 2.863-17.955.675c-8.075-4.657-11.432-22.636-6.853-46.752a156.923 156.923 0 0 1 1.869-8.499c10.486 2.32 22.093 3.988 34.498 4.994c7.084 9.967 14.501 19.128 21.976 27.15a134.668 134.668 0 0 1-4.877 4.492c-9.933 8.682-19.886 14.842-28.658 17.94ZM50.35 144.747c-12.483-4.267-22.792-9.812-29.858-15.863c-6.35-5.437-9.555-10.836-9.555-15.216c0-9.322 13.897-21.212 37.076-29.293c2.813-.98 5.757-1.905 8.812-2.773c3.204 10.42 7.406 21.315 12.477 32.332c-5.137 11.18-9.399 22.249-12.634 32.792a134.718 134.718 0 0 1-6.318-1.979Zm12.378-84.26c-4.811-24.587-1.616-43.134 6.425-47.789c8.564-4.958 27.502 2.111 47.463 19.835a144.318 144.318 0 0 1 3.841 3.545c-7.438 7.987-14.787 17.08-21.808 26.988c-12.04 1.116-23.565 2.908-34.161 5.309a160.342 160.342 0 0 1-1.76-7.887Zm110.427 27.268a347.8 347.8 0 0 0-7.785-12.803c8.168 1.033 15.994 2.404 23.343 4.08c-2.206 7.072-4.956 14.465-8.193 22.045a381.151 381.151 0 0 0-7.365-13.322Zm-45.032-43.861c5.044 5.465 10.096 11.566 15.065 18.186a322.04 322.04 0 0 0-30.257-.006c4.974-6.559 10.069-12.652 15.192-18.18ZM82.802 87.83a323.167 323.167 0 0 0-7.227 13.238c-3.184-7.553-5.909-14.98-8.134-22.152c7.304-1.634 15.093-2.97 23.209-3.984a321.524 321.524 0 0 0-7.848 12.897Zm8.081 65.352c-8.385-.936-16.291-2.203-23.593-3.793c2.26-7.3 5.045-14.885 8.298-22.6a321.187 321.187 0 0 0 7.257 13.246c2.594 4.48 5.28 8.868 8.038 13.147Zm37.542 31.03c-5.184-5.592-10.354-11.779-15.403-18.433c4.902.192 9.899.29 14.978.29c5.218 0 10.376-.117 15.453-.343c-4.985 6.774-10.018 12.97-15.028 18.486Zm52.198-57.817c3.422 7.8 6.306 15.345 8.596 22.52c-7.422 1.694-15.436 3.058-23.88 4.071a382.417 382.417 0 0 0 7.859-13.026a347.403 347.403 0 0 0 7.425-13.565Zm-16.898 8.101a358.557 358.557 0 0 1-12.281 19.815a329.4 329.4 0 0 1-23.444.823c-7.967 0-15.716-.248-23.178-.732a310.202 310.202 0 0 1-12.513-19.846h.001a307.41 307.41 0 0 1-10.923-20.627a310.278 310.278 0 0 1 10.89-20.637l-.001.001a307.318 307.318 0 0 1 12.413-19.761c7.613-.576 15.42-.876 23.31-.876H128c7.926 0 15.743.303 23.354.883a329.357 329.357 0 0 1 12.335 19.695a358.489 358.489 0 0 1 11.036 20.54a329.472 329.472 0 0 1-11 20.722Zm22.56-122.124c8.572 4.944 11.906 24.881 6.52 51.026c-.344 1.668-.73 3.367-1.15 5.09c-10.622-2.452-22.155-4.275-34.23-5.408c-7.034-10.017-14.323-19.124-21.64-27.008a160.789 160.789 0 0 1 5.888-5.4c18.9-16.447 36.564-22.941 44.612-18.3ZM128 90.808c12.625 0 22.86 10.235 22.86 22.86s-10.235 22.86-22.86 22.86s-22.86-10.235-22.86-22.86s10.235-22.86 22.86-22.86Z'

const VITE_BOLT_PATH =
  'M40.151 45.71c-.663.844-2.02.374-2.02-.699V34.708a2.26 2.26 0 0 0-2.262-2.262H24.493c-.92 0-1.457-1.04-.92-1.788l7.479-10.471c1.07-1.498 0-3.578-1.842-3.578H15.443c-.92 0-1.456-1.04-.92-1.788l9.696-13.576c.213-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.472c-1.07 1.497 0 3.578 1.842 3.578h11.376c.944 0 1.474 1.087.89 1.83L40.153 45.712z'

const VITE_PARENS_PATH =
  'M6.919 0c-9.198 13.166-9.252 33.575 0 46.789h6.215c-9.25-13.214-9.196-33.623 0-46.789zm62.424 0h-6.215c9.198 13.166 9.252 33.575 0 46.789h6.215c9.25-13.214 9.196-33.623 0-46.789'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export default function ReactHeroBlock() {
  const stageRef = useRef(null)
  const reactSlabRef = useRef(null)
  const reactIconSpinRef = useRef(null)
  const reactGlowRef = useRef(null)
  const castShadowRef = useRef(null)
  const leftGuideRef = useRef(null)
  const rightGuideRef = useRef(null)
  const guideGradRef = useRef(null)
  const indicatorFillRef = useRef(null)

  const targetLiftRef = useRef(INITIAL_LIFT)
  const currentLiftRef = useRef(INITIAL_LIFT)
  const rafIdRef = useRef(null)
  const startAnimationRef = useRef(null)

  useEffect(() => {
    const applyLiftToDom = (lift) => {
      const slabY = REACT_MAX_Y - lift * (REACT_MAX_Y - REACT_MIN_Y)
      const guideStartY = slabY + REACT_SLAB_THICKNESS
      const guideSpan = Math.max(0, VITE_SLAB_Y - guideStartY)
      const guideOpacity = clamp(guideSpan / 28, 0, 1) * 0.9

      if (reactSlabRef.current) {
        reactSlabRef.current.setAttribute(
          'transform',
          `translate(0 ${slabY.toFixed(2)})`,
        )
      }

      // Subtle reactive rotation on the React atom as the block moves
      if (reactIconSpinRef.current) {
        const angle = (lift - INITIAL_LIFT) * 48
        reactIconSpinRef.current.setAttribute(
          'transform',
          `rotate(${angle.toFixed(2)})`,
        )
      }

      if (reactGlowRef.current) {
        const glowOpacity = 0.22 + lift * 0.36
        reactGlowRef.current.setAttribute('opacity', glowOpacity.toFixed(3))
      }

      // Dynamic shadow projected onto the Vite top face (local center 120, 0)
      if (castShadowRef.current) {
        const shadowScale = 0.92 - lift * 0.28
        const shadowOpacity = 0.36 - lift * 0.24
        castShadowRef.current.setAttribute(
          'transform',
          `translate(120 0) scale(${shadowScale.toFixed(3)}) translate(-120 0)`,
        )
        castShadowRef.current.setAttribute(
          'opacity',
          clamp(shadowOpacity, 0.06, 0.36).toFixed(3),
        )
      }

      if (guideGradRef.current) {
        guideGradRef.current.setAttribute('y1', guideStartY.toFixed(2))
        guideGradRef.current.setAttribute('y2', String(VITE_SLAB_Y))
      }

      if (leftGuideRef.current && rightGuideRef.current) {
        leftGuideRef.current.setAttribute('y1', guideStartY.toFixed(2))
        leftGuideRef.current.setAttribute('y2', String(VITE_SLAB_Y))
        leftGuideRef.current.setAttribute('opacity', guideOpacity.toFixed(3))

        rightGuideRef.current.setAttribute('y1', guideStartY.toFixed(2))
        rightGuideRef.current.setAttribute('y2', String(VITE_SLAB_Y))
        rightGuideRef.current.setAttribute('opacity', guideOpacity.toFixed(3))
      }

      if (indicatorFillRef.current) {
        indicatorFillRef.current.style.setProperty(
          '--lift-pct',
          `${(lift * 100).toFixed(1)}%`,
        )
      }

      if (stageRef.current) {
        stageRef.current.setAttribute(
          'aria-valuenow',
          String(Math.round(lift * 100)),
        )
      }
    }

    const stepAnimation = () => {
      const diff = targetLiftRef.current - currentLiftRef.current
      if (Math.abs(diff) < 0.0008) {
        currentLiftRef.current = targetLiftRef.current
        applyLiftToDom(currentLiftRef.current)
        rafIdRef.current = null
        return
      }

      currentLiftRef.current += diff * 0.14
      applyLiftToDom(currentLiftRef.current)
      rafIdRef.current = requestAnimationFrame(stepAnimation)
    }

    const startAnimation = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(stepAnimation)
      }
    }

    startAnimationRef.current = startAnimation

    const nudgeLift = (delta) => {
      const next = clamp(targetLiftRef.current + delta, 0, 1)
      if (next !== targetLiftRef.current) {
        targetLiftRef.current = next
        startAnimation()
        return true
      }
      return false
    }

    // Apply initial pose immediately on mount
    applyLiftToDom(INITIAL_LIFT)

    // Normalize wheel delta across discrete mouse wheels and trackpads
    const getNormalizedDeltaY = (event) => {
      if (event.deltaMode === 1) return event.deltaY * 18
      if (event.deltaMode === 2) return event.deltaY * 320
      return event.deltaY
    }

    const handleWindowWheel = (event) => {
      if (Math.abs(event.deltaY) < 0.5) return

      const deltaY = getNormalizedDeltaY(event)
      // Scroll wheel UP (deltaY < 0) -> React block moves UP
      // Scroll wheel DOWN (deltaY > 0) -> React block moves DOWN
      const liftDelta = -deltaY * 0.0016
      const isOverStage =
        stageRef.current !== null && stageRef.current.contains(event.target)

      const canMove =
        (liftDelta > 0 && targetLiftRef.current < 1) ||
        (liftDelta < 0 && targetLiftRef.current > 0)

      if (isOverStage && canMove) {
        event.preventDefault()
      }

      nudgeLift(liftDelta)
    }

    const handleKeyDown = (event) => {
      if (stageRef.current && document.activeElement === stageRef.current) {
        if (event.key === 'ArrowUp') {
          event.preventDefault()
          nudgeLift(0.14)
        } else if (event.key === 'ArrowDown') {
          event.preventDefault()
          nudgeLift(-0.14)
        } else if (event.key === 'Home') {
          event.preventDefault()
          targetLiftRef.current = 1
          startAnimation()
        } else if (event.key === 'End') {
          event.preventDefault()
          targetLiftRef.current = 0
          startAnimation()
        }
      }
    }

    window.addEventListener('wheel', handleWindowWheel, { passive: false })
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('wheel', handleWindowWheel)
      window.removeEventListener('keydown', handleKeyDown)
      startAnimationRef.current = null
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
    }
  }, [])

  const handleReset = () => {
    targetLiftRef.current = INITIAL_LIFT
    startAnimationRef.current?.()
  }

  return (
    <div
      ref={stageRef}
      className="react-hero-stage"
      role="slider"
      tabIndex={0}
      aria-label="Độ cao khối biểu tượng React (lăn chuột để di chuyển lên xuống)"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(INITIAL_LIFT * 100)}
      onDoubleClick={handleReset}
      title="Lăn chuột lên/xuống để di chuyển khối React (nhấp đúp để đặt lại)"
    >
      <svg
        className="react-hero-svg"
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Purple aurora crystal texture for the Vite base 3D rim */}
          <linearGradient id="vite-rim-base" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6b11cb" />
            <stop offset="14%" stopColor="#a855f7" />
            <stop offset="28%" stopColor="#4c1d95" />
            <stop offset="46%" stopColor="#7c3aed" />
            <stop offset="56%" stopColor="#c084fc" />
            <stop offset="68%" stopColor="#581c87" />
            <stop offset="82%" stopColor="#d8b4fe" />
            <stop offset="93%" stopColor="#7e22ce" />
            <stop offset="100%" stopColor="#5b21b6" />
          </linearGradient>

          <linearGradient
            id="vite-rim-sheen"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#f5d0fe" stopOpacity="0.45" />
            <stop offset="35%" stopColor="#a855f7" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#2e1065" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient
            id="vite-top-stroke"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#9333ea" />
            <stop offset="50%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>

          <linearGradient id="vite-bolt-grad" x1="18%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="45%" stopColor="#8900ff" />
            <stop offset="100%" stopColor="#00c2ff" />
          </linearGradient>

          {/* userSpaceOnUse is required so vertical SVG lines render gradients */}
          <linearGradient
            ref={guideGradRef}
            id="guide-line-grad"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="120"
            x2="0"
            y2={VITE_SLAB_Y}
          >
            <stop offset="0%" stopColor="var(--hero-guide)" stopOpacity="0.78" />
            <stop offset="72%" stopColor="var(--hero-guide)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--hero-guide)" stopOpacity="0.06" />
          </linearGradient>

          <radialGradient id="vite-under-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9333ea" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#7c3aed" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="react-cyan-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00d8ff" stopOpacity="0.38" />
            <stop offset="60%" stopColor="#00d8ff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#00d8ff" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cast-shadow-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.68" />
            <stop offset="65%" stopColor="#000000" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Subtle crystalline shimmer texture on the purple rim */}
          <filter id="rim-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.88  0 0 0 0 0.72  0 0 0 0 1  0 0 0 0.18 0"
              in="noise"
              result="tintedNoise"
            />
            <feComposite in="tintedNoise" in2="SourceAlpha" operator="in" />
          </filter>

          <clipPath id="vite-rim-clip">
            <path d={VITE_SIDE_PATH} />
          </clipPath>

          <clipPath id="vite-top-clip">
            <path d={TOP_FACE_PATH} />
          </clipPath>

          <filter
            id="react-icon-glow"
            x="-35%"
            y="-35%"
            width="170%"
            height="170%"
          >
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="6"
              floodColor="#00d8ff"
              floodOpacity="0.55"
            />
          </filter>
        </defs>

        {/* Ambient violet shadow underneath the Vite base */}
        <ellipse
          cx="120"
          cy={VITE_SLAB_Y + 42}
          rx="86"
          ry="34"
          fill="url(#vite-under-glow)"
        />

        {/* ==================== BOTTOM SLAB (VITE BASE) ==================== */}
        <g transform={`translate(0 ${VITE_SLAB_Y})`}>
          {/* 3D extruded purple crystal side wall */}
          <path d={VITE_SIDE_PATH} fill="url(#vite-rim-base)" />

          {/* Diagonal aurora light streaks clipped to the purple rim */}
          <g clipPath="url(#vite-rim-clip)">
            <polygon
              points="52,-4 66,-4 54,84 40,84"
              fill="#f3e8ff"
              opacity="0.34"
            />
            <polygon
              points="96,-4 114,-4 96,86 78,86"
              fill="#e9d5ff"
              opacity="0.22"
            />
            <polygon
              points="154,-4 170,-4 156,84 140,84"
              fill="#f5d0fe"
              opacity="0.45"
            />
            <polygon
              points="178,-4 186,-4 176,84 168,84"
              fill="#ffffff"
              opacity="0.3"
            />
            <path d={VITE_SIDE_PATH} fill="url(#vite-rim-sheen)" />
            <path d={VITE_SIDE_PATH} fill="#ffffff" filter="url(#rim-grain)" />
          </g>

          {/* Top face of Vite base */}
          <path
            d={TOP_FACE_PATH}
            className="hero-slab-surface"
            stroke="url(#vite-top-stroke)"
            strokeWidth="1.5"
          />

          {/* Isometric Vite logo */}
          <g transform="translate(120 0) scale(1 0.57735) rotate(-45)">
            <g transform="translate(-26.18 -15.98) scale(0.68)">
              <path d={VITE_BOLT_PATH} fill="url(#vite-bolt-grad)" />
              <path d={VITE_PARENS_PATH} className="hero-vite-parens" />
            </g>
          </g>

          {/* Dynamic soft shadow cast by the React slab onto the Vite top face */}
          <g clipPath="url(#vite-top-clip)">
            <ellipse
              ref={castShadowRef}
              cx="120"
              cy="0"
              rx="66"
              ry="36"
              fill="url(#cast-shadow-grad)"
            />
          </g>
        </g>

        {/* ==================== DYNAMIC VERTICAL DASHED GUIDES ==================== */}
        <line
          ref={leftGuideRef}
          x1={LEFT_CORNER_X}
          y1={120}
          x2={LEFT_CORNER_X}
          y2={VITE_SLAB_Y}
          stroke="url(#guide-line-grad)"
          strokeWidth="1.35"
          strokeDasharray="3.2 4.2"
          strokeLinecap="round"
        />
        <line
          ref={rightGuideRef}
          x1={RIGHT_CORNER_X}
          y1={120}
          x2={RIGHT_CORNER_X}
          y2={VITE_SLAB_Y}
          stroke="url(#guide-line-grad)"
          strokeWidth="1.35"
          strokeDasharray="3.2 4.2"
          strokeLinecap="round"
        />

        {/* ==================== MOVABLE TOP SLAB (REACT BLOCK) ==================== */}
        <g
          ref={reactSlabRef}
          className="hero-react-slab"
          transform={`translate(0 ${(REACT_MAX_Y - INITIAL_LIFT * (REACT_MAX_Y - REACT_MIN_Y)).toFixed(2)})`}
        >
          {/* Subtle cyan aura around the floating React block */}
          <ellipse
            ref={reactGlowRef}
            cx="120"
            cy="4"
            rx="56"
            ry="29"
            fill="url(#react-cyan-glow)"
            opacity="0.38"
          />

          {/* 3D extruded side wall of the React block */}
          <path
            d={REACT_SIDE_PATH}
            className="hero-react-side"
            stroke="var(--hero-slab-border)"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />

          {/* Crisp lower rim highlight */}
          <path
            d={REACT_BOTTOM_EDGE_PATH}
            fill="none"
            stroke="var(--hero-slab-border-soft)"
            strokeWidth="1"
          />

          {/* Top face of the React block */}
          <path
            d={TOP_FACE_PATH}
            className="hero-slab-surface hero-react-top"
            stroke="var(--hero-slab-border)"
            strokeWidth="1.35"
          />

          {/* Isometric React logo */}
          <g transform="translate(120 -1) scale(1 0.57735) rotate(-45)">
            <g ref={reactIconSpinRef}>
              <g
                transform="translate(-30.72 -27.36) scale(0.24)"
                filter="url(#react-icon-glow)"
              >
                <path fill="#00D8FF" d={REACT_LOGO_PATH} />
              </g>
            </g>
          </g>
        </g>
      </svg>

      {/* Minimalist elevation indicator + scroll cue */}
      <div className="react-hero-controls" aria-hidden="true">
        <div className="react-hero-meter">
          <span ref={indicatorFillRef} className="react-hero-meter-thumb" />
        </div>
        <span className="react-hero-hint">Lăn chuột lên / xuống</span>
      </div>
    </div>
  )
}
