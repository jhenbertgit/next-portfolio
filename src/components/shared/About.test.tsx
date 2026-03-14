import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import About from './About';

describe('About Component', () => {
  it('should render the About Me heading', () => {
    render(<About />);
    expect(screen.getByText('About Me')).toBeInTheDocument();
  });

  it('should render the about description', () => {
    render(<About />);
    const description = screen.getByText(/I architect performant web solutions/i);
    expect(description).toBeInTheDocument();
  });

  it('should render about image with correct alt text', () => {
    render(<About />);
    const image = screen.getByAltText('about');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/images/about-image.png');
  });

  it('should render all three tab buttons', () => {
    render(<About />);
    expect(screen.getByText('Skills')).toBeInTheDocument();
    expect(screen.getByText('Education')).toBeInTheDocument();
    expect(screen.getByText('Certifications')).toBeInTheDocument();
  });

  it('should show Skills tab content by default', () => {
    render(<About />);
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Next.js')).toBeInTheDocument();
    expect(screen.getByText('Prisma')).toBeInTheDocument();
  });

  it('should switch to Education tab when clicked', async () => {
    const user = userEvent.setup();
    render(<About />);

    const educationButton = screen.getByText('Education');
    await user.click(educationButton);

    await waitFor(() => {
      expect(screen.getByText('University of the People')).toBeInTheDocument();
      expect(screen.getByText('University of Iloilo')).toBeInTheDocument();
    });
  });

  it('should switch to Certifications tab when clicked', async () => {
    const user = userEvent.setup();
    render(<About />);

    const certificationsButton = screen.getByText('Certifications');
    await user.click(certificationsButton);

    await waitFor(() => {
      expect(screen.getByText('JavaScript Essentials 1')).toBeInTheDocument();
      expect(screen.getByText('Mckinsey.org Forward Program')).toBeInTheDocument();
      expect(
        screen.getByText('Google Cloud Fundamentals: Core Infrastructure')
      ).toBeInTheDocument();
    });
  });

  it('should not show Skills content when Education tab is active', async () => {
    const user = userEvent.setup();
    render(<About />);

    const educationButton = screen.getByText('Education');
    await user.click(educationButton);

    await waitFor(() => {
      expect(screen.queryByText('TypeScript')).not.toBeInTheDocument();
    });
  });

  it('should have correct section id for navigation', () => {
    const { container } = render(<About />);
    const section = container.querySelector('#about');
    expect(section).toBeInTheDocument();
  });

  it('should render tab content as lists', () => {
    render(<About />);
    const lists = screen.getAllByRole('list');
    expect(lists.length).toBeGreaterThan(0);
  });

  it('should apply gradient styling to image container', () => {
    const { container } = render(<About />);
    const gradientContainer = container.querySelector('.bg-gradient-to-br');
    expect(gradientContainer).toBeInTheDocument();
  });

  it('should handle rapid tab switching', async () => {
    const user = userEvent.setup();
    render(<About />);

    const skillsButton = screen.getByText('Skills');
    const educationButton = screen.getByText('Education');
    const certificationsButton = screen.getByText('Certifications');

    await user.click(educationButton);
    await user.click(certificationsButton);
    await user.click(skillsButton);

    await waitFor(() => {
      expect(screen.getByText('TypeScript')).toBeInTheDocument();
    });
  });
});
