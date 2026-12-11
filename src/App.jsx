import { Routes, Route } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'

import Dashboard from './pages/Dashboard'
import MyFiles from './pages/MyFiles'
import SharedFiles from './pages/SharedFiles'
import IntegrityLogs from './pages/IntegrityLogs'
import UploadFile from './pages/UploadFile'

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/my-files" element={<MyFiles />} />
        <Route path="/shared-files" element={<SharedFiles />} />
        <Route path="/integrity-logs" element={<IntegrityLogs />} />
        <Route path="/upload" element={<UploadFile />} />
      </Route>
    </Routes>
  )
}

export default App