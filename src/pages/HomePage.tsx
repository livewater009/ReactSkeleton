import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Types from '../actions/actionTypes'

const HomePage = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleAddHistory = () => {
    const newHistory = {
      id: Date.now(),
      title: 'Sample History',
      timestamp: new Date().toISOString()
    }
    dispatch({ type: Types.ADD_USER, payload: { history: newHistory } })
  }

  const handleAddUser = () => {
    const newUser = {
      id: Date.now(),
      title: 'Sample User',
      url: '/sample',
      timestamp: new Date().toISOString()
    }
    dispatch({ type: Types.ADD_USER, payload: { User: newUser } })
  }

  const handleResetBook = () => {
    dispatch({ type: Types.RESET_BOOK })
  }

  const handleNavigateToAbout = () => {
    navigate('/about')
  }

  return (
    <div>
      <div className="card">
        <h1 className="section-title">Welcome to Palm</h1>
        <p style={{ color: '#555', marginBottom: '1.5rem' }}>
          This is a TypeScript React skeleton project with Redux, React Router, and normal CSS.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <button onClick={handleAddHistory} className="btn-primary">Add History</button>
          <button onClick={handleAddUser} className="btn-primary">Add User</button>
          <button onClick={handleResetBook} className="btn-secondary">Reset Book</button>
          <button onClick={handleNavigateToAbout} className="btn-primary">Go to About</button>
        </div>
      </div>
    </div>
  )
}

export default HomePage 