import { useEffect, useRef, useState } from 'react'
import './Chatbot.css'

const WELCOME_MESSAGE =
  "Hello! Welcome to Dr. Kishor's Dentistry. How can I help you today?"

const QUICK_SUGGESTIONS = [
  {
    label: 'Book an Appointment',
    prompt: 'How can I book an appointment?',
    answer:
      'You can request an appointment through the Contact page, which opens an email with your appointment request ready to send. You can also call your nearest clinic for assistance. The clinic can confirm the next available appointment.',
  },
  {
    label: 'Our Dental Services',
    prompt: 'Which dental services do you offer?',
    answer:
      'Dr. Kishor’s Dentistry lists Invisalign aligners, dental braces, dental implants, kids dentistry, root canal treatment, dental crowns, tooth decay treatment, tooth extraction, and wisdom tooth removal.',
  },
  {
    label: 'Clinic Locations',
    prompt: 'Where are your clinics located?',
    answer:
      'The website lists clinics in Bengaluru, Chennai, Coimbatore, and Tiruppur. Use the Contact page to see the full address and map link for each clinic.',
  },
  {
    label: 'Working Hours',
    prompt: 'What are the working hours?',
    answer:
      'The website lists opening hours of 09:30 AM to 8:00 PM, including Sunday.',
  },
  {
    label: 'Contact Details',
    prompt: 'How can I contact the clinic?',
    answer:
      'You can email drkishorsdentistry@gmail.com. The website also lists clinic phone numbers: Bengaluru 9994840000, Chennai 8122222733, Coimbatore 8122722733, and Tiruppur 9361135459.',
  },
  {
    label: 'Dental Care FAQs',
    prompt: 'Can you answer common dental care questions?',
    answer:
      'I can share general website information, but I cannot diagnose a dental concern. For pain, swelling, bleeding, injury, or another medical concern, please contact your nearest clinic for personalized advice.',
  },
]

function createWelcomeMessage() {
  return {
    id: 'welcome',
    role: 'assistant',
    content: WELCOME_MESSAGE,
  }
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 8C18.2 8 7 17.3 7 29c0 6.5 3.5 12.3 9.1 16.2L14 55l11.4-6.1c2.1.5 4.3.8 6.6.8 13.8 0 25-9.3 25-21S45.8 8 32 8Z" fill="currentColor" />
      <path d="M23.5 19.2c-3.6 0-6.5 2.7-6.5 6.1 0 5.4 4.7 14.1 8.2 14.1 2.1 0 1.9-4.5 4.2-4.5h5.2c2.3 0 2.1 4.5 4.2 4.5 3.5 0 8.2-8.7 8.2-14.1 0-3.4-2.9-6.1-6.5-6.1-2.4 0-4.1 1.1-5.2 2.2h-6.6c-1.1-1.1-2.8-2.2-5.2-2.2Z" fill="#061b45" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  )
}

function MinimizeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  )
}

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState([createWelcomeMessage()])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState('')
  const messageId = useRef(1)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const localAnswerTimeoutRef = useRef(null)

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen, isMinimized, isTyping])

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus()
    }
  }, [isOpen, isMinimized])

  useEffect(
    () => () => window.clearTimeout(localAnswerTimeoutRef.current),
    [],
  )

  function addMessage(role, content) {
    messageId.current += 1
    setMessages((current) => [
      ...current,
      { id: `${role}-${messageId.current}`, role, content },
    ])
  }

  async function sendMessage(text, localAnswer = '') {
    const trimmedText = text.trim()
    if (!trimmedText || isTyping) return

    setError('')
    addMessage('user', trimmedText)
    setInput('')
    setIsTyping(true)

    if (localAnswer) {
      localAnswerTimeoutRef.current = window.setTimeout(() => {
        addMessage('assistant', localAnswer)
        setIsTyping(false)
      }, 450)
      return
    }

    const history = [
      ...messages,
      { role: 'user', content: trimmedText },
    ]
      .filter(({ role }) => role === 'user' || role === 'assistant')
      .slice(-12)
      .map(({ role, content }) => ({ role, content }))

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 20000)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      })

      let data = {}
      try {
        data = await response.json()
      } catch {
        data = {}
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            'The assistant is unavailable right now. Please contact the clinic directly.',
        )
      }

      if (!data.message) {
        throw new Error('The assistant returned an empty response. Please try again.')
      }

      addMessage('assistant', data.message)
    } catch (requestError) {
      const message =
        requestError.name === 'AbortError'
          ? 'The assistant took too long to respond. Please try again or contact the clinic directly.'
          : requestError.message ||
            'The assistant is unavailable right now. Please contact the clinic directly.'
      setError(message)
      addMessage('assistant', message)
    } finally {
      window.clearTimeout(timeoutId)
      setIsTyping(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    sendMessage(input)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  function handleQuickSuggestion(suggestion) {
    sendMessage(suggestion.prompt, suggestion.answer)
  }

  function clearChat() {
    window.clearTimeout(localAnswerTimeoutRef.current)
    setMessages([createWelcomeMessage()])
    setInput('')
    setError('')
    setIsTyping(false)
  }

  function closeChat() {
    setIsOpen(false)
    setIsMinimized(false)
  }

  const hasUserMessages = messages.some(({ role }) => role === 'user')

  return (
    <div className="kishor-chatbot">
      {!isOpen && (
        <button
          className="kishor-chatbot-launcher"
          type="button"
          aria-label="Open dental assistant chat"
          onClick={() => setIsOpen(true)}
        >
          <ChatIcon />
          <span>Dental Assistant</span>
        </button>
      )}

      {isOpen && isMinimized && (
        <div className="kishor-chatbot-minimized">
          <button
            type="button"
            aria-label="Restore dental assistant chat"
            onClick={() => setIsMinimized(false)}
          >
            <ChatIcon />
            <span>Dental Assistant</span>
          </button>
          <button
            className="kishor-chatbot-minimized-close"
            type="button"
            aria-label="Close dental assistant chat"
            onClick={closeChat}
          >
            <CloseIcon />
          </button>
        </div>
      )}

      {isOpen && !isMinimized && (
        <section
          className="kishor-chatbot-window"
          role="dialog"
          aria-label="Dr. Kishor’s Dentistry dental assistant"
        >
          <header className="kishor-chatbot-header">
            <div className="kishor-chatbot-brand">
              <span className="kishor-chatbot-avatar"><ChatIcon /></span>
              <div>
                <strong>Dental Assistant</strong>
                <span>Dr. Kishor’s Dentistry</span>
              </div>
            </div>
            <div className="kishor-chatbot-header-actions">
              <button
                type="button"
                aria-label="Clear chat"
                title="Clear chat"
                onClick={clearChat}
              >
                <span aria-hidden="true">Clear</span>
              </button>
              <button
                type="button"
                aria-label="Minimize chat"
                title="Minimize"
                onClick={() => setIsMinimized(true)}
              >
                <MinimizeIcon />
              </button>
              <button
                type="button"
                aria-label="Close chat"
                title="Close"
                onClick={closeChat}
              >
                <CloseIcon />
              </button>
            </div>
          </header>

          <div className="kishor-chatbot-messages" aria-live="polite">
            {messages.map((message) => (
              <div
                className={`kishor-chatbot-message kishor-chatbot-message-${message.role}`}
                key={message.id}
              >
                <span>{message.role === 'assistant' ? 'Dental Assistant' : 'You'}</span>
                <p>{message.content}</p>
              </div>
            ))}
            {isTyping && (
              <div className="kishor-chatbot-message kishor-chatbot-message-assistant">
                <span>Dental Assistant</span>
                <p className="kishor-chatbot-typing" aria-label="Dental Assistant is typing">
                  <i />
                  <i />
                  <i />
                </p>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {!hasUserMessages && (
            <div className="kishor-chatbot-suggestions" aria-label="Quick suggestions">
              {QUICK_SUGGESTIONS.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion.label}
                  disabled={isTyping}
                  onClick={() => handleQuickSuggestion(suggestion)}
                >
                  {suggestion.label}
                </button>
              ))}
            </div>
          )}

          {error && (
            <p className="kishor-chatbot-error" role="alert">{error}</p>
          )}

          <form className="kishor-chatbot-form" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              value={input}
              rows="1"
              placeholder="Type your dental question..."
              aria-label="Type your dental question"
              disabled={isTyping}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim() || isTyping}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4l18 8-18 8 4-8-4-8Zm4 8h14" />
              </svg>
            </button>
          </form>
          <p className="kishor-chatbot-disclaimer">
            General information only. For medical concerns, contact the clinic.
          </p>
        </section>
      )}
    </div>
  )
}

export default Chatbot
