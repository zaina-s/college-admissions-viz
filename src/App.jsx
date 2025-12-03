import { useState } from 'react'
import { motion } from 'framer-motion'
import Introduction from './components/Introduction'
import IncomeDistribution from './components/IncomeDistribution'
import IncomeVsAttendance from './components/IncomeVsAttendance'
import IvyPlusAnalysis from './components/IvyPlusAnalysis'
import ResidencyAnalysis from './components/ResidencyAnalysis'
import SATAnalysis from './components/SATAnalysis'
import Conclusion from './components/Conclusion'
import Navigation from './components/Navigation'
import './App.css'

function App() {
  const [currentSection, setCurrentSection] = useState('intro')

  const sections = [
    { id: 'intro', title: 'Introduction', component: Introduction },
    { id: 'income-dist', title: 'Income Distribution', component: IncomeDistribution },
    { id: 'income-attendance', title: 'Income vs Attendance', component: IncomeVsAttendance },
    { id: 'ivy-plus', title: 'Ivy Plus Analysis', component: IvyPlusAnalysis },
    { id: 'residency', title: 'Residency Status', component: ResidencyAnalysis },
    { id: 'sat', title: 'SAT Analysis', component: SATAnalysis },
    { id: 'conclusion', title: 'Conclusion', component: Conclusion },
  ]

  const CurrentComponent = sections.find(s => s.id === currentSection)?.component || Introduction

  return (
    <div className="app">
      <Navigation 
        sections={sections} 
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
      />
      <main className="main-content">
        <motion.div
          key={currentSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <CurrentComponent />
        </motion.div>
      </main>
    </div>
  )
}

export default App

