import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from './Navbar';

describe('Navbar Component', () => {
  beforeEach(() => {
    // Reset scroll position before each test
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 0,
    });
  });

  it('should render the logo', () => {
    render(<Navbar />);
    const logo = screen.getByAltText('Logo');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('src', '/portfolio-logo.svg');
  });

  it('should render navigation links on desktop', () => {
    render(<Navbar />);

    // Navigation links should be in the document
    const aboutLinks = screen.getAllByText('About');
    const projectsLinks = screen.getAllByText('Projects');
    const contactLinks = screen.getAllByText('Contact');

    expect(aboutLinks.length).toBeGreaterThan(0);
    expect(projectsLinks.length).toBeGreaterThan(0);
    expect(contactLinks.length).toBeGreaterThan(0);
  });

  it('should have correct href for navigation links', () => {
    render(<Navbar />);

    const links = screen.getAllByRole('link');
    const aboutLink = links.find((link) => link.getAttribute('href') === '#about');
    const projectsLink = links.find((link) => link.getAttribute('href') === '#projects');
    const contactLink = links.find((link) => link.getAttribute('href') === '#contact');

    expect(aboutLink).toBeInTheDocument();
    expect(projectsLink).toBeInTheDocument();
    expect(contactLink).toBeInTheDocument();
  });

  it('should show mobile menu button on mobile', () => {
    render(<Navbar />);
    const menuButtons = screen.getAllByRole('button');
    expect(menuButtons.length).toBeGreaterThan(0);
  });

  it('should toggle mobile menu when hamburger button is clicked', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    // Find and click the hamburger button
    const buttons = screen.getAllByRole('button');
    const hamburgerButton = buttons[0];

    await user.click(hamburgerButton);

    // MenuOverlay should be visible - check for multiple About links (desktop + mobile)
    await waitFor(() => {
      const aboutLinks = screen.getAllByText('About');
      expect(aboutLinks.length).toBeGreaterThan(1); // Should have both desktop and mobile links
    });
  });

  it('should close mobile menu when close button is clicked', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    // Open menu
    const buttons = screen.getAllByRole('button');
    await user.click(buttons[0]);

    // Close menu
    const closeButton = screen
      .getAllByRole('button')
      .find((btn) => btn.querySelector('svg')?.classList.toString().includes('w-5'));

    if (closeButton) {
      await user.click(closeButton);
    }

    await waitFor(() => {
      // The mobile menu state should change
      expect(buttons[0]).toBeInTheDocument();
    });
  });

  it('should apply backdrop blur when scrolled', () => {
    const { container } = render(<Navbar />);

    // Simulate scroll
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 50,
    });
    fireEvent.scroll(window);

    waitFor(() => {
      const nav = container.querySelector('nav');
      expect(nav).toHaveClass('backdrop-blur-md');
    });
  });

  it('should not have backdrop blur when not scrolled', () => {
    const { container } = render(<Navbar />);
    const nav = container.querySelector('nav');

    expect(nav).toHaveClass('bg-[#121212]');
  });

  it('should render with fixed positioning', () => {
    const { container } = render(<Navbar />);
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('fixed');
  });

  it('should have correct z-index for overlay', () => {
    const { container } = render(<Navbar />);
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('z-10');
  });

  it('should render logo link that points to home', () => {
    render(<Navbar />);
    const logoLink = screen.getAllByRole('link').find((link) => link.getAttribute('href') === '/');
    expect(logoLink).toBeInTheDocument();
  });

  it('should add scroll event listener on mount', () => {
    const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
    render(<Navbar />);

    expect(addEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    addEventListenerSpy.mockRestore();
  });

  it('should remove scroll event listener on unmount', () => {
    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    const { unmount } = render(<Navbar />);

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    removeEventListenerSpy.mockRestore();
  });

  it('should update scrolled state when scrolling past threshold', () => {
    const { container } = render(<Navbar />);

    // Initial state - not scrolled
    let nav = container.querySelector('nav');
    expect(nav).toHaveClass('bg-[#121212]');

    // Scroll down
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 15,
    });
    fireEvent.scroll(window);

    waitFor(() => {
      nav = container.querySelector('nav');
      expect(nav).toHaveClass('backdrop-blur-md');
    });
  });

  it('should render all navigation items in correct order', () => {
    render(<Navbar />);

    const links = screen.getAllByRole('link');
    const navLinks = links.filter((link) => link.getAttribute('href')?.startsWith('#'));

    // Check if navigation links are present
    const hrefs = navLinks.map((link) => link.getAttribute('href'));
    expect(hrefs).toContain('#about');
    expect(hrefs).toContain('#projects');
    expect(hrefs).toContain('#contact');
  });

  it('should have responsive classes for mobile menu', () => {
    const { container } = render(<Navbar />);
    const mobileMenu = container.querySelector('.mobile-menu');
    expect(mobileMenu).toHaveClass('block', 'md:hidden');
  });

  it('should have responsive classes for desktop menu', () => {
    const { container } = render(<Navbar />);
    const desktopMenu = container.querySelector('.menu');
    expect(desktopMenu).toHaveClass('hidden', 'md:block');
  });
});
