import { useState } from 'react'
import { PHASES, getPhaseForDay } from '../data/phases.js'
import { VITAMINS } from '../data/vitamins.js'

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getCycleDayForDate(date, lastPeriodStart, cycleLength) {
  if (!lastPeriodStart) return null
  const start = new Date(lastPeriodStart)
  start.setHours(0, 0, 0, 0)
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((d - start) / 86400000)
  if (diffDays < 0) return null
  return (diffDays % (cycleLength || 28)) + 1
}

function DayCell({ day, isToday, isSelected, phaseKey, onClick }) {
  if (!day) return <div />
  const phase = phaseKey ? PHASES[phaseKey] : null
  return (
    <button
      onClick={() => onClick(day)}
      aria-label={`Day ${day}${isToday ? ', today' : ''}`}
      aria-pressed={isSelected}
      style={{
        aspectRatio: '1', borderRadius: '50%', border: 'none',
        background: isToday
          ? '#534AB7'
          : isSelected
            ? '#EEEDFE'
            : phase?.color ?? 'transparent',
        color: isToday ? '#fff' : phase?.textColor ?? '#1A1730',
        fontWeight: isToday ? 700 : isSelected ? 600 : 400,
        fontSize: 13, cursor: 'pointer',
        outline: isSelected && !isToday ? '2px solid #7F77DD' : 'none',
        outlineOffset: 1,
      }}
    >
      {day}
    </button>
  )
}

