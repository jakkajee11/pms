import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PlanningPage } from './pages/PlanningPage'
import { Layout } from './components/Layout'

const Placeholder = ({ title }: { title: string }) => (
  <div className="p-10 flex h-full items-center justify-center">
    <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-300 mb-2">{title} Page</h1>
        <p className="text-slate-400">This section is currently under development.</p>
    </div>
  </div>
)

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<PlanningPage />} />
          <Route path="/objectives" element={<Placeholder title="Objectives" />} />
          <Route path="/approvals" element={<Placeholder title="Approvals" />} />
          <Route path="/team" element={<Placeholder title="Team" />} />
          <Route path="/reports" element={<Placeholder title="Reports" />} />
          <Route path="/configuration" element={<Placeholder title="Configuration" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App