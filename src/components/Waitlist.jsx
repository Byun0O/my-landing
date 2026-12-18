import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'youth-ticket-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readRegisteredEmails() {
  try {
    const storedEmails = window.localStorage.getItem(STORAGE_KEY)
    if (!storedEmails) return { emails: [], error: false }

    const parsedEmails = JSON.parse(storedEmails)
    if (!Array.isArray(parsedEmails)) return { emails: [], error: true }

    return {
      emails: [
        ...new Set(
          parsedEmails
            .filter((email) => typeof email === 'string')
            .map((email) => email.toLowerCase()),
        ),
      ],
      error: false,
    }
  } catch {
    return { emails: [], error: true }
  }
}

function Waitlist() {
  const [initialData] = useState(readRegisteredEmails)
  const [email, setEmail] = useState('')
  const [registeredEmails, setRegisteredEmails] = useState(initialData.emails)
  const [message, setMessage] = useState(
    initialData.error ? content.waitlist.loadError : '',
  )
  const [messageType, setMessageType] = useState(
    initialData.error ? 'storage-error' : '',
  )

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      setMessageType('error')
      return
    }

    const storedData = readRegisteredEmails()
    if (storedData.error) {
      setMessage(content.waitlist.loadError)
      setMessageType('storage-error')
      return
    }

    const existingEmails = storedData.emails
    if (existingEmails.includes(normalizedEmail)) {
      setRegisteredEmails(existingEmails)
      setMessage(content.waitlist.done)
      setMessageType('success')
      setEmail('')
      return
    }

    const nextEmails = [...existingEmails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
    } catch {
      setMessage(content.waitlist.storageError)
      setMessageType('storage-error')
      return
    }

    setRegisteredEmails(nextEmails)
    setMessage(content.waitlist.done)
    setMessageType('success')
    setEmail('')
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-copy">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p className="section-description">{content.waitlist.description}</p>
      </div>
      <div className="waitlist-panel">
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="visually-hidden" htmlFor="waitlist-email">
            {content.waitlist.emailLabel}
          </label>
          <input
            id="waitlist-email"
            type="email"
            autoComplete="email"
            aria-describedby="waitlist-feedback"
            aria-invalid={messageType === 'error'}
            placeholder={content.waitlist.emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setMessage('')
              setMessageType('')
            }}
          />
          <button type="submit">{content.waitlist.submitLabel}</button>
        </form>
        <p
          className={`waitlist-feedback${messageType ? ` is-${messageType}` : ''}`}
          id="waitlist-feedback"
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
        <p className="waitlist-count">
          {content.waitlist.countLabel.replace('{count}', registeredEmails.length)}
        </p>
        <p className="waitlist-storage-note">{content.waitlist.storageNotice}</p>
      </div>
    </section>
  )
}

export default Waitlist