export default function MyCalendar({ cycleDay, lastPeriodStart, cycleLength }) {
  const now = new Date()
  const todayYear  = now.getFullYear()
  const todayMonth = now.getMonth()
  const todayDate  = now.getDate()

  const [viewYear,  setViewYear]  = useState(todayYear)
  const [viewMonth, setViewMonth] = useState(todayMonth)
  const [selected,  setSelected]  = useState(todayDate)

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const firstDow    = new Date(viewYear, viewMonth, 1).getDay() // 0=Sun
  const monthLabel  = new Date(viewYear, viewMonth, 1)
    .toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  const isCurrentMonth = viewYear === todayYear && viewMonth === todayMonth

  const cells = [
    ...Array.from({ length: firstDow }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  function getPhaseKeyForDay(dayNum) {
    const date = new Date(viewYear, viewMonth, dayNum)
    const cd = getCycleDayForDate(date, lastPeriodStart, cycleLength)
    return cd !== null ? getPhaseForDay(cd) : null
  }

  const selectedDate     = new Date(viewYear, viewMonth, selected)
  const selectedCycleDay = getCycleDayForDate(selectedDate, lastPeriodStart, cycleLength)
  const selectedPhaseKey = selectedCycleDay !== null ? getPhaseForDay(selectedCycleDay) : null
  const selectedPhase    = selectedPhaseKey ? PHASES[selectedPhaseKey] : null

  const currentPhaseKey = getPhaseForDay(cycleDay)
  const currentPhase    = PHASES[currentPhaseKey]

  // Next period prediction
  let nextPeriodText = null
  if (lastPeriodStart) {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    const cd    = getCycleDayForDate(today, lastPeriodStart, cycleLength)
    if (cd !== null) {
      const len          = cycleLength || 28
      const daysLeft     = len - cd
      const nextPeriod   = new Date(today); nextPeriod.setDate(today.getDate() + daysLeft + 1)
      const prepDate     = new Date(nextPeriod); prepDate.setDate(nextPeriod.getDate() - 4)
      const fmt = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
      nextPeriodText = { period: fmt(nextPeriod), prep: fmt(prepDate) }
    }
  }

  function prevMonth() {
    const d = new Date(viewYear, viewMonth - 1, 1)
    setViewYear(d.getFullYear())
    setViewMonth(d.getMonth())
    setSelected(1)
  }

  function nextMonth() {
    const d = new Date(viewYear, viewMonth + 1, 1)
    setViewYear(d.getFullYear())
    setViewMonth(d.getMonth())
    setSelected(1)
  }

  return (
    <div>
      {/* Header */}
      <div style={{ background: '#fff', padding: '16px 16px 12px', borderBottom: '0.5px solid #E8E6F4' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1A1730' }}>My Calendar</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button onClick={prevMonth} style={{ border: 'none', background: 'none', color: '#7F77DD', fontSize: 20, cursor: 'pointer', padding: '0 6px', lineHeight: 1 }}>‹</button>
            <span style={{ fontSize: 13, color: '#9896B8', minWidth: 96, textAlign: 'center' }}>{monthLabel}</span>
            <button onClick={nextMonth} style={{ border: 'none', background: 'none', color: '#7F77DD', fontSize: 20, cursor: 'pointer', padding: '0 6px', lineHeight: 1 }}>›</button>
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: currentPhase.color, padding: '4px 12px', borderRadius: 20 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: currentPhase.textColor }}>
            {currentPhase.emoji} Day {cycleDay} · {currentPhase.name}
          </span>
        </div>
      </div>

      <div style={{ padding: '14px 14px 0' }}>
        {/* Phase legend */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
          {Object.entries(PHASES).map(([key, p]) => (
            <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: '#6B6899' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: p.color }} />
              {p.name}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div style={{ background: '#fff', borderRadius: 16, border: '0.5px solid #E8E6F4', padding: '12px 8px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', marginBottom: 6 }}>
            {['S','M','T','W','T','F','S'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: '#9896B8', padding: '4px 0' }}>{d}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2 }}>
            {cells.map((day, i) => (
              <DayCell
                key={i}
                day={day}
                isToday={isCurrentMonth && day === todayDate}
                isSelected={day === selected}
                phaseKey={day ? getPhaseKeyForDay(day) : null}
                onClick={d => setSelected(d)}
              />
            ))}
          </div>
        </div>

        {/* Selected day detail */}
        {selectedPhase && (
          <div style={{ marginTop: 14, background: selectedPhase.bgLight, borderRadius: 14, padding: 16, border: `0.5px solid ${selectedPhase.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: selectedPhase.textColor }}>
                  {selectedPhase.emoji} {new Date(viewYear, viewMonth, selected).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}
                </div>
                <div style={{ fontSize: 12, color: selectedPhase.textColor, opacity: .75, marginTop: 2 }}>
                  Cycle day {selectedCycleDay} · {selectedPhase.name}
                </div>
              </div>
              <span style={{ background: selectedPhase.color, color: selectedPhase.textColor, fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 20 }}>
                {selectedPhase.fastingWindow}
              </span>
            </div>
            <div style={{ fontSize: 12, color: selectedPhase.textColor, lineHeight: 1.55, marginBottom: 10 }}>
              {selectedPhase.fastingTip}
            </div>
            <div style={{ fontSize: 11, color: selectedPhase.textColor, opacity: .8 }}>
              <span style={{ fontWeight: 600 }}>Eat: </span>{selectedPhase.foods}
            </div>
          </div>
        )}

        {/* Nutrient focus for selected phase */}
        {selectedPhase?.nutrientTip && (
          <div style={{ marginTop: 10, background: '#fff', borderRadius: 14, padding: 16, border: '0.5px solid #E8E6F4' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1730', marginBottom: 8 }}>
              💊 Nutrient focus
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
              {selectedPhase.nutrientTip.vitamins.map(id => {
                const v = VITAMINS.find(v => v.id === id)
                if (!v) return null
                return (
                  <span key={id} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    background: '#EEEDFE', color: '#534AB7', fontSize: 12, fontWeight: 600,
                    borderRadius: 20, padding: '4px 10px',
                  }}>
                    {v.emoji} {v.name}
                  </span>
                )
              })}
            </div>
            <div style={{ fontSize: 12, color: '#1A1730', lineHeight: 1.55 }}>
              {selectedPhase.nutrientTip.text}
            </div>
            <div style={{ fontSize: 10, color: '#9896B8', marginTop: 6 }}>
              Source: {selectedPhase.nutrientTip.citation}
            </div>
          </div>
        )}

        {/* Next period prediction */}
        {nextPeriodText && (
          <div style={{ marginTop: 10, background: '#FFF0F5', borderRadius: 12, padding: 12, border: '0.5px solid #FFBDD1', marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: '#A0163A' }}>
              🩸 <strong>Next period predicted:</strong> {nextPeriodText.period} · Start Iron + Magnesium on {nextPeriodText.prep} to support your body.
            </div>
          </div>
        )}

        {!lastPeriodStart && (
          <div style={{ marginTop: 10, background: '#EEEDFE', borderRadius: 12, padding: 12, border: '0.5px solid #D0CEEA', marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: '#534AB7' }}>
              Set your last period start in the Me tab to see cycle phases on the calendar.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
