import React from 'react';
import { render } from '@testing-library/react';
import EmailTemplate from './EmailTemplate';

describe('EmailTemplate Component', () => {
  const mockProps = {
    email: 'sender@example.com',
    subject: 'Test Subject',
    message: 'This is a test message',
  };

  it('should render email template with subject', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const heading = container.querySelector('h1');
    expect(heading).toBeInTheDocument();
    expect(heading?.textContent).toBe('Test Subject');
  });

  it('should render sender email address', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    expect(container.textContent).toContain('sender@example.com');
  });

  it('should render message content', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    expect(container.textContent).toContain('This is a test message');
  });

  it('should render "From:" label', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    expect(container.textContent).toContain('From:');
  });

  it('should render footer text', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    expect(container.textContent).toContain(
      "This message was sent via Jhenbert's portfolio contact form."
    );
  });

  it('should apply correct background color to body', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const body = container.querySelector('[data-testid="email-body"]');
    expect(body).toHaveStyle({ background: '#f4f6fb' });
  });

  it('should apply correct styles to heading', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const heading = container.querySelector('h1');
    expect(heading).toHaveStyle({
      fontSize: '1.5rem',
      color: '#4f46e5',
      fontWeight: 700,
    });
  });

  it('should have centered max-width container', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const mainContainer = container.querySelector('div[style*="max-width"]');
    expect(mainContainer).toBeInTheDocument();
  });

  it('should render with Html component wrapper', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const body = container.querySelector('[data-testid="email-body"]');
    expect(body).toBeInTheDocument();
  });

  it('should handle long subject text', () => {
    const longSubject = 'This is a very long subject line that should still render correctly';
    const { container } = render(<EmailTemplate {...mockProps} subject={longSubject} />);
    expect(container.textContent).toContain(longSubject);
  });

  it('should handle long message text', () => {
    const longMessage = 'This is a very long message with multiple paragraphs. '.repeat(10);
    const { container } = render(<EmailTemplate {...mockProps} message={longMessage} />);
    expect(container.textContent).toContain(longMessage);
  });

  it('should handle special characters in email', () => {
    const specialEmail = 'test+special@example.com';
    const { container } = render(<EmailTemplate {...mockProps} email={specialEmail} />);
    expect(container.textContent).toContain(specialEmail);
  });

  it('should handle special characters in subject', () => {
    const specialSubject = 'Test & Demo: "Special" Characters!';
    const { container } = render(<EmailTemplate {...mockProps} subject={specialSubject} />);
    expect(container.textContent).toContain(specialSubject);
  });

  it('should handle special characters in message', () => {
    const specialMessage = 'Test with <tags> & "quotes" and \'apostrophes\'';
    const { container } = render(<EmailTemplate {...mockProps} message={specialMessage} />);
    expect(container.textContent).toContain(specialMessage);
  });

  it('should have rounded corners on container', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const mainContainer = container.querySelector('div[style*="border-radius"]');
    expect(mainContainer).toBeInTheDocument();
  });

  it('should have box shadow on container', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const mainContainer = container.querySelector('div[style*="box-shadow"]');
    expect(mainContainer).toBeInTheDocument();
  });

  it('should render message in styled container', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const messageContainer = container.querySelector('div[style*="background"]');
    expect(messageContainer).toBeInTheDocument();
  });

  it('should apply correct font family', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const body = container.querySelector('[data-testid="email-body"]');
    expect(body).toHaveStyle({ fontFamily: 'Segoe UI, Arial, sans-serif' });
  });

  it('should handle empty string values gracefully', () => {
    const { container } = render(<EmailTemplate email="" subject="" message="" />);
    expect(container).toBeInTheDocument();
  });

  it('should maintain consistent spacing', () => {
    const { container } = render(<EmailTemplate {...mockProps} />);
    const body = container.querySelector('[data-testid="email-body"]');
    expect(body).toHaveStyle({ padding: '40px 0' });
  });
});
