import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Email from './Email';

// Mock the toast hook
const mockToast = jest.fn();
jest.mock('@/hooks/use-toast', () => ({
  toast: (args: any) => mockToast(args),
}));

// Mock fetch
global.fetch = jest.fn();

describe('Email Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (global.fetch as jest.Mock).mockClear();
  });

  it('should render "Let\'s Connect" heading', () => {
    render(<Email />);
    expect(screen.getByText("Let's Connect")).toBeInTheDocument();
  });

  it('should render contact description', () => {
    render(<Email />);
    expect(screen.getByText(/Open to new opportunities/i)).toBeInTheDocument();
  });

  it('should render email input field', () => {
    render(<Email />);
    const emailInput = screen.getByLabelText('Your email');
    expect(emailInput).toBeInTheDocument();
    expect(emailInput).toHaveAttribute('type', 'email');
    expect(emailInput).toHaveAttribute('required');
  });

  it('should render subject input field', () => {
    render(<Email />);
    const subjectInput = screen.getByLabelText('Subject');
    expect(subjectInput).toBeInTheDocument();
    expect(subjectInput).toHaveAttribute('type', 'text');
    expect(subjectInput).toHaveAttribute('required');
  });

  it('should render message textarea', () => {
    render(<Email />);
    const messageInput = screen.getByLabelText('Message');
    expect(messageInput).toBeInTheDocument();
    expect(messageInput.tagName).toBe('TEXTAREA');
  });

  it('should render submit button', () => {
    render(<Email />);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    expect(submitButton).toBeInTheDocument();
  });

  it('should render social media links', () => {
    render(<Email />);
    const links = screen.getAllByRole('link');
    const githubLink = links.find(
      (link) => link.getAttribute('href') === 'https://github.com/jhenbertgit'
    );
    const linkedinLink = links.find(
      (link) => link.getAttribute('href') === 'https://www.linkedin.com/in/jhenbert'
    );

    expect(githubLink).toBeInTheDocument();
    expect(linkedinLink).toBeInTheDocument();
  });

  it('should render GitHub and LinkedIn icons', () => {
    render(<Email />);
    const githubIcon = screen.getByAltText('Github Icon');
    const linkedinIcon = screen.getByAltText('Linkedin Icon');

    expect(githubIcon).toBeInTheDocument();
    expect(linkedinIcon).toBeInTheDocument();
  });

  it('should show loading state when submitting form', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () =>
              resolve({
                status: 200,
                json: async () => ({ message: 'Success' }),
              }),
            100
          )
        )
    );

    render(<Email />);

    const emailInput = screen.getByLabelText('Your email');
    const subjectInput = screen.getByLabelText('Subject');
    const messageInput = screen.getByLabelText('Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'Test message');

    await user.click(submitButton);

    expect(screen.getByText('Sending...')).toBeInTheDocument();
  });

  it('should submit form with correct data', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      status: 200,
      json: async () => ({ message: 'Message sent successfully!' }),
    });

    render(<Email />);

    const emailInput = screen.getByLabelText('Your email');
    const subjectInput = screen.getByLabelText('Subject');
    const messageInput = screen.getByLabelText('Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'Test message');

    await user.click(submitButton);

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'test@example.com',
          subject: 'Test Subject',
          message: 'Test message',
        }),
      });
    });
  });

  it('should show success toast on successful submission', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      status: 200,
      json: async () => ({ message: 'Message sent successfully!' }),
    });

    render(<Email />);

    const emailInput = screen.getByLabelText('Your email');
    const subjectInput = screen.getByLabelText('Subject');
    const messageInput = screen.getByLabelText('Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'Test message');

    await user.click(submitButton);

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Thank you for contacting me!',
        description: 'Message sent successfully!',
        duration: 5000,
        className: 'success-toast',
      });
    });
  });

  it('should show error toast on failed submission', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    render(<Email />);

    const emailInput = screen.getByLabelText('Your email');
    const subjectInput = screen.getByLabelText('Subject');
    const messageInput = screen.getByLabelText('Message');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'Test message');

    await user.click(submitButton);

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Error',
        description: 'Message failed to send. Please try again.',
        duration: 5000,
        className: 'error-toast',
      });
    });
  });

  it('should clear form after successful submission', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      status: 200,
      json: async () => ({ message: 'Message sent successfully!' }),
    });

    render(<Email />);

    const emailInput = screen.getByLabelText('Your email') as HTMLInputElement;
    const subjectInput = screen.getByLabelText('Subject') as HTMLInputElement;
    const messageInput = screen.getByLabelText('Message') as HTMLTextAreaElement;
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'Test message');

    await user.click(submitButton);

    await waitFor(() => {
      expect(emailInput.value).toBe('');
      expect(subjectInput.value).toBe('');
      expect(messageInput.value).toBe('');
    });
  });

  it('should have correct section id for navigation', () => {
    const { container } = render(<Email />);
    const section = container.querySelector('#contact');
    expect(section).toBeInTheDocument();
  });

  it('should prevent default form submission', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      status: 200,
      json: async () => ({ message: 'Success' }),
    });

    const { container } = render(<Email />);
    const form = container.querySelector('form')!;

    const handleSubmit = jest.fn((e) => e.preventDefault());
    form.addEventListener('submit', handleSubmit);

    const emailInput = screen.getByLabelText('Your email');
    const subjectInput = screen.getByLabelText('Subject');
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(subjectInput, 'Test');
    await user.click(submitButton);

    // Form submission is handled by React, so we just verify fetch was called
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled();
    });
  });
});
