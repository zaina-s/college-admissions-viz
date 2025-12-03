import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { satAnalysisData, satMeanData } from '../data/sampleData'
import './ChartSection.css'

function SATAnalysis() {
  // Group data by tier for boxplot
  const tierGroups = {}
  satAnalysisData.forEach(item => {
    if (!tierGroups[item.tier]) {
      tierGroups[item.tier] = []
    }
    tierGroups[item.tier].push(item.relAttend)
  })

  const tierOrder = [
    'Ivy Plus',
    'Other elite schools',
    'Selective public',
    'Selective private',
    'Highly selective public',
    'Highly selective private'
  ]

  // Create boxplot data
  const boxplotData = tierOrder.map(tier => {
    const values = (tierGroups[tier] || []).sort((a, b) => a - b)
    if (values.length === 0) return null
    
    const q1 = values[Math.floor(values.length * 0.25)]
    const median = values[Math.floor(values.length * 0.5)]
    const q3 = values[Math.floor(values.length * 0.75)]
    const min = values[0]
    const max = values[values.length - 1]
    
    return {
      tier,
      min,
      q1,
      median,
      q3,
      max,
      mean: values.reduce((a, b) => a + b, 0) / values.length
    }
  }).filter(Boolean)

  satMeanData.sort((a, b) => tierOrder.indexOf(a.tier) - tierOrder.indexOf(b.tier))

  return (
    <div className="section-container">
      <h2 className="section-subtitle">Examining SAT-Based Attendance Patterns Across College Tiers</h2>
      
      <p className="section-text">
        We also wanted to explore: <strong>How does college tier affect the relative attendance rates of students from different 
        SAT score bands?</strong> Specifically, we examine whether certain tiers show more consistency or variation across SAT bands 
        in student attendance.
      </p>

      <div className="chart-container">
        <h3 className="chart-title">Relative SAT-Based Attendance by College Tier</h3>
        <p className="chart-subtitle">
          Higher values = disproportionately high attendance for this SAT band
        </p>
        <ResponsiveContainer width="100%" height={500}>
          <BarChart data={boxplotData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="tier" 
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fill: '#6b7280', fontSize: 11 }}
            />
            <YAxis 
              label={{ value: 'Relative Attendance Rate (SAT Band)', angle: -90, position: 'insideLeft' }}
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
            <Bar dataKey="min" stackId="a" fill="transparent" />
            <Bar dataKey="q1" stackId="a" fill="#cbd5e1" />
            <Bar dataKey="median" stackId="a" fill="#2563eb" />
            <Bar dataKey="q3" stackId="a" fill="#cbd5e1" />
            <Bar dataKey="max" stackId="a" fill="transparent" />
          </BarChart>
        </ResponsiveContainer>
        <div className="chart-annotation">
          <p className="annotation-text">
            <strong>Greater inconsistency in attendance by SAT band</strong>
          </p>
        </div>
        <p className="chart-note">
          This boxplot shows the distribution of relative SAT-based attendance rates for each college tier. Each box represents 
          how SAT bands are represented within that tier, with wider spreads and more outliers suggesting greater inconsistency in 
          who attends based on SAT scores. The main takeaway is that Highly Selective Private colleges show the greatest variation 
          in relative attendance across SAT bands. This suggests that students at these schools are drawn unevenly from different 
          score ranges, with some bands being much more heavily represented than others. In contrast, Ivy Plus and Other Elite Schools 
          have tighter distributions, indicating a more consistent representation across SAT score bands.
        </p>
      </div>

      <div className="chart-container">
        <h3 className="chart-title">Elbow Plot of Mean Relative Attendance by College Tier</h3>
        <ResponsiveContainer width="100%" height={500}>
          <LineChart data={satMeanData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="tier" 
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fill: '#6b7280', fontSize: 11 }}
            />
            <YAxis 
              label={{ value: 'Mean Relative Attendance Rate (SAT Band)', angle: -90, position: 'insideLeft' }}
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
            <Line 
              type="monotone" 
              dataKey="mean" 
              stroke="#2563eb" 
              strokeWidth={3}
              dot={{ fill: '#2563eb', r: 6 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="chart-note">
          The elbow plot shows that mean relative SAT-based attendance rates vary noticeably across college tiers. Highly Selective 
          Private colleges have the highest average relative attendance across SAT bands, suggesting that these schools disproportionately 
          attract students from certain SAT ranges. As we move toward Highly Selective Public and Ivy Plus colleges, there is a sharp 
          decline in mean attendance rates, creating a clear "elbow" in the trend. This indicates that the relationship between SAT band 
          and attendance becomes weaker at these more elite tiers. After this initial drop, the trend levels off, with smaller differences 
          among Selective Private and Selective Public colleges.
        </p>
        <p className="chart-note">
          Overall, the elbow plot highlights that college tier significantly influences how strongly SAT scores shape student attendance, 
          with Highly Selective Private schools standing out as the most differentiated by SAT band.
        </p>
      </div>
    </div>
  )
}

export default SATAnalysis

