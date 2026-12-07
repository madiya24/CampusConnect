
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

const initialEvent = {
  title: '',
  description: '',
  date: '',
  startTime: '',
  endTime: '',
  location: '',
  category: '',
  imageUrl: '',
  details: '',
  whatToExpect: '',
  reminder: ''
}

function AddEvent() {
  const [event, setEvent] = useState(initialEvent)
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Update event information when an input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setEvent({
      ...event,
      [name]: value
    })
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    setIsSubmitting(true)
    setMessage('')

    try {
      const response = await fetch('http://localhost:5149/api/Events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...event,
          date: `${event.date}T00:00:00`,
          startTime: `${event.startTime}:00`,
          endTime: `${event.endTime}:00`
        })
      })

      if (!response.ok) {
        throw new Error('Failed to create event')
      }

      const newEvent = await response.json()

      console.log('Created event:', newEvent)

      // Clear the form after successful submission
      setEvent(initialEvent)

      setMessage('Event added successfully!')

    } catch (error) {
      console.error('Error adding event:', error)
      setMessage('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="add-event-page">
        {/* Back to Home */}
        <div className="back-home-container">
        <Link to="/" className="back-home-button">
            ← Back to Home
        </Link>
        </div>

      {/* Page Header */}
      <div className="add-event-header">

        <span className="add-event-badge">
          📅 CAMPUSCONNECT EVENTS
        </span>

        <h1>Add a New Event</h1>

        <p>
          Create an event and share it with the CampusConnect community.
          Fill in the details below to get started.
        </p>

      </div>

      {/* Event Form */}
      <form
        className="add-event-form"
        onSubmit={handleSubmit}
      >

        <div className="form-section">

          <h2>Basic Information</h2>
          <p>Tell students about your event.</p>

          <label>Event Title</label>
          <input
            type="text"
            name="title"
            value={event.title}
            onChange={handleChange}
            placeholder="e.g. Tech Career Workshop"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={event.description}
            onChange={handleChange}
            placeholder="Write a short description of your event..."
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={event.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="Academic">Academic</option>
            <option value="Social">Social</option>
            <option value="Sports">Sports</option>
            <option value="Career">Career</option>
          </select>

        </div>

        <div className="form-section">

          <h2>Date and Location</h2>
          <p>Provide the event schedule and venue.</p>

          <label>Event Date</label>
          <input
            type="date"
            name="date"
            value={event.date}
            onChange={handleChange}
            required
          />

          <div className="time-fields">

            <div>
              <label>Start Time</label>
              <input
                type="time"
                name="startTime"
                value={event.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>End Time</label>
              <input
                type="time"
                name="endTime"
                value={event.endTime}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <label>Location</label>
          <input
            type="text"
            name="location"
            value={event.location}
            onChange={handleChange}
            placeholder="e.g. Emeris Sandton Campus"
            required
          />

        </div>

        <div className="form-section">

          <h2>Additional Information</h2>
          <p>Give students more details about the event.</p>

          <label>Image URL</label>
          <input
            type="text"
            name="imageUrl"
            value={event.imageUrl}
            onChange={handleChange}
            placeholder="e.g. /events.png"
          />

          <label>Event Details</label>
          <textarea
            name="details"
            value={event.details}
            onChange={handleChange}
            placeholder="Provide more information about the event..."
          />

          <label>What to Expect</label>
          <textarea
            name="whatToExpect"
            value={event.whatToExpect}
            onChange={handleChange}
            placeholder="What activities can students expect?"
          />

          <label>Reminder</label>
          <textarea
            name="reminder"
            value={event.reminder}
            onChange={handleChange}
            placeholder="Add any important reminders for students..."
          />

        </div>

        {message && (
          <div className={`form-message ${
            message.includes('successfully') ? 'success' : 'error'
          }`}>
            {message}
          </div>
        )}

        <button
          type="submit"
          className="add-event-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Adding Event...' : 'Add Event →'}
        </button>

      </form>

    </div>
  )
}

export default AddEvent
