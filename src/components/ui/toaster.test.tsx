import React from 'react';
import { render, screen } from '@testing-library/react';
import { Toaster } from './toaster';
import { useToast } from '@/hooks/use-toast';

// Mock the useToast hook
jest.mock('@/hooks/use-toast');
const mockUseToast = useToast as jest.MockedFunction<typeof useToast>;

// Mock lucide-react
jest.mock('lucide-react', () => ({
  X: () => <span data-testid="x-icon">X</span>,
}));

describe('Toaster Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without toasts', () => {
    mockUseToast.mockReturnValue({
      toasts: [],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    const { container } = render(<Toaster />);
    expect(container).toBeInTheDocument();
  });

  it('should render single toast', () => {
    mockUseToast.mockReturnValue({
      toasts: [
        {
          id: '1',
          title: 'Test Toast',
          open: true,
        },
      ],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    render(<Toaster />);
    expect(screen.getByText('Test Toast')).toBeInTheDocument();
  });

  it('should render toast with description', () => {
    mockUseToast.mockReturnValue({
      toasts: [
        {
          id: '1',
          title: 'Success',
          description: 'Operation completed successfully',
          open: true,
        },
      ],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    render(<Toaster />);
    expect(screen.getByText('Success')).toBeInTheDocument();
    expect(screen.getByText('Operation completed successfully')).toBeInTheDocument();
  });

  it('should render toast with action', () => {
    const mockAction = <button>Undo</button>;

    mockUseToast.mockReturnValue({
      toasts: [
        {
          id: '1',
          title: 'Item deleted',
          action: mockAction,
          open: true,
        },
      ],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    render(<Toaster />);
    expect(screen.getByText('Item deleted')).toBeInTheDocument();
    expect(screen.getByText('Undo')).toBeInTheDocument();
  });

  it('should render close button for each toast', () => {
    mockUseToast.mockReturnValue({
      toasts: [
        {
          id: '1',
          title: 'Test Toast',
          open: true,
        },
      ],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    render(<Toaster />);
    expect(screen.getByTestId('x-icon')).toBeInTheDocument();
  });

  it('should render multiple toasts', () => {
    mockUseToast.mockReturnValue({
      toasts: [
        {
          id: '1',
          title: 'Toast 1',
          open: true,
        },
        {
          id: '2',
          title: 'Toast 2',
          open: true,
        },
      ],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    render(<Toaster />);
    expect(screen.getByText('Toast 1')).toBeInTheDocument();
    expect(screen.getByText('Toast 2')).toBeInTheDocument();
  });

  it('should render toast without title', () => {
    mockUseToast.mockReturnValue({
      toasts: [
        {
          id: '1',
          description: 'Just a description',
          open: true,
        },
      ],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    render(<Toaster />);
    expect(screen.getByText('Just a description')).toBeInTheDocument();
  });

  it('should render toast without description', () => {
    mockUseToast.mockReturnValue({
      toasts: [
        {
          id: '1',
          title: 'Just a title',
          open: true,
        },
      ],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    render(<Toaster />);
    expect(screen.getByText('Just a title')).toBeInTheDocument();
  });

  it('should handle empty toasts array gracefully', () => {
    mockUseToast.mockReturnValue({
      toasts: [],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    expect(() => render(<Toaster />)).not.toThrow();
  });

  it('should render without errors', () => {
    mockUseToast.mockReturnValue({
      toasts: [],
      toast: jest.fn(),
      dismiss: jest.fn(),
    });

    expect(() => render(<Toaster />)).not.toThrow();
  });
});
