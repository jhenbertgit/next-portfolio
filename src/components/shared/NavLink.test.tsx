import React from 'react';
import { render, screen } from '@testing-library/react';
import NavLink from './NavLink';

describe('NavLink Component', () => {
  it('should render link title', () => {
    render(<NavLink href="#about" title="About" />);
    expect(screen.getByText('About')).toBeInTheDocument();
  });

  it('should have correct href attribute', () => {
    render(<NavLink href="#projects" title="Projects" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '#projects');
  });

  it('should apply correct styling classes', () => {
    render(<NavLink href="#contact" title="Contact" />);
    const link = screen.getByRole('link');

    expect(link).toHaveClass(
      'block',
      'py-2',
      'pl-3',
      'pr-4',
      'text-[#ADB7BE]',
      'sm:text-xl',
      'rounded',
      'md:p-0',
      'hover:text-white'
    );
  });

  it('should render with hover effect class', () => {
    render(<NavLink href="#about" title="About" />);
    const link = screen.getByRole('link');
    expect(link).toHaveClass('hover:text-white');
  });

  it('should render different hrefs correctly', () => {
    const { rerender } = render(<NavLink href="#about" title="About" />);
    let link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '#about');

    rerender(<NavLink href="#projects" title="Projects" />);
    link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '#projects');
  });

  it('should render different titles correctly', () => {
    const { rerender } = render(<NavLink href="#about" title="About" />);
    expect(screen.getByText('About')).toBeInTheDocument();

    rerender(<NavLink href="#contact" title="Contact" />);
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('should be a Next.js Link component', () => {
    render(<NavLink href="#about" title="About" />);
    const link = screen.getByRole('link');
    // The mocked Link component renders as an <a> tag
    expect(link.tagName).toBe('A');
  });

  it('should render with responsive text size', () => {
    render(<NavLink href="#about" title="About" />);
    const link = screen.getByRole('link');
    expect(link).toHaveClass('sm:text-xl');
  });
});
