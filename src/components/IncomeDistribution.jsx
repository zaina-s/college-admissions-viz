import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { incomeDistributionData } from '../data/sampleData'
import './ChartSection.css'

function IncomeDistribution() {
  return (
    <div className="section-container">
      <h2 className="section-subtitle">The Influence of Income on Elite College Admissions</h2>
      
      <p className="section-text">
        We first examine the question: <strong>How does parental income influence access to elite colleges overall?</strong> 
        To address this, we analyze the distribution of students across parental income brackets and examine how attendance 
        rates vary by income level and school tier.
      </p>

      <div className="chart-container">
        <h3 className="chart-title">Number of Elite College Students by Parental Income Group</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={incomeDistributionData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="incomeGroup" 
              label={{ value: 'Parental Income Percentile Group', position: 'insideBottom', offset: -5 }}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis 
              label={{ value: 'Number of Students', angle: -90, position: 'insideLeft' }}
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
            <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <p className="chart-note">
          At first glance, this graph may seem misleading because it looks like the study selected the same number of 
          students from each income group up to the 90th percentile, then added a disproportionately large number from 
          the top 10%. However, the data is not a simple random sample. Each row represents a combination of income 
          percentile and college tier, and while most bins appear uniform because of this structure, the top 10% includes 
          more combinations to reflect how much more likely wealthy students are to attend elite colleges.
        </p>
        <p className="chart-note">
          What the graph truly shows is that students from the highest income percentiles are significantly overrepresented 
          in elite college populations. Even before adjusting for test scores or breaking things down by school type, we 
          can already see that wealth is strongly linked to access.
        </p>
      </div>
    </div>
  )
}

export default IncomeDistribution

