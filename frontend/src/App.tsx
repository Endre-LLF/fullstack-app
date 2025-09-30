import { useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('http://www.myapplication-ve.com:5000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json()
      if (response.ok) {
        setMessage('Login successful!')
        setIsAuthenticated(true)
        setUsername(email.split('@')[0]) // Use email username as display name
      } else {
        setMessage(data.message || 'Login failed')
      }
    } catch (error) {
      setMessage('Error connecting to server')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUsername('')
    setEmail('')
    setPassword('')
    setMessage('')
  }

  return (
    <div className={`app-container ${isAuthenticated ? 'dashboard' : 'login'}`}>
      {!isAuthenticated ? (
        <>
          <h2>Welcome to MyApplication</h2>
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Username</label>
              <input
                type="email"
                id="email"
                placeholder="Enter username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit">Sign In</button>
          </form>
          {message && <p className={message.includes('successful') ? 'success' : 'error'}>{message}</p>}
        </>
      ) : (
        <Dashboard username={username} onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App