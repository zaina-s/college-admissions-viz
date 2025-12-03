// Sample data structure based on the analysis
// In a real application, this would be loaded from the actual CSV file

export const incomeDistributionData = [
  { incomeGroup: '0–10', count: 100 },
  { incomeGroup: '10–20', count: 100 },
  { incomeGroup: '20–30', count: 100 },
  { incomeGroup: '30–40', count: 100 },
  { incomeGroup: '40–50', count: 100 },
  { incomeGroup: '50–60', count: 100 },
  { incomeGroup: '60–70', count: 100 },
  { incomeGroup: '70–80', count: 100 },
  { incomeGroup: '80–90', count: 100 },
  { incomeGroup: '90–100', count: 250 },
]

// Generate sample data for income vs attendance by tier
export const generateIncomeVsAttendanceData = () => {
  const tiers = [
    'Ivy Plus',
    'Other elite schools (public and private)',
    'Selective public',
    'Selective private',
    'Highly selective public',
    'Highly selective private'
  ]
  
  const data = []
  for (let income = 0; income <= 100; income += 5) {
    tiers.forEach(tier => {
      let attendance = 0
      if (tier === 'Ivy Plus') {
        attendance = income < 80 ? 0.002 + (income * 0.0001) : 0.01 + ((income - 80) * 0.0005)
      } else if (tier === 'Other elite schools (public and private)') {
        attendance = 0.003 + (income * 0.00015)
      } else if (tier === 'Selective public' || tier === 'Highly selective public') {
        attendance = 0.004 + (income * 0.00008)
      } else {
        attendance = 0.003 + (income * 0.00012)
      }
      data.push({ income, attendance, tier })
    })
  }
  return data
}

// Ivy Plus data
export const generateIvyPlusData = () => {
  const data = []
  for (let income = 0; income <= 100; income += 2) {
    const relAttend = income < 80 ? 0.5 + (income * 0.01) : 1.3 + ((income - 80) * 0.05)
    data.push({ 
      income, 
      relAttend: relAttend + (Math.random() - 0.5) * 0.3,
      density: income > 90 ? 0.8 : income > 80 ? 0.5 : 0.2,
      relAttCondApp: 1 + (income / 50) + (Math.random() - 0.5) * 0.5,
      attend: 0.01 + (income / 2000) + (Math.random() - 0.5) * 0.005
    })
  }
  return data
}

// Residency data
export const residencyData = [
  { tier: 'Ivy Plus', status: 'In-State', attendance: 1.2 },
  { tier: 'Ivy Plus', status: 'Out-of-State', attendance: 1.5 },
  { tier: 'Other elite schools', status: 'In-State', attendance: 1.1 },
  { tier: 'Other elite schools', status: 'Out-of-State', attendance: 1.3 },
  { tier: 'Selective public', status: 'In-State', attendance: 0.8 },
  { tier: 'Selective public', status: 'Out-of-State', attendance: 1.4 },
  { tier: 'Selective private', status: 'In-State', attendance: 1.0 },
  { tier: 'Selective private', status: 'Out-of-State', attendance: 1.2 },
  { tier: 'Highly selective public', status: 'In-State', attendance: 0.9 },
  { tier: 'Highly selective public', status: 'Out-of-State', attendance: 1.3 },
  { tier: 'Highly selective private', status: 'In-State', attendance: 1.1 },
  { tier: 'Highly selective private', status: 'Out-of-State', attendance: 1.3 },
]

// SAT analysis data
export const satAnalysisData = [
  { tier: 'Ivy Plus', relAttend: 2.5 },
  { tier: 'Ivy Plus', relAttend: 2.8 },
  { tier: 'Ivy Plus', relAttend: 3.0 },
  { tier: 'Ivy Plus', relAttend: 2.7 },
  { tier: 'Other elite schools', relAttend: 3.2 },
  { tier: 'Other elite schools', relAttend: 3.5 },
  { tier: 'Other elite schools', relAttend: 3.3 },
  { tier: 'Selective public', relAttend: 4.0 },
  { tier: 'Selective public', relAttend: 4.2 },
  { tier: 'Selective public', relAttend: 3.8 },
  { tier: 'Selective private', relAttend: 3.5 },
  { tier: 'Selective private', relAttend: 3.7 },
  { tier: 'Selective private', relAttend: 3.6 },
  { tier: 'Highly selective public', relAttend: 2.8 },
  { tier: 'Highly selective public', relAttend: 3.0 },
  { tier: 'Highly selective public', relAttend: 2.9 },
  { tier: 'Highly selective private', relAttend: 5.5 },
  { tier: 'Highly selective private', relAttend: 6.0 },
  { tier: 'Highly selective private', relAttend: 6.5 },
  { tier: 'Highly selective private', relAttend: 5.8 },
  { tier: 'Highly selective private', relAttend: 6.2 },
]

export const satMeanData = [
  { tier: 'Ivy Plus', mean: 2.75 },
  { tier: 'Other elite schools', mean: 3.33 },
  { tier: 'Selective public', mean: 4.0 },
  { tier: 'Selective private', mean: 3.6 },
  { tier: 'Highly selective public', mean: 2.9 },
  { tier: 'Highly selective private', mean: 6.0 },
]

