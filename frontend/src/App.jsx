import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Groups from './pages/Groups'
import GroupDetail from './pages/GroupDetail'

export default function App() {
  return (
    <div>
      <Navbar />
      <main className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <Routes>
          <Route path="/" element={<Groups />} />
          <Route path="/groups/:id" element={<GroupDetail />} />
        </Routes>
      </main>
    </div>
  )
}
