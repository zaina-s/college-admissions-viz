import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { generateIncomeVsAttendanceData } from '../data/sampleData'
import './ChartSection.css'

function IncomeVsAttendance() {
  const data = generateIncomeVsAttendanceData()
  
  const tierColors = {
    'Ivy Plus': '#00B200',
    'Other elite schools (public and private)': '#2563eb',
    'Selective public': '#f59e0b',
    'Selective private': '#8b5cf6',
    'Highly selective public': '#ef4444',
    'Highly selective private': '#ec4899',
  }

  const tiers = [...new Set(data.map(d => d.tier))]

  // Group data by tier for line chart
  const chartData = {}
  data.forEach(item => {
    if (!chartData[item.income]) {
      chartData[item.income] = { income: item.income }
    }
    chartData[item.income][item.tier] = item.attendance
  })

  const lineChartData = Object.values(chartData)

  return (
    <div className="section-container">
      <div className="chart-container">
        <h3 className="chart-title">Parental Income vs. College Attendance Rate by School Tier</h3>
        <ResponsiveContainer width="100%" height={500}>
          <LineChart data={lineChartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="income" 
              label={{ value: 'Parental Income Percentile', position: 'insideBottom', offset: -5 }}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis 
              label={{ value: 'College Attendance Rate', angle: -90, position: 'insideLeft' }}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb', 
                borderRadius: '6px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
            />
            {tiers.map(tier => (
              <Line
                key={tier}
                type="monotone"
                dataKey={tier}
                stroke={tierColors[tier]}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        <div className="chart-annotation">
          <p className="annotation-text">
            <strong>Ivy Plus schools show the steepest rise in attendance at high income levels.</strong>
          </p>
        </div>
        <p className="chart-note">
          The most notable pattern in the plot is the sharp upward curve for the Ivy Plus school tier, especially among 
          the wealthiest families. This shows that access to Ivy Plus schools is overwhelmingly concentrated among 
          top-income students. Interestingly, the Ivy Plus line remains very low and mostly flat—even slightly decreasing—for 
          the bottom 80–90% of income percentiles. This suggests that students from lower- and middle-income families have 
          similarly limited access; whether you are middle class or lower class does not have a huge effect on your attendance rate.
        </p>
        <p className="chart-note">
          It is only at the very top (around the 90th percentile and above) where the line shoots up dramatically, highlighting 
          how elite college access becomes almost exclusive to the wealthiest students. Other tiers also show increasing attendance 
          rates for higher parental income percentiles, but the trend is less dramatic. The two tiers that do not show a significant 
          rise are Highly Selective Public and Selective Public, suggesting that income matters less at public institutions.
        </p>
      </div>
    </div>
  )
}

export default IncomeVsAttendance

