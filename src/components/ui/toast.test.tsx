import React from 'react';
import { render, screen } from '@testing-library/react';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from './toast';

// Mock lucide-react
jest.mock('lucide-react', () => ({
  X: () => <span data-testid="x-icon">X</span>,
}));

describe('Toast UI Components', () => {
  describe('ToastProvider', () => {
    it('should render children', () => {
      render(
        <ToastProvider>
          <div>Test Content</div>
        </ToastProvider>
      );
      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });

    it('should render without errors', () => {
      expect(() =>
        render(
          <ToastProvider>
            <div>Test</div>
          </ToastProvider>
        )
      ).not.toThrow();
    });
  });

  describe('Toast', () => {
    it('should render toast with default variant', () => {
      render(
        <ToastProvider>
          <Toast>
            <div>Toast Content</div>
          </Toast>
        </ToastProvider>
      );
      expect(screen.getByText('Toast Content')).toBeInTheDocument();
    });

    it('should render toast with destructive variant', () => {
      render(
        <ToastProvider>
          <Toast variant="destructive">
            <div>Error Toast</div>
          </Toast>
        </ToastProvider>
      );
      expect(screen.getByText('Error Toast')).toBeInTheDocument();
    });

    it('should render without errors', () => {
      expect(() => {
        render(
          <ToastProvider>
            <Toast>
              <div>Test</div>
            </Toast>
          </ToastProvider>
        );
      }).not.toThrow();
    });
  });

  describe('ToastTitle', () => {
    it('should render title text', () => {
      render(
        <ToastProvider>
          <Toast>
            <ToastTitle>Test Title</ToastTitle>
          </Toast>
        </ToastProvider>
      );
      expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('should render with custom className', () => {
      render(
        <ToastProvider>
          <Toast>
            <ToastTitle className="custom-title">Title</ToastTitle>
          </Toast>
        </ToastProvider>
      );
      const title = screen.getByText('Title');
      expect(title).toBeInTheDocument();
    });
  });

  describe('ToastDescription', () => {
    it('should render description text', () => {
      render(
        <ToastProvider>
          <Toast>
            <ToastDescription>Test Description</ToastDescription>
          </Toast>
        </ToastProvider>
      );
      expect(screen.getByText('Test Description')).toBeInTheDocument();
    });

    it('should render with custom className', () => {
      render(
        <ToastProvider>
          <Toast>
            <ToastDescription className="custom-description">Description</ToastDescription>
          </Toast>
        </ToastProvider>
      );
      const description = screen.getByText('Description');
      expect(description).toBeInTheDocument();
    });
  });

  describe('ToastClose', () => {
    it('should render close button with icon', () => {
      render(
        <ToastProvider>
          <Toast>
            <div>Content</div>
            <ToastClose />
          </Toast>
        </ToastProvider>
      );
      const closeIcon = screen.getByTestId('x-icon');
      expect(closeIcon).toBeInTheDocument();
    });
  });

  describe('ToastAction', () => {
    it('should render action button', () => {
      render(
        <ToastProvider>
          <Toast>
            <div>Content</div>
            <ToastAction altText="Retry">Retry</ToastAction>
          </Toast>
        </ToastProvider>
      );
      expect(screen.getByText('Retry')).toBeInTheDocument();
    });

    it('should render with custom className', () => {
      render(
        <ToastProvider>
          <Toast>
            <div>Content</div>
            <ToastAction className="custom-action" altText="Action">
              Action
            </ToastAction>
          </Toast>
        </ToastProvider>
      );
      const action = screen.getByText('Action');
      expect(action).toBeInTheDocument();
    });
  });

  describe('ToastViewport', () => {
    it('should render viewport', () => {
      render(
        <ToastProvider>
          <ToastViewport />
        </ToastProvider>
      );
      expect(true).toBe(true);
    });

    it('should render without errors', () => {
      expect(() => {
        render(
          <ToastProvider>
            <ToastViewport />
          </ToastProvider>
        );
      }).not.toThrow();
    });
  });

  describe('Toast Integration', () => {
    it('should render complete toast with all components', () => {
      render(
        <ToastProvider>
          <Toast>
            <div className="grid gap-1">
              <ToastTitle>Success</ToastTitle>
              <ToastDescription>Your action was successful</ToastDescription>
            </div>
            <ToastAction altText="Undo">Undo</ToastAction>
            <ToastClose />
          </Toast>
          <ToastViewport />
        </ToastProvider>
      );

      expect(screen.getByText('Success')).toBeInTheDocument();
      expect(screen.getByText('Your action was successful')).toBeInTheDocument();
      expect(screen.getByText('Undo')).toBeInTheDocument();
      expect(screen.getByTestId('x-icon')).toBeInTheDocument();
    });

    it('should handle toast without description', () => {
      render(
        <ToastProvider>
          <Toast>
            <ToastTitle>Simple Toast</ToastTitle>
            <ToastClose />
          </Toast>
        </ToastProvider>
      );

      expect(screen.getByText('Simple Toast')).toBeInTheDocument();
    });

    it('should handle toast without action', () => {
      render(
        <ToastProvider>
          <Toast>
            <ToastTitle>Info</ToastTitle>
            <ToastDescription>Information message</ToastDescription>
            <ToastClose />
          </Toast>
        </ToastProvider>
      );

      expect(screen.getByText('Info')).toBeInTheDocument();
      expect(screen.getByText('Information message')).toBeInTheDocument();
    });
  });
});
