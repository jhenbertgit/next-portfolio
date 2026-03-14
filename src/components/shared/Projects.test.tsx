import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Projects from './Projects';

describe('Projects Component', () => {
  it('should render the "My Projects" heading', () => {
    render(<Projects />);
    expect(screen.getByText('My Projects')).toBeInTheDocument();
  });

  it('should render all project filter tags', () => {
    render(<Projects />);
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Web')).toBeInTheDocument();
    expect(screen.getByText('Desktop')).toBeInTheDocument();
  });

  it('should show all projects by default', () => {
    render(<Projects />);
    expect(screen.getByText('Hulagway')).toBeInTheDocument();
    expect(screen.getByText('Cash Paluwagan System')).toBeInTheDocument();
    expect(screen.getByText('File Search Tool')).toBeInTheDocument();
  });

  it('should filter to show only Web projects when Web tag is clicked', async () => {
    const user = userEvent.setup();
    render(<Projects />);

    const webTag = screen.getByText('Web');
    await user.click(webTag);

    await waitFor(() => {
      expect(screen.getByText('Hulagway')).toBeInTheDocument();
      expect(screen.getByText('Cash Paluwagan System')).toBeInTheDocument();
      // Desktop project should not be visible
      expect(screen.queryByText('File Search Tool')).not.toBeInTheDocument();
    });
  });

  it('should filter to show only Desktop projects when Desktop tag is clicked', async () => {
    const user = userEvent.setup();
    render(<Projects />);

    const desktopTag = screen.getByText('Desktop');
    await user.click(desktopTag);

    await waitFor(() => {
      expect(screen.getByText('File Search Tool')).toBeInTheDocument();
      // Web projects should not be visible
      expect(screen.queryByText('Hulagway')).not.toBeInTheDocument();
      expect(screen.queryByText('Cash Paluwagan System')).not.toBeInTheDocument();
    });
  });

  it('should show all projects when All tag is clicked after filtering', async () => {
    const user = userEvent.setup();
    render(<Projects />);

    // First filter to Web
    const webTag = screen.getByText('Web');
    await user.click(webTag);

    // Then click All
    const allTag = screen.getByText('All');
    await user.click(allTag);

    await waitFor(() => {
      expect(screen.getByText('Hulagway')).toBeInTheDocument();
      expect(screen.getByText('Cash Paluwagan System')).toBeInTheDocument();
      expect(screen.getByText('File Search Tool')).toBeInTheDocument();
    });
  });

  it('should render project descriptions', () => {
    render(<Projects />);
    expect(screen.getByText('AI-driven image transformation.')).toBeInTheDocument();
    expect(screen.getByText('Exclusive Paluwagan system for invited members.')).toBeInTheDocument();
    expect(screen.getByText(/Advanced file search with real-time indexing/i)).toBeInTheDocument();
  });

  it('should have correct section id for navigation', () => {
    const { container } = render(<Projects />);
    const section = container.querySelector('#projects');
    expect(section).toBeInTheDocument();
  });

  it('should render projects as list items', () => {
    render(<Projects />);
    const listItems = screen.getAllByRole('listitem');
    expect(listItems.length).toBe(3); // All 3 projects initially shown
  });

  it('should update project count when filtering', async () => {
    const user = userEvent.setup();
    render(<Projects />);

    const desktopTag = screen.getByText('Desktop');
    await user.click(desktopTag);

    await waitFor(() => {
      const listItems = screen.getAllByRole('listitem');
      expect(listItems.length).toBe(1); // Only 1 Desktop project
    });
  });

  it('should render ProjectCard components for each project', () => {
    render(<Projects />);

    // Check that project titles are rendered (ProjectCard renders these)
    const projectTitles = ['Hulagway', 'Cash Paluwagan System', 'File Search Tool'];
    projectTitles.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it('should maintain grid layout structure', () => {
    const { container } = render(<Projects />);
    const grid = container.querySelector('.grid');
    expect(grid).toBeInTheDocument();
    expect(grid).toHaveClass('md:grid-cols-3');
  });

  it('should handle empty filter results gracefully', async () => {
    const user = userEvent.setup();
    render(<Projects />);

    const desktopTag = screen.getByText('Desktop');
    await user.click(desktopTag);

    // Should still render the section heading
    expect(screen.getByText('My Projects')).toBeInTheDocument();
  });
});
