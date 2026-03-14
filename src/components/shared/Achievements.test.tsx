import React from 'react';
import { render, screen } from '@testing-library/react';
import Achievements from './Achievements';

// Mock react-animated-numbers since it's dynamically imported
jest.mock('react-animated-numbers', () => {
  return function MockAnimatedNumbers({ animateToNumber }: { animateToNumber: number }) {
    return <span>{animateToNumber}</span>;
  };
});

describe('Achievements Component', () => {
  it('should render achievements section', () => {
    const { container } = render(<Achievements />);
    const section = container.querySelector('.py-8');
    expect(section).toBeInTheDocument();
  });

  it('should render all four achievement metrics', () => {
    render(<Achievements />);
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Awards')).toBeInTheDocument();
    expect(screen.getByText('Years')).toBeInTheDocument();
  });

  it('should render project count with postfix', () => {
    const { container } = render(<Achievements />);
    expect(container.textContent).toContain('100');
    expect(container.textContent).toContain('+');
  });

  it('should render users count with prefix', () => {
    const { container } = render(<Achievements />);
    expect(container.textContent).toContain('~');
    expect(container.textContent).toContain('100');
  });

  it('should render awards count', () => {
    render(<Achievements />);
    expect(screen.getByText('7')).toBeInTheDocument();
  });

  it('should render years count', () => {
    render(<Achievements />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('should have responsive grid layout', () => {
    const { container } = render(<Achievements />);
    const flexContainer = container.querySelector('.sm\\:flex-row');
    expect(flexContainer).toBeInTheDocument();
  });

  it('should have rounded border on desktop', () => {
    const { container } = render(<Achievements />);
    const borderContainer = container.querySelector('.rounded-md');
    expect(borderContainer).toBeInTheDocument();
  });

  it('should have correct text color for metrics', () => {
    const { container } = render(<Achievements />);
    const metricLabels = container.querySelectorAll('.text-\\[\\#ADB7BE\\]');
    expect(metricLabels.length).toBeGreaterThan(0);
  });

  it('should have correct text color for values', () => {
    const { container } = render(<Achievements />);
    const values = container.querySelectorAll('.text-white.text-4xl.font-bold');
    expect(values.length).toBeGreaterThan(0);
  });

  it('should display AnimatedNumbers component for each metric', () => {
    const { container } = render(<Achievements />);
    const animatedNumbers = container.querySelectorAll('span');
    // Should have at least 4 animated numbers
    expect(animatedNumbers.length).toBeGreaterThanOrEqual(4);
  });

  it('should have flex column layout on mobile', () => {
    const { container } = render(<Achievements />);
    const flexColumn = container.querySelector('.flex-col');
    expect(flexColumn).toBeInTheDocument();
  });

  it('should have centered items', () => {
    const { container } = render(<Achievements />);
    const centeredContainer = container.querySelector('.items-center');
    expect(centeredContainer).toBeInTheDocument();
  });

  it('should have justify-between layout', () => {
    const { container } = render(<Achievements />);
    const justifyBetween = container.querySelector('.justify-between');
    expect(justifyBetween).toBeInTheDocument();
  });

  it('should have responsive padding', () => {
    const { container } = render(<Achievements />);
    const paddedContainer = container.querySelector('.py-8');
    expect(paddedContainer).toBeInTheDocument();
  });

  it('should render each achievement in its own container', () => {
    const { container } = render(<Achievements />);
    const achievementContainers = container.querySelectorAll(
      '.flex.flex-col.items-center.justify-center'
    );
    expect(achievementContainers.length).toBe(4);
  });

  it('should have proper spacing between achievements', () => {
    const { container } = render(<Achievements />);
    const achievementContainers = container.querySelectorAll('.mx-4');
    expect(achievementContainers.length).toBeGreaterThan(0);
  });

  it('should display large font size for numbers', () => {
    const { container } = render(<Achievements />);
    const largeText = container.querySelectorAll('.text-4xl');
    expect(largeText.length).toBeGreaterThan(0);
  });

  it('should have bold font weight for numbers', () => {
    const { container } = render(<Achievements />);
    const boldText = container.querySelectorAll('.font-bold');
    expect(boldText.length).toBeGreaterThan(0);
  });

  it('should display base text size for labels', () => {
    const { container } = render(<Achievements />);
    const baseText = container.querySelectorAll('.text-base');
    expect(baseText.length).toBeGreaterThan(0);
  });

  it('should handle dynamic import of AnimatedNumbers', () => {
    // This test verifies the component renders without errors
    // even with the dynamic import
    expect(() => render(<Achievements />)).not.toThrow();
  });

  it('should maintain consistent achievement data structure', () => {
    render(<Achievements />);
    // Verify all expected metrics are present
    const metrics = ['Projects', 'Users', 'Awards', 'Years'];
    metrics.forEach((metric) => {
      expect(screen.getByText(metric)).toBeInTheDocument();
    });
  });
});
