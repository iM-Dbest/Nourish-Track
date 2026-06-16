import { useEffect, useState } from 'react'
import { PHASES, getPhaseForDay, getFastingGoal } from '../data/phases.js'
import { VITAMINS } from '../data/vitamins.js'
import WaterTracker from '../components/WaterTracker.jsx'

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return ['Good morning', '☀️']
  if (h < 18) return ['Good afternoon', '🌤']
  return ['Good evening', '🌙']
}

function elapsed(startISO) {
  const secs = Math.floor((Date.now() - new Date(startISO)) / 1000)
  const h = Math.floor(secs / 3600)
  const m = Math.floor((secs % 3600) / 60)
  return { h, m, totalMins: Math.floor(secs / 60) }
}

export default function Home({ navigate, name, cycleDay, cycleLength, fastStart, isFasting, vitaminsTaken, activeVits, customVits, weight, waterCount, updWaterCount }) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  const phaseKey = getPhaseForDay(cycleDay)
  const phase    = PHASES[phaseKey]
  const goalH    = getFastingGoal(phaseKey)
  const { h, m, totalMins } = elapsed(fastStart)
  const pct = Math.min(100, Math.round((h + m / 60) / goalH * 100))

  const todayVits = [...VITAMINS, ...(customVits ?? [])].filter(v => activeVits.includes(v.id))
  const takenCount = todayVits.filter(v => vitaminsTaken.includes(v.id)).length
  const [greetWord, greetEmoji] = greeting()
  const displayName = name || 'there'

  return (
    <div>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div style={{ background: '#fff', padding: '16px 16px 12px', borderBottom: '0.5px solid #E8E6F4' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 12, color: '#9896B8' }}>
              {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1A1730', marginTop: 1 }}>
              {greetWord}, {displayName} {greetEmoji}
            </div>
          </div>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'linear-gradient(135deg,#7F77DD,#534AB7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 16, fontWeight: 600,
          }}>{displayName.charAt(0).toUpperCase()}</div>
        </div>

        {/* Phase badge */}
        <div style={{
          marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6,
          background: phase.color, padding: '5px 12px', borderRadius: 20,
        }}>
          <span style={{ fontSize: 12, color: phase.textColor, fontWeight: 600 }}>
            {phase.emoji} {phase.name} · Day {cycleDay}
          </span>
          <span style={{ fontSize: 11, color: phase.textColor, opacity: .8 }}>
            · {phase.fastingWindow} fast
          </span>
        </div>
      </div>

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* Fasting card */}
        <div
          onClick={() => navigate('fasting')}
          style={{
            background: 'linear-gradient(135deg,#7F77DD,#534AB7)',
            borderRadius: 16, padding: 16, cursor: 'pointer',
          }}
        >
          <div style={{ color: 'rgba(255,255,255,.75)', fontSize: 12, marginBottom: 2 }}>
            {isFasting ? 'Current fast' : 'Last fast'}
          </div>
          <div style={{ color: '#fff', fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>
            {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}
          </div>
          <div style={{ color: 'rgba(255,255,255,.75)', fontSize: 12, marginTop: 2 }}>
            Goal: {goalH}h · {Math.max(0, goalH * 60 - totalMins)}m remaining
          </div>
          {/* Progress bar */}
          <div style={{ marginTop: 12, background: 'rgba(255,255,255,.2)', borderRadius: 10, height: 6, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: '#fff', borderRadius: 10, transition: 'width .3s' }} />
          </div>
          <div style={{ color: 'rgba(255,255,255,.6)', fontSize: 11, marginTop: 6 }}>
            Tap to manage fast →
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 13, border: '0.5px solid #E8E6F4' }}>
            <div style={{ fontSize: 11, color: '#9896B8', marginBottom: 4 }}>⚖️ Weight</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: '#1A1730' }}>{weight} kg</div>
            <div style={{ fontSize: 11, color: '#9896B8', marginTop: 2 }}>Update in Me tab</div>
          </div>
          <div
            onClick={() => navigate('calendar')}
            style={{ background: '#fff', borderRadius: 12, padding: 13, border: '0.5px solid #E8E6F4', cursor: 'pointer' }}
          >
            <div style={{ fontSize: 11, color: '#9896B8', marginBottom: 4 }}>📅 My Calendar</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1A1730' }}>{phase.name}</div>
            <div style={{ fontSize: 11, color: '#9896B8', marginTop: 2 }}>
              Period in {Math.max(0, (cycleLength || 28) - cycleDay)} days
            </div>
          </div>
        </div>

        {/* Vitamins today */}
        <div
          onClick={() => navigate('food')}
          style={{ background: '#fff', borderRadius: 12, padding: 14, border: '0.5px solid #E8E6F4', cursor: 'pointer' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1730' }}>💊 Today's vitamins</div>
            <span style={{ fontSize: 11, color: '#7F77DD' }}>{takenCount}/{todayVits.length} done →</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {todayVits.slice(0, 3).map(v => {
              const taken = vitaminsTaken.includes(v.id)
              return (
                <div key={v.id} style={{
                  flex: 1, background: taken ? '#E1F5EE' : '#EEEDFE',
                  borderRadius: 8, padding: '8px 4px', textAlign: 'center',
                }}>
                  <div style={{ fontSize: 14 }}>{v.emoji}</div>
                  <div style={{ fontSize: 10, color: '#534AB7', fontWeight: 500, marginTop: 2 }}>{v.name.split(' ')[0]}</div>
                  <div style={{ fontSize: 10, color: taken ? '#1D9E75' : '#9896B8', marginTop: 2 }}>
                    {taken ? '✓' : '○'}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Water intake */}
        <WaterTracker waterCount={waterCount} updWaterCount={updWaterCount} />

        {/* Phase tip */}
        <div style={{ background: phase.bgLight, borderRadius: 12, padding: 14, border: `0.5px solid ${phase.color}` }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: phase.textColor, marginBottom: 5 }}>
            {phase.emoji} {phase.name} phase tip
          </div>
          <div style={{ fontSize: 12, color: phase.textColor, lineHeight: 1.55 }}>
            {phase.fastingTip}
          </div>
          <div style={{ fontSize: 10, color: phase.textColor, opacity: .7, marginTop: 6 }}>
            Dr. Mindy Pelz · Fast Like a Girl
          </div>
        </div>

      </div>
    </div>
  )
}
