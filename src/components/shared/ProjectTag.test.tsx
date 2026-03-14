import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProjectTag from './ProjectTag';

describe('ProjectTag Component', () => {
  const mockOnClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render tag name', () => {
    render(<ProjectTag name="Web" onClick={mockOnClick} isSelected={false} />);
    expect(screen.getByText('Web')).toBeInTheDocument();
  });

  it('should call onClick with name when clicked', async () => {
    const user = userEvent.setup();
    render(<ProjectTag name="Web" onClick={mockOnClick} isSelected={false} />);

    const button = screen.getByRole('button');
    await user.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
    expect(mockOnClick).toHaveBeenCalledWith('Web');
  });

  it('should apply selected styling when isSelected is true', () => {
    render(<ProjectTag name="Web" onClick={mockOnClick} isSelected={true} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('text-white', 'border-primary-500');
  });

  it('should apply unselected styling when isSelected is false', () => {
    render(<ProjectTag name="Web" onClick={mockOnClick} isSelected={false} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('text-[#ADB7BE]', 'border-slate-600');
  });

  it('should have hover styling when not selected', () => {
    render(<ProjectTag name="Web" onClick={mockOnClick} isSelected={false} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('hover:border-white');
  });

  it('should have rounded full border styling', () => {
    render(<ProjectTag name="Web" onClick={mockOnClick} isSelected={false} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('rounded-full', 'border-2');
  });

  it('should have cursor pointer', () => {
    render(<ProjectTag name="Web" onClick={mockOnClick} isSelected={false} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('cursor-pointer');
  });

  it('should render different tag names correctly', () => {
    const { rerender } = render(<ProjectTag name="All" onClick={mockOnClick} isSelected={false} />);
    expect(screen.getByText('All')).toBeInTheDocument();

    rerender(<ProjectTag name="Desktop" onClick={mockOnClick} isSelected={false} />);
    expect(screen.getByText('Desktop')).toBeInTheDocument();
  });

  it('should toggle styles when isSelected changes', () => {
    const { rerender } = render(<ProjectTag name="Web" onClick={mockOnClick} isSelected={false} />);

    let button = screen.getByRole('button');
    expect(button).toHaveClass('text-[#ADB7BE]');

    rerender(<ProjectTag name="Web" onClick={mockOnClick} isSelected={true} />);

    button = screen.getByRole('button');
    expect(button).toHaveClass('text-white');
  });
});
