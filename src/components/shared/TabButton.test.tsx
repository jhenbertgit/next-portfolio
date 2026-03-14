import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TabButton from './TabButton';

describe('TabButton Component', () => {
  const mockSelectTab = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render children text', () => {
    render(
      <TabButton active={false} selectTab={mockSelectTab}>
        Skills
      </TabButton>
    );
    expect(screen.getByText('Skills')).toBeInTheDocument();
  });

  it('should call selectTab when clicked', async () => {
    const user = userEvent.setup();
    render(
      <TabButton active={false} selectTab={mockSelectTab}>
        Skills
      </TabButton>
    );

    const button = screen.getByRole('button');
    await user.click(button);

    expect(mockSelectTab).toHaveBeenCalledTimes(1);
  });

  it('should apply active styling when active is true', () => {
    render(
      <TabButton active={true} selectTab={mockSelectTab}>
        Skills
      </TabButton>
    );

    const text = screen.getByText('Skills');
    expect(text).toHaveClass('text-white');
  });

  it('should apply inactive styling when active is false', () => {
    render(
      <TabButton active={false} selectTab={mockSelectTab}>
        Skills
      </TabButton>
    );

    const text = screen.getByText('Skills');
    expect(text).toHaveClass('text-[#ADB7BE]');
  });

  it('should have hover styling', () => {
    render(
      <TabButton active={false} selectTab={mockSelectTab}>
        Skills
      </TabButton>
    );

    const text = screen.getByText('Skills');
    expect(text).toHaveClass('hover:text-white');
  });

  it('should render with custom children', () => {
    render(
      <TabButton active={false} selectTab={mockSelectTab}>
        <span>Custom Content</span>
      </TabButton>
    );

    expect(screen.getByText('Custom Content')).toBeInTheDocument();
  });

  it('should maintain font styling', () => {
    render(
      <TabButton active={true} selectTab={mockSelectTab}>
        Skills
      </TabButton>
    );

    const text = screen.getByText('Skills');
    expect(text).toHaveClass('font-semibold');
  });
});
