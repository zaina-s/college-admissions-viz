import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts'
import { generateIvyPlusData } from '../data/sampleData'
import './ChartSection.css'

function IvyPlusAnalysis() {
  const data = generateIvyPlusData()
  
  // Color based on density/income
  const getColor = (income) => {
    if (income >= 99) return '#00B200'
    if (income >= 90) return '#60a5fa'
    return '#cbd5e1'
  }

  const scatterData = data.map(d => ({
    ...d,
    color: getColor(d.income)
  }))

  // Prepare data for second scatter plot
  const top1Percent = data.filter(d => d.income >= 99)
  const highIncome = data.filter(d => d.income >= 90 && d.income < 99)
  const lowerIncome = data.filter(d => d.income < 90)

  return (
    <div className="section-container">
      <h2 className="section-subtitle">Analyzing Who Attends Ivies</h2>
      
      <p className="section-text">
        Diving deeper into Ivy League admissions, we next explore the question: <strong>To what extent does parental income 
        influence attendance given admission to Ivy Plus colleges, even when academic qualifications are similar?</strong> To 
        address this, we focus only on students attending Ivy Plus institutions and analyze their parental income percentile, 
        relative admission rates, and attendance rates.
      </p>

      <div className="chart-container">
        <h3 className="chart-title">Parental Income vs. Attendance (Ivy Plus Colleges)</h3>
        <ResponsiveContainer width="100%" height={500}>
          <ScatterChart data={scatterData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="income" 
              name="Parental Income Percentile"
              label={{ value: 'Parental Income Percentile Bracket', position: 'insideBottom', offset: -5 }}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis 
              dataKey="relAttend" 
              name="Relative Attendance Rate"
              label={{ value: 'Relative Attendance Rate', angle: -90, position: 'insideLeft' }}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb', 
                borderRadius: '6px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Scatter dataKey="relAttend" data={scatterData} fill="#2563eb">
              {scatterData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <p className="chart-note">
          This plot shows the distribution of attendance rates across different parental income percentiles for Ivy Plus colleges. 
          Density shading highlights where students are concentrated, while scatter points reveal variation. Most attendance is 
          concentrated among students from the 90th percentile and above, with a sharp rise starting around the 80th percentile. 
          Lower-income students show both lower attendance and less density, suggesting barriers beyond academic achievement.
        </p>
        <p className="chart-note">
          The correlation coefficient between parental income percentile and relative attendance rate is <strong>0.353</strong>, 
          with a p-value of 2.7e-06. This statistically significant positive correlation confirms that higher parental income is 
          associated with higher attendance rates among admitted students.
        </p>
      </div>

      <div className="chart-container">
        <h3 className="chart-title">Admission vs Attendance at Ivy Plus Colleges by Parental Income</h3>
        <p className="chart-subtitle">
          This scatterplot provides a deeper view of how admission likelihood translates into attendance, segmented by parental income bracket.
        </p>
        <ResponsiveContainer width="100%" height={500}>
          <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              type="number"
              dataKey="relAttCondApp"
              name="Relative Admission Rate"
              label={{ value: 'Relative Admission Rate (Conditional on Application)', position: 'insideBottom', offset: -5 }}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis 
              type="number"
              dataKey="attend"
              name="Attendance Rate"
              label={{ value: 'Attendance Rate', angle: -90, position: 'insideLeft' }}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb', 
                borderRadius: '6px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Legend />
            <Scatter name="Top 1% Income" data={top1Percent} fill="#00B200" />
            <Scatter name="90-99% Income" data={highIncome} fill="#60a5fa" />
            <Scatter name="Below 90% Income" data={lowerIncome} fill="#cbd5e1" />
          </ScatterChart>
        </ResponsiveContainer>
        <p className="chart-note">
          Students from the highest income brackets tend to maintain higher attendance rates across a range of relative admission 
          rates. In contrast, students from lower income brackets are less likely to enroll even when admitted, showing that income 
          influences final college attendance decisions beyond academic achievement alone.
        </p>
        <p className="chart-note">
          Overall, both graphs highlight a clear socioeconomic divide: even among academically qualified students admitted to Ivy 
          Plus colleges, those from wealthier backgrounds are more likely to ultimately attend.
        </p>
      </div>
    </div>
  )
}

export default IvyPlusAnalysis

