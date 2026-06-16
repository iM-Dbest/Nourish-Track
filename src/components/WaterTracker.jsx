const WATER_SERVING_ML = 500
const WATER_GOAL_SERVINGS = 4 // 2L

export default function WaterTracker({ waterCount, updWaterCount }) {
  const totalMl = waterCount * WATER_SERVING_ML
  const slots = Math.max(WATER_GOAL_SERVINGS, waterCount)

  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: 14, border: '0.5px solid #E8E6F4' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1730' }}>💧 Water intake</div>
        <span style={{ fontSize: 11, color: '#7F77DD' }}>{(totalMl / 1000).toFixed(1)}L / {(WATER_GOAL_SERVINGS * WATER_SERVING_ML / 1000).toFixed(1)}L</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
        {Array.from({ length: slots }, (_, i) => {
          const filled = i < waterCount
          return (
            <button
              key={i}
              onClick={() => updWaterCount(filled && i + 1 === waterCount ? i : i + 1)}
              aria-label={`${i + 1} × ${WATER_SERVING_ML}ml`}
              style={{
                width: 40, height: 40, borderRadius: 10, border: 'none',
                background: filled ? '#DCEEFB' : '#F4F3FC',
                fontSize: 18, cursor: 'pointer',
              }}
            >💧</button>
          )
        })}
        <button
          onClick={() => updWaterCount(waterCount + 1)}
          aria-label="Add 500ml"
          style={{
            width: 40, height: 40, borderRadius: 10,
            border: '1.5px dashed #D0CEEA', background: 'transparent',
            color: '#7F77DD', fontSize: 18, cursor: 'pointer',
          }}
        >+</button>
      </div>
      <div style={{ fontSize: 12, color: '#9896B8' }}>
        {WATER_SERVING_ML}ml × {waterCount} = {totalMl}ml
      </div>
    </div>
  )
}
