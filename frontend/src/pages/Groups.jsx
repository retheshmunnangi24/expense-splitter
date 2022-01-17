import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const blank = { name: '', description: '', members: '' }

export default function Groups() {
  const [groups, setGroups] = useState([])
  const [form, setForm] = useState(blank)
  const [showForm, setShowForm] = useState(false)
  const navigate = useNavigate()

  const load = () => axios.get('/api/groups').then(r => setGroups(r.data))
  useEffect(() => { load() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const members = form.members.split(',').map(m => m.trim()).filter(Boolean)
    await axios.post('/api/groups', { name: form.name, description: form.description, members })
    setForm(blank); setShowForm(false); load()
  }

  const handleDelete = async (id, e) => {
    e.stopPropagation()
    if (confirm('Delete this group?')) { await axios.delete(`/api/groups/${id}`); load() }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontWeight: 700, fontSize: '1.5rem' }}>Groups</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Group'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ marginBottom: '1rem', fontWeight: 600 }}>Create Group</h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: '#6b7280' }}>Group Name *</label>
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Weekend Trip" />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: '#6b7280' }}>Members (comma-separated) *</label>
              <input required value={form.members} onChange={e => setForm({ ...form, members: e.target.value })} placeholder="Alice, Bob, Charlie" />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: '#6b7280' }}>Description</label>
              <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>Create Group</button>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {groups.length === 0 && (
          <p style={{ color: '#9ca3af', gridColumn: '1/-1' }}>No groups yet. Create one to get started!</p>
        )}
        {groups.map(g => (
          <div key={g.id} className="card" style={{ cursor: 'pointer', transition: 'box-shadow 0.2s' }}
            onClick={() => navigate(`/groups/${g.id}`)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <h3 style={{ fontWeight: 600 }}>{g.name}</h3>
              <button className="btn btn-danger btn-sm" onClick={e => handleDelete(g.id, e)}>Delete</button>
            </div>
            {g.description && <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem' }}>{g.description}</p>}
            <div>{g.members.map(m => <span key={m} className="tag">{m}</span>)}</div>
            <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#9ca3af' }}>{g.members.length} member(s) · Click to view expenses</p>
          </div>
        ))}
      </div>
    </div>
  )
}
