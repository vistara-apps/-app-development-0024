import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './components/Dashboard'
import { RobotAdvisor } from './components/RobotAdvisor'
import { WorkflowGuide } from './components/WorkflowGuide'
import { Analytics } from './components/Analytics'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/advisor" element={<RobotAdvisor />} />
        <Route path="/workflow" element={<WorkflowGuide />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<div className="text-center py-12"><h2 className="text-heading">Settings coming soon!</h2></div>} />
      </Routes>
    </Layout>
  )
}

export default App