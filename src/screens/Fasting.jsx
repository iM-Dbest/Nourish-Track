import { useEffect, useState } from 'react'
import { PHASES, getPhaseForDay, getFastingGoal } from '../data/phases.js'

function elapsed(startISO) {
  const secs = Math.max(0, Math.floor((Date.now() - new Date(startISO)) / 1000))
  const h = Math.floor(secs / 3600)
  const m = Math.floor((secs % 3600) / 60)
  const s = secs % 60
  return { h, m, s, totalSecs: secs }
}

// SVG ring progress
function Ring({ pct, size = 200, stroke = 14, color = '#7F77DD' }) {
  const r   = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E8E6F4" strokeWidth={stroke} />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        style={{ transition: 'stroke-dasharray .5s' }}
      />
    </svg>
  )
}

export default function Fasting({
  cycleDay, fastStart, updFastStart, isFasting, updIsFasting,
}) {
  const [tick,      setTick]      = useState(0)
  const [tab,       setTab]       = useState('timer')
  const [editStart, setEditStart] = useState(false)
  const [editTime,  setEditTime]  = useState('')

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1000)
    return () => clearInterval(id)
  }, [])

  const phaseKey = getPhaseForDay(cycleDay)
  const phase    = PHASES[phaseKey]
  const goalH    = getFastingGoal(phaseKey)
  const { h, m, s, totalSecs } = elapsed(fastStart)
  const goalSecs = goalH * 3600
  const pct      = Math.min(100, Math.round((totalSecs / goalSecs) * 100))
  const done     = totalSecs >= goalSecs

  function handleToggle() {
    if (isFasting) {
      updIsFasting(false)
    } else {
      updFastStart(new Date().toISOString())
      updIsFasting(true)
    }
  }

  function openEditStart() {
    const d = new Date(fastStart)
    setEditTime(`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`)
    setEditStart(true)
  }

  function saveEditStart() {
    const [hh, mm] = editTime.split(':').map(Number)
    if (isNaN(hh) || isNaN(mm)) { setEditStart(false); return }
    const d = new Date(fastStart)
    d.setHours(hh, mm, 0, 0)
    // if the result is in the future, assume it was yesterday
    if (d > new Date()) d.setDate(d.getDate() - 1)
    updFastStart(d.toISOString())
    setEditStart(false)
  }

  const PHASE_GUIDE = Object.entries(PHASES).map(([key, p]) => ({ key, ...p }))

  return (
    <div>
      {/* Header */}
      <div style={{ background: '#fff', padding: '16px 16px 0', borderBottom: '0.5px solid #E8E6F4' }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1A1730', marginBottom: 12 }}>Fasting</h1>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0 }}>
          {[['timer','Timer'],['guide','Phase guide']].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                flex: 1, border: 'none', background: 'none', padding: '10px 0',
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                color: tab === id ? '#534AB7' : '#9896B8',
                borderBottom: `2px solid ${tab === id ? '#534AB7' : 'transparent'}`,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'timer' ? (
        <div style={{ padding: '24px 14px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>

          {/* Phase badge */}
          <div style={{ background: phase.color, padding: '5px 16px', borderRadius: 20 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: phase.textColor }}>
              {phase.emoji} {phase.name} · Goal: {goalH}h
            </span>
          </div>

          {/* Ring timer */}
          <div style={{ position: 'relative', width: 200, height: 200 }}>
            <Ring pct={pct} color={done ? '#1D9E75' : '#7F77DD'} />
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ fontSize: 36, fontWeight: 700, color: '#1A1730', letterSpacing: -1 }}>
                {String(h).padStart(2,'0')}:{String(m).padStart(2,'0')}
              </div>
              <div style={{ fontSize: 12, color: '#9896B8', marginTop: 2 }}>
                {String(s).padStart(2,'0')}s
              </div>
              <div style={{ fontSize: 11, color: done ? '#1D9E75' : '#9896B8', marginTop: 4, fontWeight: 600 }}>
                {done ? '✓ Goal reached!' : `${pct}% of ${goalH}h`}
              </div>
            </div>
          </div>

          {/* Times row */}
          <div style={{ display: 'flex', gap: 12, width: '100%' }}>
            {/* Started — tappable to edit */}
            <div
              onClick={openEditStart}
              style={{ flex: 1, background: '#fff', borderRadius: 12, padding: 12, border: '1px solid #E8E6F4', textAlign: 'center', cursor: 'pointer', position: 'relative' }}
            >
              <div style={{ fontSize: 10, color: '#9896B8', marginBottom: 3 }}>Started <span style={{ color: '#7F77DD' }}>✎</span></div>
              {editStart ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  <input
                    type="time"
                    value={editTime}
                    onChange={e => setEditTime(e.target.value)}
                    onClick={e => e.stopPropagation()}
                    style={{ fontSize: 14, fontWeight: 600, color: '#1A1730', border: '1px solid #7F77DD', borderRadius: 6, padding: '2px 4px', width: 76 }}
                    autoFocus
                  />
                  <button
                    onClick={e => { e.stopPropagation(); saveEditStart() }}
                    style={{ border: 'none', background: '#534AB7', color: '#fff', borderRadius: 6, padding: '3px 8px', fontSize: 11, cursor: 'pointer' }}
                  >✓</button>
                </div>
              ) : (
                <div style={{ fontSize: 16, fontWeight: 600, color: '#1A1730' }}>
                  {new Date(fastStart).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                </div>
              )}
            </div>
            {/* Goal end — display only */}
            <div style={{ flex: 1, background: '#fff', borderRadius: 12, padding: 12, border: '0.5px solid #E8E6F4', textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: '#9896B8', marginBottom: 3 }}>Goal end</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#1A1730' }}>
                {new Date(new Date(fastStart).getTime() + goalH * 3600000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>

          {/* Start / End button */}
          <button
            onClick={handleToggle}
            style={{
              width: '100%', padding: 14, borderRadius: 14, border: 'none',
              background: isFasting
                ? 'linear-gradient(135deg,#FF6B9D,#FF3E8A)'
                : 'linear-gradient(135deg,#7F77DD,#534AB7)',
              color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer',
            }}
          >
            {isFasting ? '⏹ End fast' : '▶ Start fast'}
          </button>

          {/* Phase tip */}
          <div style={{ width: '100%', background: phase.bgLight, borderRadius: 12, padding: 14, border: `0.5px solid ${phase.color}` }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: phase.textColor, marginBottom: 4 }}>
              Why {goalH}h this phase?
            </div>
            <div style={{ fontSize: 12, color: phase.textColor, lineHeight: 1.55 }}>{phase.fastingTip}</div>
            <div style={{ fontSize: 10, color: phase.textColor, opacity: .7, marginTop: 6 }}>
              Dr. Mindy Pelz · Fast Like a Girl
            </div>
          </div>

        </div>
      ) : (
        /* Phase guide tab */
        <div style={{ padding: '14px' }}>
          <p style={{ fontSize: 12, color: '#9896B8', marginBottom: 14, lineHeight: 1.5 }}>
            Based on Dr. Mindy Pelz's <em>Fast Like a Girl</em> — fasting windows change with your cycle phase.
          </p>
          {PHASE_GUIDE.map(p => (
            <div key={p.key} style={{
              background: '#fff', borderRadius: 12, padding: 14,
              border: '0.5px solid #E8E6F4', marginBottom: 10,
              borderLeft: `4px solid ${p.color}`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1730' }}>
                  {p.emoji} {p.name}
                </span>
                <span style={{ fontSize: 11, background: p.color, color: p.textColor, padding: '2px 10px', borderRadius: 10, fontWeight: 600 }}>
                  {p.fastingWindow}
                </span>
              </div>
              <div style={{ fontSize: 11, color: '#9896B8', marginBottom: 4 }}>Days {p.days}</div>
              <div style={{ fontSize: 12, color: '#4A4870', lineHeight: 1.5 }}>{p.fastingTip}</div>
              <div style={{ fontSize: 11, color: '#9896B8', marginTop: 8 }}>
                <span style={{ fontWeight: 600 }}>Eat: </span>{p.foods}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
