import { useCallback, useEffect, useRef, useState } from 'react'
import { SparkleIcon, VolumeOffIcon, VolumeOnIcon } from './Icons'

const GAME_MS = 30000
const MAX_FOCUS = 3
const PULSE_FROM = 2.2
const PULSE_TO = 0.55
const TARGET_SCALE = 1
const BEST_KEY = 'saad_ember_sync_best'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0
  }
}

function pulseDuration(combo) {
  return Math.max(540, 1180 - Math.min(combo, 14) * 42)
}

export default function EmberGame() {
  const [status, setStatus] = useState('idle')
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [bestCombo, setBestCombo] = useState(0)
  const [focus, setFocus] = useState(MAX_FOCUS)
  const [timeLeft, setTimeLeft] = useState(GAME_MS)
  const [best, setBest] = useState(readBest)
  const [muted, setMuted] = useState(true)
  const [result, setResult] = useState(null)
  const [stats, setStats] = useState({ hits: 0, misses: 0 })
  const [fx, setFx] = useState(null)

  const gameRef = useRef(null)
  const pulseElRef = useRef(null)
  const audioRef = useRef(null)
  const fxIdRef = useRef(0)
  const statusRef = useRef(status)
  statusRef.current = status
  const mutedRef = useRef(muted)
  mutedRef.current = muted

  const live = useRef({
    running: false,
    endAt: 0,
    nextPulseAt: 0,
    lastUi: 0,
    lastInputAt: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    focus: MAX_FOCUS,
    hits: 0,
    misses: 0,
    pulse: null,
    animation: null
  })

  const ensureAudio = useCallback(() => {
    if (typeof window === 'undefined') return null
    const AudioCtor = window.AudioContext || window.webkitAudioContext
    if (!AudioCtor) return null

    if (!audioRef.current) {
      try {
        audioRef.current = new AudioCtor()
      } catch {
        return null
      }
    }

    const ctx = audioRef.current
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    return ctx
  }, [])

  const playBlip = useCallback(
    (kind) => {
      if (mutedRef.current) return
      const ctx = ensureAudio()
      if (!ctx) return

      const now = ctx.currentTime
      const tones = {
        perfect: [880, 1320, 0.055],
        good: [660, 990, 0.045],
        hit: [520, 780, 0.035],
        miss: [190, 90, 0.035],
        start: [440, 660, 0.035],
        over: [330, 220, 0.04]
      }
      const [base, peak, volume] = tones[kind] || tones.good
      const osc = ctx.createOscillator()
      const shimmer = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = kind === 'miss' ? 'sawtooth' : 'triangle'
      shimmer.type = 'sine'
      osc.frequency.setValueAtTime(base, now)
      osc.frequency.exponentialRampToValueAtTime(Math.max(60, peak), now + 0.14)
      shimmer.frequency.setValueAtTime(peak, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19)

      osc.connect(gain)
      shimmer.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      shimmer.start(now)
      osc.stop(now + 0.2)
      shimmer.stop(now + 0.2)
    },
    [ensureAudio]
  )

  const endGame = useCallback(
    (reason) => {
      const g = live.current
      if (!g.running) return
      g.running = false
      g.animation?.cancel()
      g.animation = null
      g.pulse = null
      if (pulseElRef.current) pulseElRef.current.style.opacity = '0'

      setResult(reason)
      setStatus('over')
      setStats({ hits: g.hits, misses: g.misses })
      setBest((previous) => {
        const next = Math.max(previous, g.score)
        if (next !== previous) {
          try {
            localStorage.setItem(BEST_KEY, String(next))
          } catch {
            // best score is optional
          }
        }
        return next
      })
      playBlip('over')
    },
    [playBlip]
  )

  const beginPulse = useCallback((now) => {
    const g = live.current
    if (!g.running) return

    const duration = pulseDuration(g.combo)
    g.pulse = { start: now, duration, consumed: false }
    const el = pulseElRef.current
    if (!el) return

    g.animation?.cancel()
    el.style.opacity = '1'
    g.animation = el.animate(
      [
        { transform: `scale(${PULSE_FROM})`, opacity: 0.95 },
        { transform: `scale(${PULSE_TO})`, opacity: 0.14 }
      ],
      { duration, easing: 'linear', fill: 'forwards' }
    )
  }, [])

  const registerHit = useCallback(
    (precision) => {
      const g = live.current
      if (!g.pulse || g.pulse.consumed) return

      g.pulse.consumed = true
      g.animation?.cancel()
      g.animation = null
      g.pulse = null
      if (pulseElRef.current) pulseElRef.current.style.opacity = '0'

      const nextCombo = g.combo + 1
      const multiplier = 1 + Math.min(nextCombo, 10) * 0.12
      let base = 40
      let label = 'HIT'
      let tone = 'hit'

      if (precision <= 0.1) {
        base = 120
        label = 'PERFECT'
        tone = 'perfect'
      } else if (precision <= 0.2) {
        base = 70
        label = 'GOOD'
        tone = 'good'
      }

      const gained = Math.round(base * multiplier)
      g.score += gained
      g.combo = nextCombo
      g.hits += 1
      g.bestCombo = Math.max(g.bestCombo, nextCombo)
      g.nextPulseAt = performance.now() + 170

      setScore(g.score)
      setCombo(g.combo)
      setBestCombo(g.bestCombo)
      setStats({ hits: g.hits, misses: g.misses })
      setFx({ id: (fxIdRef.current += 1), label, points: gained, tone })
      playBlip(tone)
    },
    [playBlip]
  )

  const registerMiss = useCallback(
    (reason) => {
      const g = live.current
      if (!g.running) return

      if (g.pulse) {
        g.pulse.consumed = true
        g.animation?.cancel()
        g.animation = null
        g.pulse = null
      }
      if (pulseElRef.current) pulseElRef.current.style.opacity = '0'

      g.combo = 0
      g.focus = Math.max(0, g.focus - 1)
      g.misses += 1

      setCombo(0)
      setFocus(g.focus)
      setStats({ hits: g.hits, misses: g.misses })
      setFx({
        id: (fxIdRef.current += 1),
        label: reason === 'early' ? 'TOO EARLY' : 'MISS',
        points: 0,
        tone: 'miss'
      })
      playBlip('miss')

      if (g.focus <= 0) {
        endGame('focus')
        return
      }

      g.nextPulseAt = performance.now() + 400
    },
    [endGame, playBlip]
  )

  const strike = useCallback(() => {
    const g = live.current
    if (statusRef.current !== 'playing' || !g.running) return

    const now = performance.now()
    if (now - g.lastInputAt < 110) return
    g.lastInputAt = now

    const pulse = g.pulse
    if (!pulse || pulse.consumed) return

    const progress = clamp((now - pulse.start) / pulse.duration, 0, 1)
    if (progress >= 1) {
      registerMiss('late')
      return
    }

    const scale = PULSE_FROM + (PULSE_TO - PULSE_FROM) * progress
    const precision = Math.abs(scale - TARGET_SCALE)

    if (precision <= 0.35) {
      registerHit(precision)
    } else {
      registerMiss(scale > TARGET_SCALE ? 'early' : 'late')
    }
  }, [registerHit, registerMiss])

  const startGame = useCallback(() => {
    const now = performance.now()
    const g = live.current

    g.running = true
    g.endAt = now + GAME_MS
    g.nextPulseAt = now + 340
    g.lastUi = 0
    g.lastInputAt = 0
    g.score = 0
    g.combo = 0
    g.bestCombo = 0
    g.focus = MAX_FOCUS
    g.hits = 0
    g.misses = 0
    g.pulse = null
    g.animation?.cancel()
    g.animation = null

    if (pulseElRef.current) pulseElRef.current.style.opacity = '0'

    setStatus('playing')
    setScore(0)
    setCombo(0)
    setBestCombo(0)
    setFocus(MAX_FOCUS)
    setTimeLeft(GAME_MS)
    setStats({ hits: 0, misses: 0 })
    setFx(null)
    setResult(null)

    ensureAudio()
    playBlip('start')
    requestAnimationFrame(() => gameRef.current?.focus({ preventScroll: true }))
  }, [ensureAudio, playBlip])

  useEffect(() => {
    if (status !== 'playing') return undefined

    const g = live.current
    g.endAt = performance.now() + GAME_MS
    g.nextPulseAt = performance.now() + 340
    g.lastUi = 0
    let raf = 0

    const tick = (now) => {
      const liveGame = live.current
      if (!liveGame.running) return

      if (now >= liveGame.endAt) {
        endGame('time')
        return
      }

      if (!liveGame.pulse && now >= liveGame.nextPulseAt) beginPulse(now)

      if (
        liveGame.pulse &&
        !liveGame.pulse.consumed &&
        now - liveGame.pulse.start >= liveGame.pulse.duration
      ) {
        registerMiss('expired')
      }

      if (now - liveGame.lastUi >= 95) {
        liveGame.lastUi = now
        setTimeLeft(Math.max(0, liveGame.endAt - now))
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [status, beginPulse, registerMiss, endGame])

  useEffect(
    () => () => {
      live.current.running = false
      live.current.animation?.cancel()
    },
    []
  )

  const toggleSound = () => {
    const next = !muted
    setMuted(next)
    mutedRef.current = next
    if (!next) {
      ensureAudio()
      playBlip('good')
    }
  }

  const accuracy =
    stats.hits + stats.misses > 0
      ? Math.round((stats.hits / (stats.hits + stats.misses)) * 100)
      : 0

  return (
    <section className="lab-game-card" aria-labelledby="ember-game-title">
      <div className="lab-game-head">
        <div>
          <p className="lab-card-subheading">Playable Mini-Game</p>
          <h3 id="ember-game-title" className="lab-game-title">
            Ember Sync <span>30s arcade</span>
          </h3>
        </div>
        <div className="lab-game-tools">
          <span className="lab-tag lab-tag--ember">
            <SparkleIcon />
            Precision loop
          </span>
          <button
            type="button"
            className="ember-sound-btn"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? 'Enable game sound' : 'Mute game sound'}
          >
            {muted ? <VolumeOffIcon /> : <VolumeOnIcon />}
            <span>{muted ? 'Sound off' : 'Sound on'}</span>
          </button>
        </div>
      </div>

      <div
        id="ember-game"
        ref={gameRef}
        className={`ember-game ember-game--${status}`}
        tabIndex={0}
        role="application"
        aria-label="Ember Sync timing game. Press Space or tap the arena when the shrinking ember ring crosses the target ring."
        onPointerDown={(event) => {
          if (statusRef.current !== 'playing') return
          event.preventDefault()
          strike()
        }}
        onKeyDown={(event) => {
          if (event.key !== ' ' && event.key !== 'Enter') return
          event.preventDefault()
          if (statusRef.current === 'playing') strike()
          else startGame()
        }}
      >
        <div className="ember-game-hud">
          <div className="ember-stat">
            <span>Score</span>
            <strong>{score}</strong>
          </div>
          <div className="ember-stat">
            <span>Combo</span>
            <strong>{combo > 0 ? `${combo}x` : '—'}</strong>
          </div>
          <div className="ember-stat ember-stat--focus">
            <span>Focus</span>
            <span className="ember-focus">
              {[0, 1, 2].map((index) => (
                <i key={index} className={index < focus ? 'is-on' : ''} />
              ))}
            </span>
          </div>
          <div className="ember-stat ember-stat--time">
            <span>Time</span>
            <strong>{(timeLeft / 1000).toFixed(1)}s</strong>
          </div>
        </div>

        <div className="ember-arena" aria-hidden="true">
          <span className="ember-target" />
          <span ref={pulseElRef} className="ember-pulse" />
          {fx && (
            <span key={`burst-${fx.id}`} className={`ember-burst is-${fx.tone}`} />
          )}
          {fx && (
            <span key={`float-${fx.id}`} className={`ember-float is-${fx.tone}`}>
              {fx.label}
              {fx.points > 0 ? ` +${fx.points}` : ''}
            </span>
          )}
        </div>

        {status === 'playing' && (
          <div className="ember-game-foot">
            <span>Hit when the ring crosses the target</span>
            <span className="ember-timebar">
              <span style={{ width: `${(timeLeft / GAME_MS) * 100}%` }} />
            </span>
          </div>
        )}

        {status !== 'playing' && (
          <div className="ember-game-overlay">
            {status === 'idle' ? (
              <>
                <p className="ember-overlay-kicker">Lab experiment 001</p>
                <h4>Sync your timing. Chase the heat.</h4>
                <p>
                  Tap the arena or press <kbd>Space</kbd> as the ember ring crosses the
                  target. Three misses and the run ends.
                </p>
              </>
            ) : (
              <>
                <p className="ember-overlay-kicker">
                  {result === 'focus' ? 'Focus broken' : 'Time reached'}
                </p>
                <h4>{score > 0 ? `${score} pts` : 'Cold start'}</h4>
                <div className="ember-result-grid">
                  <span>
                    <em>Best combo</em>
                    <strong>{bestCombo}x</strong>
                  </span>
                  <span>
                    <em>Accuracy</em>
                    <strong>{accuracy}%</strong>
                  </span>
                  <span>
                    <em>Personal best</em>
                    <strong>{best}</strong>
                  </span>
                </div>
              </>
            )}

            <div className="ember-overlay-actions">
              <button
                type="button"
                className="btn btn-primary btn-small"
                onClick={(event) => {
                  event.stopPropagation()
                  startGame()
                }}
              >
                {status === 'over' ? 'Run It Back' : 'Start Ember Sync'}
                <SparkleIcon />
              </button>
              <span className="ember-overlay-best">Best {best} pts</span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
