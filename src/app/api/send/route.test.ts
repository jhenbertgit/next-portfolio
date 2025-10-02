import { POST } from './route'

// Create mock function
const mockSendEmail = jest.fn()

// Mock Resend before importing the route
jest.mock('resend', () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: {
      send: mockSendEmail,
    },
  })),
}))

// Mock environment variables
process.env.RESEND_API_KEY = 'test-api-key'
process.env.NEXT_PUBLIC_FROM_EMAIL = 'test@example.com'
process.env.NEXT_PUBLIC_TO_EMAIL = 'recipient@example.com'

describe('POST /api/send', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return 400 if email is missing', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subject: 'Test Subject',
        message: 'Test message',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('A valid email is required.')
  })

  it('should return 400 if email is invalid', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'invalid-email',
        subject: 'Test Subject',
        message: 'Test message',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('A valid email is required.')
  })

  it('should return 400 if subject is missing', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        message: 'Test message',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('Subject is required.')
  })

  it('should return 400 if subject is empty string', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        subject: '   ',
        message: 'Test message',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('Subject is required.')
  })

  it('should return 400 if message is missing', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        subject: 'Test Subject',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('Message is required.')
  })

  it('should return 400 if message is empty string', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        subject: 'Test Subject',
        message: '   ',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('Message is required.')
  })

  it('should successfully send email with valid data', async () => {
    mockSendEmail.mockResolvedValueOnce({
      data: { id: 'email-123' },
      error: null,
    })

    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'sender@example.com',
        subject: 'Test Subject',
        message: 'Test message content',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.message).toBe('Message sent successfully!')
    expect(data.id).toBe('email-123')
  })

  it('should call Resend with correct parameters', async () => {
    mockSendEmail.mockResolvedValueOnce({
      data: { id: 'email-123' },
      error: null,
    })

    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'sender@example.com',
        subject: 'Test Subject',
        message: 'Test message content',
      }),
    })

    await POST(req)

    expect(mockSendEmail).toHaveBeenCalledWith({
      from: 'Jhenbert <test@example.com>',
      to: ['recipient@example.com', 'sender@example.com'],
      subject: 'Test Subject',
      react: expect.any(Object),
    })
  })

  it('should return 400 if Resend returns an error', async () => {
    mockSendEmail.mockResolvedValueOnce({
      data: null,
      error: { message: 'Failed to send email' },
    })

    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'sender@example.com',
        subject: 'Test Subject',
        message: 'Test message content',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toEqual({ message: 'Failed to send email' })
  })

  it('should handle Resend exceptions', async () => {
    mockSendEmail.mockRejectedValueOnce(new Error('Network error'))

    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'sender@example.com',
        subject: 'Test Subject',
        message: 'Test message content',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBeDefined()
  })

  it('should validate email type is string', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 123,
        subject: 'Test Subject',
        message: 'Test message',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('A valid email is required.')
  })

  it('should validate subject type is string', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        subject: 123,
        message: 'Test message',
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('Subject is required.')
  })

  it('should validate message type is string', async () => {
    const req = new Request('http://localhost/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        subject: 'Test Subject',
        message: 123,
      }),
    })

    const response = await POST(req)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('Message is required.')
  })
})
