import { useState } from 'react'
import './App.css'

interface Skill {
  id: string
  expert: string
  skill: string
  rate: number
  duration: number
  available: boolean
}

function App() {
  const [skills] = useState<Skill[]>([
    { id: '1', expert: 'Sarah Dev', skill: 'Debug React Code', rate: 50, duration: 30, available: true },
    { id: '2', expert: 'John Legal', skill: 'Contract Review', rate: 80, duration: 15, available: true },
    { id: '3', expert: 'Maya Design', skill: 'UI Feedback', rate: 40, duration: 20, available: false },
    { id: '4', expert: 'Alex Finance', skill: 'Tax Question', rate: 60, duration: 30, available: true },
    { id: '5', expert: 'Chris Marketing', skill: 'SEO Strategy', rate: 45, duration: 25, available: true },
  ])

  const [filter, setFilter] = useState('')
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)

  const filteredSkills = skills.filter(skill => 
    skill.skill.toLowerCase().includes(filter.toLowerCase()) ||
    skill.expert.toLowerCase().includes(filter.toLowerCase())
  )

  const handleBook = (skill: Skill) => {
    setSelectedSkill(skill)
  }

  const handleConfirm = () => {
    alert(`Booking confirmed with ${selectedSkill?.expert}!\nYou'll receive a meeting link shortly.`)
    setSelectedSkill(null)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>⚡ Skill-Swap</h1>
        <p className="tagline">Expert help in 15-30 minutes. No waiting.</p>
      </header>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search skills or experts..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="skills-grid">
        {filteredSkills.map(skill => (
          <div key={skill.id} className={`skill-card ${!skill.available ? 'unavailable' : ''}`}>
            <div className="skill-header">
              <h3>{skill.skill}</h3>
              <span className={`status ${skill.available ? 'available' : 'busy'}`}>
                {skill.available ? '🟢 Available' : '🔴 Busy'}
              </span>
            </div>
            <div className="skill-details">
              <p className="expert">👤 {skill.expert}</p>
              <div className="meta">
                <span>⏱️ {skill.duration} min</span>
                <span className="rate">${skill.rate}</span>
              </div>
            </div>
            <button 
              className="book-btn"
              disabled={!skill.available}
              onClick={() => handleBook(skill)}
            >
              {skill.available ? 'Quick Book' : 'Not Available'}
            </button>
          </div>
        ))}
      </div>

      {selectedSkill && (
        <div className="modal-overlay" onClick={() => setSelectedSkill(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Confirm Booking</h2>
            <div className="modal-content">
              <p><strong>Expert:</strong> {selectedSkill.expert}</p>
              <p><strong>Skill:</strong> {selectedSkill.skill}</p>
              <p><strong>Duration:</strong> {selectedSkill.duration} minutes</p>
              <p><strong>Cost:</strong> ${selectedSkill.rate}</p>
              <p className="info">💡 You'll get an instant video link after payment</p>
            </div>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setSelectedSkill(null)}>Cancel</button>
              <button className="confirm-btn" onClick={handleConfirm}>Confirm & Pay</button>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>🚀 The micro-competency marketplace for instant expert help</p>
      </footer>
    </div>
  )
}

export default App
