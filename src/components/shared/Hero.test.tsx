import React from 'react';
import { render, screen } from '@testing-library/react';
import Hero from './Hero';

describe('Hero Component', () => {
  it('should render the greeting text', () => {
    render(<Hero />);
    expect(screen.getByText(/Hello, I'm/i)).toBeInTheDocument();
  });

  it('should render TypeAnimation with first sequence item', () => {
    render(<Hero />);
    // TypeAnimation is mocked to show the first item
    expect(screen.getByText('Jhenbert')).toBeInTheDocument();
  });

  it('should render the tagline', () => {
    render(<Hero />);
    expect(
      screen.getByText(/Let's skip the tech debt and build something that evolves with your needs/i)
    ).toBeInTheDocument();
  });

  it('should render "Hire Me" button', () => {
    render(<Hero />);
    const hireButton = screen.getByRole('link', { name: /Hire Me/i });
    expect(hireButton).toBeInTheDocument();
  });

  it('should have correct href for Hire Me button', () => {
    render(<Hero />);
    const hireButton = screen.getByRole('link', { name: /Hire Me/i });
    expect(hireButton).toHaveAttribute('href', '/#contact');
  });

  it('should render "Download Resume" link', () => {
    render(<Hero />);
    const resumeLink = screen.getByText(/Download Resume/i);
    expect(resumeLink).toBeInTheDocument();
  });

  it('should have correct href for Download Resume link', () => {
    render(<Hero />);
    const resumeLink = screen.getByText(/Download Resume/i).closest('a');
    expect(resumeLink).toHaveAttribute('href', '/resume.pdf');
    expect(resumeLink).toHaveAttribute('download', 'resume.pdf');
  });

  it('should render hero image', () => {
    render(<Hero />);
    const image = screen.getByAltText('hero image');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/images/hero-image.png');
  });

  it('should apply gradient styling to greeting text', () => {
    const { container } = render(<Hero />);
    const gradientText = container.querySelector('.bg-gradient-to-r');
    expect(gradientText).toBeInTheDocument();
    expect(gradientText).toHaveClass('text-transparent', 'bg-clip-text');
  });

  it('should have responsive grid layout', () => {
    const { container } = render(<Hero />);
    const grid = container.querySelector('.grid');
    expect(grid).toHaveClass('grid-cols-1', 'sm:grid-cols-12');
  });

  it('should have section wrapper', () => {
    const { container } = render(<Hero />);
    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass('lg:py-16');
  });

  it('should render with motion animation divs', () => {
    const { container } = render(<Hero />);
    // Our mock converts motion.div to regular divs
    const divs = container.querySelectorAll('div');
    expect(divs.length).toBeGreaterThan(0);
  });

  it('should have gradient button styling for Hire Me', () => {
    render(<Hero />);
    const hireButton = screen.getByRole('link', { name: /Hire Me/i });
    expect(hireButton).toHaveClass('bg-gradient-to-br', 'from-primary-700', 'to-secondary-700');
  });

  it('should have rounded full buttons', () => {
    render(<Hero />);
    const hireButton = screen.getByRole('link', { name: /Hire Me/i });
    expect(hireButton).toHaveClass('rounded-full');
  });

  it('should display image in circular container', () => {
    const { container } = render(<Hero />);
    const imageContainer = container.querySelector('.rounded-full.bg-\\[\\#181818\\]');
    expect(imageContainer).toBeInTheDocument();
  });

  it('should have responsive image sizing', () => {
    const { container } = render(<Hero />);
    const imageContainer = container.querySelector('.rounded-full.bg-\\[\\#181818\\]');
    expect(imageContainer).toHaveClass('w-[250px]', 'h-[250px]', 'lg:w-[400px]', 'lg:h-[400px]');
  });

  it('should render tagline in italic', () => {
    render(<Hero />);
    const tagline = screen.getByText(/Let's skip the tech debt/i).closest('em');
    expect(tagline).toBeInTheDocument();
  });
});
