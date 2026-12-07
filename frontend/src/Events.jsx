
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function Events() {

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [events, setEvents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  const eventDetailsRef = useRef(null)

  // Filter events by category and search term
  const filteredEvents = events.filter((event) => {

    const matchesCategory =
      selectedCategory === 'all' ||
      event.category.toLowerCase() === selectedCategory

    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch

  })

  // Fetch events from the backend API
  useEffect(() => {

    const fetchEvents = async () => {
      try {
        const response = await fetch('http://localhost:5149/api/Events')

        if (!response.ok) {
          throw new Error('Failed to fetch events')
        }

        const data = await response.json()

        setEvents(data)

      } catch (error) {
        console.error('Error fetching events:', error)
      }
    }

    fetchEvents()

  }, [])

  // Show selected event details and scroll to them
  const showEventDetails = (event) => {

    setSelectedEvent(event)

    setTimeout(() => {
      eventDetailsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }, 100)

  }

  // Change category and close any open event details
  const handleCategoryChange = (category) => {

    setSelectedCategory(category)
    setSelectedEvent(null)

  }

  // Format event date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  // Format event time
  const formatTime = (time) => {
    return time ? time.slice(0, 5) : ''
  }

  return (

    <div className="events-page">

      {/* Navigation */}
      <nav className="navbar">

        <img
          src="/logo.png"
          alt="CampusConnect Logo"
          className="nav-logo"
        />

        <div className="nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/features">
            Features
          </Link>

          <Link to="/#about">
            About
          </Link>

        </div>

      </nav>

      {/* Events Header */}
      <section className="events-header">

        <p className="events-label">
          CAMPUS EVENTS
        </p>

        <h1>
          Discover what's
          <span> happening on campus.</span>
        </h1>

        <p>
          Find upcoming events, workshops, activities and
          opportunities happening around your university.
        </p>

      </section>

      {/* Event Search */}
      <div className="event-search">

        <input
          type="text"
          placeholder="Search events by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      </div>

      {/* Event Categories */}
      <section className="events-section">

        <div className="events-top">

          <div>

            <h2>
              Upcoming Events
            </h2>

            <p>
              Explore events happening around campus.
            </p>

          </div>

        </div>

        {/* Event Categories */}
        <div className="event-categories">

          {/* All Events */}
          <button
            className={`category ${
              selectedCategory === 'all' ? 'active' : ''
            }`}
            onClick={() => handleCategoryChange('all')}
          >
            All Events
          </button>

          {/* Academic */}
          <button
            className={`category ${
              selectedCategory === 'academic' ? 'active' : ''
            }`}
            onClick={() => handleCategoryChange('academic')}
          >
            Academic
          </button>

          {/* Social */}
          <button
            className={`category ${
              selectedCategory === 'social' ? 'active' : ''
            }`}
            onClick={() => handleCategoryChange('social')}
          >
            Social
          </button>

          {/* Sports */}
          <button
            className={`category ${
              selectedCategory === 'sports' ? 'active' : ''
            }`}
            onClick={() => handleCategoryChange('sports')}
          >
            Sports
          </button>

          {/* Career */}
          <button
            className={`category ${
              selectedCategory === 'career' ? 'active' : ''
            }`}
            onClick={() => handleCategoryChange('career')}
          >
            Career
          </button>

        </div>

        {/* Events */}
        <div className="events-grid">

          {filteredEvents.map((event) => (

            <div className="event-card" key={event.id}>

              <div className="event-image">

                <img
                  src={event.imageUrl || '/events.png'}
                  alt={event.title}
                />

              </div>

              <div className="event-content">

                <span className="event-category">
                  {event.category.toUpperCase()}
                </span>

                <h3>
                  {event.title}
                </h3>

                <p>
                  {event.description}
                </p>

                <div className="event-info">

                  <span>
                    📅 {formatDate(event.date)}
                  </span>

                  <span>
                    🕐 {formatTime(event.startTime)} – {formatTime(event.endTime)}
                  </span>

                  <span>
                    📍 {event.location}
                  </span>

                </div>

                <button
                  className="event-button"
                  onClick={() => showEventDetails(event)}
                >
                  View Details →
                </button>

              </div>

            </div>

          ))}

        </div>

        {/* Dynamic Event Details */}
        {selectedEvent && (

          <div
            ref={eventDetailsRef}
            className="actual-event-details"
          >

            <p className="event-small-label">
              EVENT {selectedEvent.id}
            </p>

            <h2>
              {selectedEvent.title}
            </h2>

            <p>
              {selectedEvent.description}
            </p>

            <h3>
              Event Information
            </h3>

            <div className="event-detail-info">

              <p>
                📅 <strong>Date:</strong> {formatDate(selectedEvent.date)}
              </p>

              <p>
                🕐 <strong>Time:</strong> {formatTime(selectedEvent.startTime)} – {formatTime(selectedEvent.endTime)}
              </p>

              <p>
                📍 <strong>Location:</strong> {selectedEvent.location}
              </p>

              <p>
                🏷️ <strong>Category:</strong> {selectedEvent.category}
              </p>

            </div>

            {selectedEvent.details && (

              <>
                <h3>
                  More About This Event
                </h3>

                <p>
                  {selectedEvent.details}
                </p>
              </>

            )}

            {selectedEvent.whatToExpect && (

              <>
                <h3>
                  What to Expect
                </h3>

                <p>
                  {selectedEvent.whatToExpect}
                </p>
              </>

            )}

            {selectedEvent.reminder && (

              <div className="event-key-point">

                <strong>
                  💡 Event Reminder
                </strong>

                <p>
                  {selectedEvent.reminder}
                </p>

              </div>

            )}

          </div>

        )}

      </section>

      {/* Back to Features */}
      <div className="events-footer">

        <Link
          to="/features"
          className="back-link"
        >
          ← Back to Features
        </Link>

      </div>

    </div>

  )
}

export default Events
