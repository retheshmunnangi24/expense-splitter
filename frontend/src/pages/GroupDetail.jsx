import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function GroupDetail() {
  const { id } = useParams()
  const [group, setGroup] = useState(null)
  const [expenses, setExpenses] = useState([])
  const [balances, setBalances] = useState({})
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ description: '', amount: '', paidBy: '', date: '2022-01-17', splitAmong: [] })

  const load = async () => {
    const [g, e, b] = await Promise.all([
      axios.get(`/api/groups/${id}`),
      axios.get(`/api/groups/${id}/expenses`),
      axios.get(`/api/groups/${id}/balances`),
    ])
    setGroup(g.data); setExpenses(e.data); setBalances(b.data)
    setForm(f => ({ ...f, paidBy: g.data.members[0] || '', splitAmong: g.data.members }))
  }

  useEffect(() => { load() }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await axios.post('/api/expenses', { ...form, groupId: Number(id), amount: parseFloat(form.amount) })
    setShowForm(false); load()
  }

  const handleDelete = async (expId) => {
    if (confirm('Remove expense?')) { await axios.delete(`/api/expenses/${expId}`); load() }
  }

  const toggleSplit = (member) => {
    setForm(f => ({
      ...f,
      splitAmong: f.splitAmong.includes(member)
        ? f.splitAmong.filter(m => m !== member)
        : [...f.splitAmong, member]
    }))
  }

  if (!group) return <p style={{ color: '#9ca3af' }}>Loading...</p>

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <Link to="/" style={{ color: '#7c3aed', textDecoration: 'none', fontSize: '0.9rem' }}>← Groups</Link>
        <h1 style={{ fontWeight: 700, fontSize: '1.5rem' }}>{group.name}</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h2 style={{ fontWeight: 600 }}>Expenses</h2>
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Cancel' : '+ Add Expense'}
            </button>
          </div>

          {showForm && (
            <div className="card" style={{ marginBottom: '1rem' }}>
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: '#6b7280' }}>Description *</label>
                    <input required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Dinner, Cab, Hotel..." />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: '#6b7280' }}>Amount ($) *</label>
                    <input required type="number" step="0.01" min="0.01" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: '#6b7280' }}>Paid By *</label>
                    <select value={form.paidBy} onChange={e => setForm({ ...form, paidBy: e.target.value })}>
                      {group.members.map(m => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: '#6b7280' }}>Date *</label>
                    <input required type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: '#6b7280' }}>Split Among *</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.4rem' }}>
                    {group.members.map(m => (
                      <button key={m} type="button" onClick={() => toggleSplit(m)}
                        style={{ padding: '0.3rem 0.8rem', borderRadius: '20px', border: '1px solid #7c3aed', cursor: 'pointer',
                          background: form.splitAmong.includes(m) ? '#7c3aed' : 'white',
                          color: form.splitAmong.includes(m) ? 'white' : '#7c3aed', fontSize: '0.8rem' }}>
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>Save Expense</button>
              </form>
            </div>
          )}

          <div className="card">
            {expenses.length === 0 ? (
              <p style={{ color: '#9ca3af', textAlign: 'center', padding: '2rem' }}>No expenses yet</p>
            ) : (
              expenses.map(exp => (
                <div key={exp.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid #f3f4f6' }}>
                  <div>
                    <p style={{ fontWeight: 500 }}>{exp.description}</p>
                    <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{exp.date} · Paid by <strong>{exp.paidBy}</strong> · Split: {exp.splitAmong.join(', ')}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontWeight: 700, color: '#7c3aed' }}>${Number(exp.amount).toFixed(2)}</span>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(exp.id)}>✕</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          <h2 style={{ fontWeight: 600, marginBottom: '1rem' }}>Balances</h2>
          <div className="card">
            {Object.entries(balances).length === 0 ? (
              <p style={{ color: '#9ca3af', textAlign: 'center', padding: '1rem' }}>No balances yet</p>
            ) : (
              Object.entries(balances).map(([member, amount]) => (
                <div key={member} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f3f4f6' }}>
                  <span style={{ fontWeight: 500 }}>{member}</span>
                  <span className={Number(amount) >= 0 ? 'positive' : 'negative'}>
                    {Number(amount) >= 0 ? '+' : ''}${Number(amount).toFixed(2)}
                  </span>
                </div>
              ))
            )}
            <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.75rem' }}>
              Positive = owed money · Negative = owes money
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
