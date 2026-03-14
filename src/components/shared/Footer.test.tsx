import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer Component', () => {
  it('should render footer element', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toBeInTheDocument();
  });

  it('should render logo image', () => {
    render(<Footer />);
    const logo = screen.getByAltText('Logo');
    expect(logo).toBeInTheDocument();
  });

  it('should have correct logo image source', () => {
    render(<Footer />);
    const logo = screen.getByAltText('Logo');
    expect(logo).toHaveAttribute('src', '/portfolio-logo.svg');
  });

  it('should have correct logo dimensions', () => {
    render(<Footer />);
    const logo = screen.getByAltText('Logo');
    expect(logo).toHaveAttribute('width', '32');
    expect(logo).toHaveAttribute('height', '32');
  });

  it('should render copyright text', () => {
    render(<Footer />);
    expect(screen.getByText('Copyright (c) 2024 Jhenbert')).toBeInTheDocument();
  });

  it('should have correct copyright text color', () => {
    render(<Footer />);
    const copyright = screen.getByText('Copyright (c) 2024 Jhenbert');
    expect(copyright).toHaveClass('text-slate-600');
  });

  it('should have footer border styling', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('border', 'border-t-[#33353F]');
  });

  it('should have transparent left and right borders', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('border-l-transparent', 'border-r-transparent');
  });

  it('should have white text color', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('text-white');
  });

  it('should have z-index styling', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('z-10');
  });

  it('should have container with flex layout', () => {
    const { container } = render(<Footer />);
    const flexContainer = container.querySelector('.flex');
    expect(flexContainer).toBeInTheDocument();
  });

  it('should have justify-between layout', () => {
    const { container } = render(<Footer />);
    const flexContainer = container.querySelector('.justify-between');
    expect(flexContainer).toBeInTheDocument();
  });

  it('should have container padding', () => {
    const { container } = render(<Footer />);
    const paddedContainer = container.querySelector('.p-12');
    expect(paddedContainer).toBeInTheDocument();
  });

  it('should have container class', () => {
    const { container } = render(<Footer />);
    const mainContainer = container.querySelector('.container');
    expect(mainContainer).toBeInTheDocument();
  });

  it('should render logo inside span element', () => {
    const { container } = render(<Footer />);
    const span = container.querySelector('span');
    const logo = span?.querySelector('img');
    expect(logo).toBeInTheDocument();
  });

  it('should have footer class name', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('footer');
  });

  it('should have all required footer elements', () => {
    render(<Footer />);
    const logo = screen.getByAltText('Logo');
    const copyright = screen.getByText('Copyright (c) 2024 Jhenbert');

    expect(logo).toBeInTheDocument();
    expect(copyright).toBeInTheDocument();
  });

  it('should maintain proper spacing between logo and copyright', () => {
    const { container } = render(<Footer />);
    const flexContainer = container.querySelector('.flex.justify-between');
    expect(flexContainer).toBeInTheDocument();
  });

  it('should render without errors', () => {
    expect(() => render(<Footer />)).not.toThrow();
  });

  it('should be a semantic footer element', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer?.tagName).toBe('FOOTER');
  });
});
