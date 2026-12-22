import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Announcements from './Announcements'
import Features from './Features'
import Events from './Events'
import Resources from './Resources'
import Community from './Commity'
import Programming from './Programming'
 import LectureNotes from './LectureNotes'
 import DatabaseSystems from './DatabaseSystems'
 import DatabasePaper1 from './DatabasePaper1'
 import DatabasePaper2 from './DatabasePaper2'
 import NetworkingFundamentals from './NetworkingFundamentals'
 import WebDevelopment from './WebDevelopment'
 import SoftwareDevelopment from './SoftwareDevelopment'
 import InformationSystems from './InformationSystems'
 import InformationSystemsPaper1 from './InformationSystemsPaper1'
import InformationSystemsPaper2 from './InformationSystemsPaper2'
import './App.css'
import AddEvent from './AddEvent'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/events" element={<Events />} />
          <Route path="/add-event" element={<AddEvent />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/community" element={<Community />} />
          <Route path="/resources/programming" element={<Programming />} />
          <Route
            path="/resources/programming/lecture-notes"
            element={<LectureNotes />}
          />
          <Route
            path="/resources/database"
            element={<DatabaseSystems />}
          />
          <Route
            path="/resources/database/paper-1"
            element={<DatabasePaper1 />}
          />
          <Route
            path="/resources/database/paper-2"
            element={<DatabasePaper2 />}
          />
          <Route
            path="/resources/networking"
            element={<NetworkingFundamentals />}
          />
          <Route
            path="/resources/web-development"
            element={<WebDevelopment />}
          />
          <Route
            path="/resources/software-development"
            element={<SoftwareDevelopment />}
          />
          <Route
            path="/resources/information-systems"
            element={<InformationSystems />}
          />
            <Route
              path="/resources/information-systems/paper-1"
              element={<InformationSystemsPaper1 />}
            />

            <Route
              path="/resources/information-systems/paper-2"
              element={<InformationSystemsPaper2 />}
            />        
      </Routes>
    </BrowserRouter>
  )
}

