import '@testing-library/jest-dom';
import React from 'react';

// Set up environment variables for tests before any imports
process.env.RESEND_API_KEY = 'test-api-key';
process.env.NEXT_PUBLIC_FROM_EMAIL = 'test@example.com';
process.env.NEXT_PUBLIC_TO_EMAIL = 'recipient@example.com';

// Polyfill for Request and Response APIs for Next.js API route tests
// Simple mock implementations
class MockRequest {
  public status: number;
  constructor(
    public url: string,
    public init: RequestInit = {}
  ) {
    this.status = 200;
  }

  async json() {
    return this.init.body ? JSON.parse(this.init.body as string) : {};
  }

  async text() {
    return (this.init.body as string) || '';
  }
}

class MockResponse {
  public status: number;
  public body: BodyInit | null;

  constructor(
    body: BodyInit | null,
    public init: ResponseInit = {}
  ) {
    this.body = body;
    this.status = init?.status || 200;
  }

  static json(data: any, init?: ResponseInit) {
    const response = new MockResponse(JSON.stringify(data), init);
    return response as any;
  }

  async json() {
    return this.body ? JSON.parse(this.body as string) : {};
  }
}

(global as any).Request = MockRequest as any;
(global as any).Response = MockResponse as any;

// Mock Radix UI Toast components
jest.mock('@radix-ui/react-toast', () => ({
  Provider: ({ children }: any) => React.createElement(React.Fragment, null, children),
  Root: ({ children, ...props }: any) =>
    React.createElement('div', { 'data-testid': 'toast-root', ...props }, children),
  Viewport: ({ ...props }: any) =>
    React.createElement('div', { 'data-testid': 'toast-viewport', ...props }),
  Title: ({ children, ...props }: any) =>
    React.createElement('div', { 'data-testid': 'toast-title', ...props }, children),
  Description: ({ children, ...props }: any) =>
    React.createElement('div', { 'data-testid': 'toast-description', ...props }, children),
  Action: ({ children, ...props }: any) =>
    React.createElement('button', { 'data-testid': 'toast-action', ...props }, children),
  Close: ({ children, ...props }: any) =>
    React.createElement('button', { 'data-testid': 'toast-close', ...props }, children),
}));

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return React.createElement('img', props);
  },
}));

// Mock Next.js Link component
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => {
    return React.createElement('a', { href, ...props }, children);
  },
}));

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => React.createElement('div', props, children),
    li: ({ children, ...props }: any) => React.createElement('li', props, children),
  },
  useInView: () => true,
  AnimatePresence: ({ children }: any) => children,
}));

// Mock react-type-animation
jest.mock('react-type-animation', () => ({
  TypeAnimation: ({ sequence }: any) => React.createElement('span', null, sequence[0]),
}));

// Mock @react-email/html
jest.mock('@react-email/html', () => ({
  Html: ({ children }: any) => {
    // Find the body element and render it as a div (to avoid hydration errors)
    // but preserve its styles and children
    interface BodyProps {
      style?: React.CSSProperties;
      children?: React.ReactNode;
    }
    const bodyChild = React.Children.toArray(children).find(
      (child): child is React.ReactElement<BodyProps> =>
        React.isValidElement(child) && child.type === 'body'
    );
    if (bodyChild) {
      const { style, children: bodyChildren } = bodyChild.props;
      return React.createElement(
        'div',
        {
          'data-testid': 'email-body',
          style,
        },
        bodyChildren
      );
    }
    return children;
  },
}));

// Create Resend mock that can be accessed in tests
const mockResendSend = jest.fn();

// Mock Resend
jest.mock('resend', () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: {
      send: mockResendSend,
    },
  })),
}));

// Export the mock for use in tests
(global as any).__mockResendSend = mockResendSend;
