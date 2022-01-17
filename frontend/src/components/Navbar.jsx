import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{ background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: '1.1rem', color: '#7c3aed', textDecoration: 'none' }}>
          🤝 ExpenseSplitter
        </Link>
        <Link to="/" style={{ color: '#6b7280', textDecoration: 'none', fontSize: '0.9rem' }}>Groups</Link>
      </div>
    </nav>
  )
}