function Home() {
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)

  const handleRegister = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const fullName = String(formData.get('fullName') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const password = String(formData.get('password') || '')
    const confirmPassword = String(formData.get('confirmPassword') || '')

    if (password !== confirmPassword) {
      alert('Passwords do not match.')
      return
    }

    try {
      const response = await fetch('http://localhost:5149/api/Auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName,
          email,
          password
        })
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        let errorMessage = data?.message || data?.title

        if (!errorMessage && Array.isArray(data?.errors)) {
          errorMessage = data.errors
            .map(error => error.description || error.code || String(error))
            .join(' ')
        } else if (!errorMessage && data?.errors && typeof data.errors === 'object') {
          errorMessage = Object.values(data.errors).flat().join(' ')
        }

        throw new Error(errorMessage || 'Registration failed. Please try again.')
      }

      alert(data?.message || 'Registration successful!')
      setShowRegister(false)
      setShowLogin(true)
    } catch (error) {
      alert(error.message || 'Something went wrong. Please try again.')
    }
  }

    const handleLogin = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const email = formData.get('email').trim()
    const password = formData.get('password')

    try {
      const response = await fetch(
        'http://localhost:5149/api/Auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(
          data?.message || 'Login failed. Please check your details.'
        )
      }

      localStorage.setItem('token', data.token)

      alert('Welcome back, ' + data.fullName + '!')

      setShowLogin(false)

    } catch (error) {
      alert(error.message)
    }
  }

  return (
    
    
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">

        <img
          src="/logo.png"
          alt="CampusConnect Logo"
          className="nav-logo"
        />

        <div className="nav-links">
        <a href="#home">Home</a>

        <Link to="/features" className="feature-link">
          Features
        </Link>

        <Link to="/events" className="feature-link">
          Events
        </Link>

        <Link to="/add-event" className="feature-link">
          Add Event
        </Link>

        <a href="#about">About</a>

        <button
          className="login-button"
          onClick={() => setShowLogin(true)}
        >
          Login
        </button>
      </div>

      </nav>

    <main>

      {/* Hero */}
      <section className="hero" id="home">

      <div className="hero-content">

        <div className="hero-badge">
          🎓 WELCOME TO CAMPUSCONNECT
        </div>

        <h1>
          Your campus life,
          <span>connected.</span>
        </h1>

        <p className="hero-description">
          A digital platform designed to help students discover
          campus events, access resources, stay informed and connect
          with their university community.
        </p>

        <div className="hero-buttons">

        <button
            className="primary-button"
            onClick={() => setShowLogin(true)}
          >
            Get Started
            <span>→</span>
        </button>

          <button className="secondary-button">
            Learn More
            <span>→</span>
          </button>

        </div>

        <div className="hero-community">
          <div className="community-circles">
            <span>👩🏽</span>
            <span>👨🏾</span>
            <span>👩🏼</span>
            <span>👨🏻</span>
          </div>

          <p>
            Join a growing community<br />
            of <strong>students</strong>
          </p>
        </div>

      </div>


      <div className="hero-visual">

        <div className="hero-image-container">

          <img
            src="/home-hero.jpg"
            alt="Student using a laptop"
            className="home-hero-image"
          />

        </div>


        <div className="floating-card events-card">
          <div className="floating-icon">📅</div>
          <div>
            <strong>Upcoming Events</strong>
            <small>5 events this week</small>
          </div>
          <span>→</span>
        </div>


        <div className="floating-card resources-card">
          <div className="floating-icon">📚</div>
          <div>
            <strong>New Resources</strong>
            <small>Study materials</small>
          </div>
          <span>→</span>
        </div>


        <div className="floating-card updates-card">
          <div className="floating-icon">🔔</div>
          <div>
            <strong>Stay Informed</strong>
            <small>Latest announcements</small>
          </div>
          <span>→</span>
        </div>

      </div>

     </section>

    {/* Features */}
      <div className="feature-grid" id="features">

      <div className="feature-card">
                <div className="feature-image">
                  <img src="/event2.jpg" alt="Campus Events" />
                </div>

                <h3>Campus Events</h3>
                <p>
                  Discover upcoming university events and activities.
                </p>
                <Link to="/events" className="feature-link">
                  Learn More →
                </Link>
          </div>

          <div className="feature-card">
                <div className="feature-image">
                  <img src="/announcement.jpg" alt="Announcements" />
                </div>

                <h3>Announcements</h3>
                <p>
                  Stay updated with important campus announcements.
                </p>
                  <Link to="/announcements" className="feature-link">
                  Learn More →
              </Link>
          </div>

          <div className="feature-card">
                <div className="feature-image">
                  <img src="/resources.jpg" alt="Study Resources" />
                </div>

                <h3>Study Resources</h3>
                <p>
                  Access useful academic resources and study materials.
                </p>
               <Link to="/resources" className="feature-link">
                Learn More →
              </Link>
          </div>

          <div className="feature-card">
                <div className="feature-image">
                  <img src="/commity_image.jpg" alt="Student Community" />
                </div>
                <h3>Student Community</h3>
                <p>
                  Connect with other students and participate in capus life.
                </p>
                  <Link to="/community" className="feature-link">
                    Learn More →
                 </Link>
          </div>

  </div>
      {/* about */}
  <section className="about" id="about">

  <div className="about-content">

    <div className="about-text">

      <p className="about-label">
        ABOUT CAMPUSCONNECT
      </p>

      <h2>
        Making campus life
        <span> simpler and connected.</span>
      </h2>

      <p>
        CampusConnect is a digital platform created to make it easier
        for students to stay connected with their university community.
      </p>

      <p>
        From discovering campus events and accessing study resources
        to keeping up with important announcements, CampusConnect
        brings essential student information together in one place.
      </p>

      <button
          className="primary-button"
          onClick={() => setShowLogin(true)}
        >
          Get Started
          <span>→</span>
      </button>

    </div>


    <div className="about-highlights">

      <div className="about-card">
        <div className="about-icon">🎓</div>
        <h3>Student Focused</h3>
        <p>
          Designed around the everyday needs of university students.
        </p>
      </div>

      <div className="about-card">
        <div className="about-icon">🔗</div>
        <h3>Everything Connected</h3>
        <p>
          Access important campus information from one platform.
        </p>
      </div>

      <div className="about-card">
        <div className="about-icon">🚀</div>
        <h3>Built to Grow</h3>
        <p>
          A platform that can evolve with the needs of students.
        </p>
      </div>

    </div>

  </div>

</section>

      </main>

      <footer className="footer">

      <div className="footer-content">

        {/* Brand */}
        <div className="footer-brand">

          <img
            src="/logo.png"
            alt="CampusConnect Logo"
            className="footer-logo"
          />

          <p>
            Connecting students, resources and campus life in one place.
          </p>

        </div>


        {/* Quick Links */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>

        </div>


        {/* Contact */}
        <div className="footer-column">

          <h3>Contact</h3>

          <a href="mailto:info@campusconnect.com">
            ✉ info@campusconnect.com
          </a>

          <a href="#">
            📍 University Campus
          </a>

        </div>


        {/* Follow Us */}
        <div className="footer-column">

          <h3>Follow Us</h3>

          <div className="social-links">

            <a href="#" aria-label="Instagram">
              ◎
            </a>

            <a href="#" aria-label="X">
              𝕏
            </a>

            <a href="#" aria-label="LinkedIn">
              in
            </a>

            <a href="#" aria-label="GitHub">
              ◉
            </a>

          </div>

        </div>

      </div>


      <div className="footer-bottom">

        <p>
          © 2026 CampusConnect. All rights reserved.
        </p>

      </div>

    </footer>
    {}
    {showLogin && (
      <div className="login-overlay">

        <div className="login-box">

          <button
            className="close-login"
            onClick={() => setShowLogin(false)}
          >
            ×
          </button>

          <img
            src="/logo.png"
            alt="CampusConnect Logo"
            className="login-logo"
          />

          <h2>Welcome back</h2>

          <p className="login-subtitle">
            Sign in to your CampusConnect account.
          </p>

          <form onSubmit={handleLogin}>

            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              required
            />

            <button
              type="submit"
              className="login-submit"
            >
              Login
            </button>

          </form>

        <p className="login-register">
          Don't have an account?

          <button
            type="button"
            onClick={() => {
              setShowLogin(false)
              setShowRegister(true)
            }}
          >
            Create one
          </button>
        </p>

        </div>

      </div>
    )}

    {showRegister && (
  <div className="login-overlay">

    <div className="login-box">

      <button
        className="close-login"
        onClick={() => setShowRegister(false)}
      >
        ×
      </button>

      <img
        src="/logo.png"
        alt="CampusConnect Logo"
        className="login-logo"
      />

      <h2>Create an account</h2>

      <p className="login-subtitle">
        Join the CampusConnect community.
      </p>

      <form onSubmit={handleRegister}>

        <label>Full Name</label>

        <input
          type="text"
          name="fullName"
          placeholder="Enter your full name"
          required
        />

        <label>Student Email</label>

        <input
          type="email"
          name="email"
          placeholder="Enter your student email"
          required
        />

        <label>Password</label>

        <input
          type="password"
          name="password"
          placeholder="Create a password"
          minLength={8}
          required
        />

        <label>Confirm Password</label>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          minLength={8}
          required
        />

        <button
          type="submit"
          className="login-submit"
        >
          Create Account
        </button>

      </form>

      <p className="login-register">
        Already have an account?

        <button
          type="button"
          onClick={() => {
            setShowRegister(false)
            setShowLogin(true)
          }}
        >
          Login
        </button>
      </p>

    </div>

  </div>
)}
 
</div>
    )
    }



export default App