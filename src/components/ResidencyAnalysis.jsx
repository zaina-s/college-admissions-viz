import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { residencyData } from '../data/sampleData'
import './ChartSection.css'

function ResidencyAnalysis() {
  // Transform data for grouped bar chart
  const chartData = {}
  residencyData.forEach(item => {
    if (!chartData[item.tier]) {
      chartData[item.tier] = {}
    }
    chartData[item.tier][item.status] = item.attendance
  })

  const barChartData = Object.keys(chartData).map(tier => ({
    tier,
    'In-State': chartData[tier]['In-State'],
    'Out-of-State': chartData[tier]['Out-of-State']
  }))

  return (
    <div className="section-container">
      <h2 className="section-subtitle">How Residency Status Shapes Attendance</h2>
      
      <p className="section-text">
        We also examine the question: <strong>How does residency status impact attendance rates across colleges that collect 
        residency status data?</strong> We analyze differences between in-state and out-of-state students across various college tiers.
      </p>

      <div className="chart-container">
        <h3 className="chart-title">Mean Attendance Rate of In vs Out of State by College Tier</h3>
        <ResponsiveContainer width="100%" height={500}>
          <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="tier" 
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fill: '#6b7280', fontSize: 11 }}
            />
            <YAxis 
              label={{ value: 'Mean Relative Attendance Rate', angle: -90, position: 'insideLeft' }}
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
            <Legend />
            <Bar dataKey="In-State" fill="#2563eb" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Out-of-State" fill="#00B200" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <p className="chart-note">
          This plot displays the mean relative attendance rates by residency status for each college tier. The x-axis distinguishes 
          between in-state and out-of-state students, while the y-axis shows the average attendance rate. Different college tiers are 
          represented using color.
        </p>
        <p className="chart-note">
          From the plot, we observe that among public colleges, selective public schools show the greatest variation in mean attendance 
          rates between in-state and out-of-state students. Highly selective public schools show a smaller but noticeable gap, while 
          other elite colleges (including private institutions) have relatively smaller differences.
        </p>
        <p className="chart-note">
          The plot suggests that residency status plays a stronger role in shaping attendance decisions for students at public institutions, 
          particularly selective public colleges. This is consistent with the real-world understanding that in-state tuition discounts and 
          admissions policies heavily influence public college attendance patterns.
        </p>
      </div>

      <div className="chart-container">
        <h3 className="chart-title">Attendance Rates by College Tier and Residency Status</h3>
        <p className="chart-subtitle">
          Boxplots displaying the distribution of relative attendance rates by college tier and residency status.
        </p>
        <ResponsiveContainer width="100%" height={500}>
          <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="tier" 
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fill: '#6b7280', fontSize: 11 }}
            />
            <YAxis 
              label={{ value: 'Relative Attendance Rate', angle: -90, position: 'insideLeft' }}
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
            <Legend />
            <Bar dataKey="In-State" fill="#2563eb" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Out-of-State" fill="#00B200" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <p className="chart-note">
          Out-of-state students generally have higher relative attendance rates compared to in-state students across all college tiers. 
          Selective public colleges again show the largest variation between residency statuses, while highly selective public colleges 
          show a smaller difference.
        </p>
        <p className="chart-note">
          This visualization reinforces the conclusion that residency status is a meaningful factor in shaping college attendance, 
          particularly for students attending public institutions. It highlights the financial and institutional factors that can influence 
          enrollment decisions beyond just academic performance.
        </p>
      </div>
    </div>
  )
}

export default ResidencyAnalysis

