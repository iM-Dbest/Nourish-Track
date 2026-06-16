// Cycle phase data based on Dr. Mindy Pelz — Fast Like a Girl

export const PHASES = {
  menstruation: {
    name: 'Menstruation',
    days: '1–5',
    color: '#FFBDD1',
    textColor: '#A0163A',
    bgLight: '#FFF0F5',
    emoji: '🩸',
    fastingWindow: 'Max 13h',
    fastingTip:
      'Prioritise nourishment over fasting. Your body needs more energy and iron right now. Keep it gentle.',
    foods: 'Iron-rich foods (red meat, spinach, lentils), warm soups, dark chocolate',
    nutrientTip: {
      vitamins: ['iron', 'vitamin-c'],
      text: 'Your iron needs are highest now due to monthly blood loss. Pair iron-rich foods with Vitamin C to boost absorption — especially important if you use an IUD, which can increase blood loss by 30–50%.',
      citation: 'Greiner (2011), Nutrition Research and Practice',
    },
  },
  follicular: {
    name: 'Follicular',
    days: '6–13',
    color: '#DDD8FF',
    textColor: '#3C3489',
    bgLight: '#F0EEFF',
    emoji: '🌱',
    fastingWindow: '13–15h',
    fastingTip:
      'Estrogen rises — your body handles fasting well. Energy is building. A great time to extend gradually.',
    foods: 'Fermented foods, light proteins, leafy greens, eggs',
    nutrientTip: {
      vitamins: ['omega3'],
      text: 'Inflammation tends to run higher in this phase — omega-3s help counter it and support the muscle recovery your rising energy makes possible.',
      citation: 'Smith-Ryan et al. (2022), Sports Medicine',
    },
  },
  ovulation: {
    name: 'Ovulation',
    days: '14–15',
    color: '#A8E6CF',
    textColor: '#085041',
    bgLight: '#E8F9F2',
    emoji: '🌸',
    fastingWindow: 'Up to 17h+',
    fastingTip:
      'Peak energy. Your hormones support longer fasts. Push toward 17h+ if you feel good — your body is primed.',
    foods: 'Antioxidant-rich foods, berries, cruciferous vegetables, zinc-rich foods',
    nutrientTip: {
      vitamins: ['folate', 'b12'],
      text: "Peak energy — and your most fertile window. If you're trying to conceive, folate and B12 support healthy cell division from this point forward.",
      citation: 'Greiner (2011), Nutrition Research and Practice',
    },
  },
  luteal: {
    name: 'Luteal',
    days: '16–27',
    color: '#FFF3A0',
    textColor: '#7A5800',
    bgLight: '#FFFCE8',
    emoji: '🍂',
    fastingWindow: '12–14h',
    fastingTip:
      'Progesterone rises — focus on blood sugar stability. Avoid long fasts to prevent cravings and mood dips.',
    foods: 'Complex carbs, magnesium-rich foods, dark chocolate, turkey, pumpkin seeds',
    nutrientTip: {
      vitamins: ['calcium', 'magnesium'],
      text: 'Calcium and magnesium are the most evidence-backed nutrients for easing PMS — bloating, cramps, and mood swings. Protein needs also rise as your body burns more energy at rest.',
      citation: 'Greiner (2011) · Smith-Ryan et al. (2022)',
    },
  },
}

/** Returns the phase key for a given cycle day */
export function getPhaseForDay(cycleDay) {
  if (cycleDay >= 1 && cycleDay <= 5)   return 'menstruation'
  if (cycleDay >= 6 && cycleDay <= 13)  return 'follicular'
  if (cycleDay >= 14 && cycleDay <= 15) return 'ovulation'
  if (cycleDay >= 16)                   return 'luteal'
  return 'follicular'
}

/** Returns fasting goal in hours for a phase */
export function getFastingGoal(phaseKey) {
  const goals = { menstruation: 13, follicular: 15, ovulation: 17, luteal: 14 }
  return goals[phaseKey] ?? 14
}
